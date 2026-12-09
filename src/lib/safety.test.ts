import { describe, expect, it } from "bun:test";
import { complementFor, conflictsWithAllergens, normalizeAllergies } from "@/lib/food-graph";
import { filterSuggestions, guardAllergenAdvice } from "@/lib/safety";

describe("allergy normalization and guards", () => {
  it("normalizes onboarding labels and blocks common derivatives", () => {
    expect(normalizeAllergies(["Peanuts", "Dairy", "Eggs", "Wheat/Gluten", "Sulfites"])).toEqual([
      "peanut", "milk", "egg", "wheat", "sulphites",
    ]);
    expect(conflictsWithAllergens("peanut butter", ["Peanuts"])).toBe(true);
    expect(conflictsWithAllergens("ghee and paneer", ["Dairy"])).toBe(true);
    expect(conflictsWithAllergens("atta flatbread", ["Wheat/Gluten"])).toBe(true);
  });

  it("filters nested recipe ingredients and allergen-bearing complement options", () => {
    const recipes = [
      { name: "Rice bowl", ingredients: ["rice", "peanut chutney"] },
      { name: "Lentil bowl", ingredients: ["rice", "lentils"] },
    ];
    expect(filterSuggestions(recipes, ["Peanuts"]).safe.map((recipe) => recipe.name)).toEqual(["Lentil bowl"]);
    const complement = complementFor("salmon", ["Dairy"]);
    expect(complement?.pair).toContain("sardine");
    expect(complement?.pair).not.toContain("milk");
  });

  it("removes unsafe food advice before it reaches the user", () => {
    const result = guardAllergenAdvice("Try lentils for protein. Add peanut butter for extra energy.", ["Peanuts"]);
    expect(result.filtered).toBe(true);
    expect(result.text).toContain("lentils");
    expect(result.text).not.toContain("peanut butter");
  });
});