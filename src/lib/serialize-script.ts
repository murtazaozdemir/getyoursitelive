/**
 * Serialize a value for embedding inside a <script> element.
 *
 * JSON.stringify escapes neither `<` nor `/`, so a literal `</script>` in any
 * business field (owner-editable through both admin editors, and seeded from
 * the Google Places API for prospect rows) would close the tag early and let
 * the remainder parse as HTML — stored XSS against every visitor to that page.
 *
 * Escaping to `\u003c` is the right fix rather than HTML-entity escaping:
 * `\u003c` is a valid JSON string escape that JSON.parse and the JS parser both
 * turn back into `<`, so the data survives intact, whereas `&lt;` would arrive
 * as literal text and corrupt it. U+2028/U+2029 are escaped too — they are
 * legal raw inside JSON but are line terminators to a JS parser, which would
 * break an assignment such as `window.__BUSINESS=<json>;`.
 *
 * Safe for both `<script type="application/ld+json">` bodies and inline JS
 * expression position.
 */
export function serializeForScript(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
