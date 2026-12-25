import { test } from "node:test";
import assert from "node:assert/strict";
import { validateBusiness } from "@/lib/business-validation";
import { getAllTemplates } from "@/lib/templates/registry";
import type { Business } from "@/lib/business-types";

// validateBusiness is the last check before a save reaches D1, and it runs
// client-side too. A hole here writes bad rows that only surface at render.

function fixture(): Business {
  return getAllTemplates()[0].buildProspectBusiness(
    "star-auto",
    "Star Auto Repair Center",
    "973-555-0100",
    "123 Bird Street, Clifton, NJ 07011",
  );
}

test("every vertical template produces a prospect business that validates", () => {
  // If a template ever seeds a duplicate service id or a bad time, this is
  // where it shows up rather than on a customer's page.
  for (const t of getAllTemplates()) {
    const prospect = t.buildProspectBusiness(
      "t-slug", "Test Business", "973-555-0100", "1 Main St, Clifton, NJ 07011",
    );
    assert.deepEqual(validateBusiness(prospect), { ok: true }, `${t.id} prospect build is invalid`);
  }
});

test("a blank build needs address and phone filled in by its caller", () => {
  // buildBlankBusiness takes only slug/name/theme, so it cannot populate the
  // two fields validateBusiness requires. That contract is why
  // /admin/business/new collects them: it was shipping without those inputs,
  // so every "Create business" was rejected with "Address is required."
  // Guard both halves so neither side can drift back.
  for (const t of getAllTemplates()) {
    const blank = t.buildBlankBusiness("t-slug", "Test Business", "modern");
    assert.equal(blank.businessInfo.address, "", `${t.id} blank build seeds an address`);
    assert.equal(blank.businessInfo.phone, "", `${t.id} blank build seeds a phone`);
    assert.equal(
      validateBusiness(blank).ok, false,
      `${t.id}: a blank build should not validate until the caller fills it in`,
    );

    blank.businessInfo.address = "1 Main St, Clifton, NJ 07011";
    blank.businessInfo.phone = "973-555-0100";
    assert.deepEqual(
      validateBusiness(blank), { ok: true },
      `${t.id} blank build is invalid even with address and phone supplied`,
    );
  }
});

test("rejects slugs that are not lowercase-hyphen", () => {
  for (const bad of ["Star-Auto", "star auto", "-star-auto", "star-auto-", "star_auto", ""]) {
    const b = fixture();
    b.slug = bad;
    assert.equal(validateBusiness(b).ok, false, `slug "${bad}" was accepted`);
  }
});

test("accepts a single-character slug and a 64-character slug", () => {
  const b = fixture();
  b.slug = "a";
  assert.equal(validateBusiness(b).ok, true);
  b.slug = "a".repeat(64);
  assert.equal(validateBusiness(b).ok, true);
  b.slug = "a".repeat(65);
  assert.equal(validateBusiness(b).ok, false, "65 chars should be over the limit");
});

test("rejects an unknown theme", () => {
  const b = fixture();
  b.theme = "neon" as Business["theme"];
  assert.equal(validateBusiness(b).ok, false);
});

test("requires name, address and phone, and treats whitespace as absent", () => {
  for (const field of ["name", "address", "phone"] as const) {
    const blanked = fixture();
    blanked.businessInfo[field] = "   ";
    assert.equal(validateBusiness(blanked).ok, false, `blank ${field} was accepted`);
  }
});

test("rejects hours that are not HH:MM, and accepts null for a closed day", () => {
  const b = fixture();
  b.hoursSchedule.mon = { open: "8:00", close: "18:00" };   // missing leading zero
  assert.equal(validateBusiness(b).ok, false);
  b.hoursSchedule.mon = { open: "08:00", close: "24:00" };  // 24 is not a valid hour
  assert.equal(validateBusiness(b).ok, false);
  b.hoursSchedule.mon = { open: "08:00", close: "18:60" };  // 60 is not a valid minute
  assert.equal(validateBusiness(b).ok, false);
  b.hoursSchedule.mon = { open: "00:00", close: "23:59" };
  assert.equal(validateBusiness(b).ok, true);
  b.hoursSchedule.mon = null;
  assert.equal(validateBusiness(b).ok, true);
});

test("rejects duplicate ids in every repeatable collection", () => {
  const cases: Array<[string, (b: Business) => void]> = [
    ["services", (b) => { b.services = [b.services[0], { ...b.services[0] }]; }],
    ["deals", (b) => {
      const d = { id: "d1", title: "x", description: "y", badge: "", price: "", wasPrice: "" } as Business["deals"][number];
      b.deals = [d, { ...d }];
    }],
    ["pricing", (b) => {
      const p = { id: "p1", name: "x", price: "1", popular: false, features: [] } as unknown as Business["pricing"][number];
      b.pricing = [p, { ...p }];
    }],
    ["faqs", (b) => {
      const f = { id: "f1", question: "q", answer: "a" } as Business["faqs"][number];
      b.faqs = [f, { ...f }];
    }],
  ];
  for (const [label, mutate] of cases) {
    const b = fixture();
    mutate(b);
    const res = validateBusiness(b);
    assert.equal(res.ok, false, `duplicate ${label} ids were accepted`);
  }
});

test("an empty collection is valid, not a duplicate-id failure", () => {
  const b = fixture();
  b.services = [];
  b.deals = [];
  b.pricing = [];
  b.faqs = [];
  assert.deepEqual(validateBusiness(b), { ok: true });
});
