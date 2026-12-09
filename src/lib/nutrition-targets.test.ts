import { describe, expect, it } from "bun:test";
import { computeTargets, TEEN_CALORIE_FLOOR } from "@/lib/nutrition-targets";

const baseTeen = {
  age: 17,
  sex: "female" as const,
  height_cm: 145,
  weight_kg: 40,
  activity: "sedentary" as const,
};

describe("age-aware calorie targets", () => {
  it("keeps every under-18 goal at or above the teen floor without a deficit", () => {
    const goals = ["lose", "maintain", "gain", "recomp"] as const;
    const calories = goals.map((goal) => computeTargets({ ...baseTeen, goal }).calories);
    expect(calories.every((value) => value >= TEEN_CALORIE_FLOOR)).toBe(true);
    expect(new Set(calories).size).toBe(1);
  });

  it("retains the adult loss adjustment at age 18", () => {
    const maintain = computeTargets({ ...baseTeen, age: 18, goal: "maintain" });
    const lose = computeTargets({ ...baseTeen, age: 18, goal: "lose" });
    expect(lose.calories).toBe(maintain.calories - 500);
  });
});