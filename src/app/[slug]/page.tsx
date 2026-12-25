import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getBusinessBySlug } from "@/lib/db";
import { renderSiteHTML } from "@/lib/site-renderer";
import { logProspectVisit } from "@/lib/prospect-visits";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { serializeForScript } from "@/lib/serialize-script";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://getyoursitelive.com";



// All business pages are server-rendered on demand (no static generation).
// Cloudflare Pages does not support ISR, and D1 bindings are only available
// at request time — not during the build step.
export const dynamic = "force-dynamic";

// ---------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------

/** schema.org day names, keyed by this app's hoursSchedule keys. */
const SCHEMA_DAY_NAMES: Record<string, string> = {
  mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday",
  fri: "Friday", sat: "Saturday", sun: "Sunday",
};

/** Extract "City, ST" from a full address string. */
function cityFromAddress(address: string): string {
  // "123 Bird Street, Clifton, NJ 07011" → "Clifton, NJ"
  const parts = address.split(",").map((s) => s.trim());
  if (parts.length >= 3) {
    const stateZip = parts[parts.length - 1].replace(/\d{5}(-\d{4})?$/, "").trim();
    return `${parts[parts.length - 2]}, ${stateZip}`.replace(/,\s*$/, "");
  }
  return address;
}

/** Build the LocalBusiness + FAQPage JSON-LD for a business. */
function buildJsonLd(biz: NonNullable<Awaited<ReturnType<typeof getBusinessBySlug>>>) {
  const { name, phone, address, email } = biz.businessInfo;
  const pageUrl = `${BASE_URL}/${biz.slug}`;

  const openingHours = Object.entries(biz.hoursSchedule)
    .filter(([, day]) => day !== null)
    .map(([dayKey, day]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${SCHEMA_DAY_NAMES[dayKey]}`,
      opens: (day as { open: string; close: string }).open,
      closes: (day as { open: string; close: string }).close,
    }));

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name,
    url: pageUrl,
    telephone: phone,
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.split(",")[0]?.trim() ?? address,
      addressLocality: address.split(",")[1]?.trim() ?? "",
      addressRegion: address.split(",")[2]?.replace(/\d{5}(-\d{4})?/, "").trim() ?? "",
      postalCode: address.match(/\d{5}(-\d{4})?/)?.[0] ?? "",
      addressCountry: "US",
    },
    openingHoursSpecification: openingHours,
    ...(biz.hero.heroImage ? { image: biz.hero.heroImage } : {}),
  };

  if (biz.faqs.length === 0) return [localBusiness];

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: biz.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return [localBusiness, faqPage];
}

// ---------------------------------------------------------------
// Per-business metadata
// ---------------------------------------------------------------

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const biz = await getBusinessBySlug(slug);
  if (!biz) return { title: "Not Found" };

  const { name, phone, address } = biz.businessInfo;
  const city = cityFromAddress(address);
  const category = biz.category ?? "Car repair and maintenance service";
  const pageUrl = `${BASE_URL}/${slug}`;

  const title = `${category} in ${city} | ${name}`;
  const description =
    `Trusted ${category.toLowerCase()} in ${city} since ${biz.businessInfo.founded}. ` +
    `${biz.services.slice(0, 3).map((s) => s.name).join(", ")} & more. ` +
    `Fair prices, reliable service. Call ${phone}.`;

  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      type: "website",
      siteName: name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

// ---------------------------------------------------------------
// Page component
// ---------------------------------------------------------------

export default async function BusinessPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const business = await getBusinessBySlug(slug);

  if (!business) notFound();

  // Track visit in the background (fire-and-forget, never blocks render)
  try {
    const hdrs = await headers();
    const ip = hdrs.get("cf-connecting-ip")
      ?? hdrs.get("x-forwarded-for")?.split(",")[0]?.trim()
      ?? "unknown";
    const userAgent = hdrs.get("user-agent") ?? "";
    const referrer = hdrs.get("referer") ?? "";

    const { ctx } = await getCloudflareContext({ async: true });
    ctx.waitUntil(
      logProspectVisit({
        slug,
        businessName: business.businessInfo.name,
        ip,
        userAgent,
        referrer,
      })
    );
  } catch {
    // Local dev or missing Cloudflare context — skip tracking
  }

  const jsonLd = buildJsonLd(business);
  const siteHTML = renderSiteHTML(business);

  // Serialize only what the client-side interactions need
  const clientData = serializeForScript({
    testimonials: business.testimonials,
    services: business.services,
    photos: business.photos,
    hoursSchedule: business.hoursSchedule,
  });

  return (
    <>
      {/* Structured data */}
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: serializeForScript escapes
          // `<` to \u003c, so no field can close this tag early.
          dangerouslySetInnerHTML={{ __html: serializeForScript(schema) }}
        />
      ))}

      {/* Client template CSS */}
      <link rel="stylesheet" href="/site-assets/css/styles.css" />
      <link rel="stylesheet" href="/site-assets/css/themes.css" />

      {/* Server-rendered site — same HTML as the delivered client template */}
      <div
        id="site-root"
        data-theme={business.theme}
        className="site-container"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: server-rendered from site-renderer.ts
        dangerouslySetInnerHTML={{ __html: siteHTML }}
      />

      {/* Pass business data to client-side interactions */}
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: clientData comes from
        // serializeForScript, which escapes `<` and the JS line terminators.
        dangerouslySetInnerHTML={{
          __html: `window.__BUSINESS=${clientData};`,
        }}
      />
      <script src="/site-assets/js/interactions.js" defer />
    </>
  );
}
