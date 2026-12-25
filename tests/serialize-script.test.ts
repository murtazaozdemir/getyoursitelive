import { test } from "node:test";
import assert from "node:assert/strict";
import { serializeForScript } from "@/lib/serialize-script";

// Regression tests for the stored-XSS fix in src/app/[slug]/page.tsx.
// Business fields are owner-editable and prospect rows are seeded from the
// Google Places API, so a field containing `</script>` must not be able to
// close the tag it is serialized into.

test("escapes < and > so a field cannot close the script tag", () => {
  const out = serializeForScript({ name: "</script><img src=x onerror=alert(1)>" });
  assert.ok(!out.includes("</script>"), "raw </script> survived serialization");
  assert.ok(!out.includes("<"), "raw < survived serialization");
  assert.ok(!out.includes(">"), "raw > survived serialization");
  assert.ok(out.includes("\\u003c"), "< was not escaped to \\u003c");
});

test("the escaping is lossless — JSON.parse returns the original value", () => {
  const value = {
    name: "</script><script>evil()</script>",
    faq: [{ question: "a < b?", answer: "yes, and b > a" }],
    nested: { deep: ["<<>>", "&", "'", '"'] },
  };
  assert.deepEqual(JSON.parse(serializeForScript(value)), value);
});

test("escapes U+2028 and U+2029, which break a JS assignment", () => {
  // Legal raw inside JSON, but line terminators to a JS parser — so
  // `window.__BUSINESS=<json>;` would be a syntax error without this.
  const out = serializeForScript({ tagline: "line\u2028break\u2029here" });
  assert.ok(!out.includes("\u2028"), "raw U+2028 survived");
  assert.ok(!out.includes("\u2029"), "raw U+2029 survived");
  assert.equal(JSON.parse(out).tagline, "line\u2028break\u2029here");
});

test("output is valid JS in expression position", () => {
  const value = { a: "</script>", b: "\u2028", c: 1, d: null, e: [true, false] };
  // Mirrors what page.tsx writes: `window.__BUSINESS=${clientData};`
  const parsed = new Function(`return (${serializeForScript(value)});`)() as typeof value;
  assert.deepEqual(parsed, value);
});

test("leaves ordinary content untouched apart from the escapes", () => {
  assert.equal(serializeForScript({ phone: "973-555-0100" }), '{"phone":"973-555-0100"}');
});
