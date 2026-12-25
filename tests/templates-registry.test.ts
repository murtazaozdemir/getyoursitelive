import { test } from "node:test";
import assert from "node:assert/strict";
import {
  getTemplateForCategory,
  isCategoryMapped,
  getAllTemplates,
  getAllCategories,
} from "@/lib/templates/registry";

// The registry is what decides which vertical's default content a business
// renders with. A category that silently misses falls back to `generic`, which
// looks like working software, so the lookup is worth pinning.

test("a mapped category resolves to a real vertical, not the fallback", () => {
  const t = getTemplateForCategory("Car repair and maintenance service");
  assert.notEqual(t.id, "generic");
  assert.equal(isCategoryMapped("Car repair and maintenance service"), true);
});

test("category lookup is case-insensitive", () => {
  const exact = getTemplateForCategory("Car repair and maintenance service");
  const shouty = getTemplateForCategory("CAR REPAIR AND MAINTENANCE SERVICE");
  assert.equal(shouty.id, exact.id);
  assert.equal(isCategoryMapped("car repair and maintenance service"), true);
});

test("an unknown category falls back to generic and reports as unmapped", () => {
  assert.equal(getTemplateForCategory("Interpretive dance studio").id, "generic");
  assert.equal(isCategoryMapped("Interpretive dance studio"), false);
});

test("every template declares at least one category, and none collide", () => {
  const seen = new Map<string, string>();
  for (const t of getAllTemplates()) {
    assert.ok(t.categories.length > 0, `${t.id} declares no categories`);
    for (const cat of t.categories) {
      const key = cat.toLowerCase();
      assert.equal(
        seen.has(key),
        false,
        `category "${cat}" is claimed by both ${seen.get(key)} and ${t.id}`,
      );
      seen.set(key, t.id);
    }
  }
});

test("every declared category resolves back to its own template", () => {
  for (const t of getAllTemplates()) {
    for (const cat of t.categories) {
      assert.equal(getTemplateForCategory(cat).id, t.id, `"${cat}" misroutes`);
    }
  }
});

test("getAllCategories covers every template's categories plus Other", () => {
  const all = getAllCategories();
  assert.ok(all.includes("Other"), '"Other" is missing from the dropdown list');
  for (const t of getAllTemplates()) {
    for (const cat of t.categories) assert.ok(all.includes(cat), `${cat} missing`);
  }
});

test("generic is the fallback and is deliberately not in the mapped list", () => {
  // getAllTemplates is what the admin dropdown iterates; generic is reachable
  // only as a fallback, so it must not appear there.
  assert.equal(getAllTemplates().some((t) => t.id === "generic"), false);
});
