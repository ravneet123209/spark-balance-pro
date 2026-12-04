import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { calculateBudget, monthStart } from "./budget.ts";

describe("monthly budget calculations", () => {
  it("calculates remaining balance and caps progress at 100 percent", () => {
    assert.deepEqual(calculateBudget(400, 1000), {
      spent: 400,
      remaining: 600,
      percentage: 40,
      isOverBudget: false,
    });
    assert.deepEqual(calculateBudget(1200, 1000), {
      spent: 1200,
      remaining: -200,
      percentage: 100,
      isOverBudget: true,
    });
  });

  it("handles an unset budget without dividing by zero", () => {
    assert.deepEqual(calculateBudget(100, 0), {
      spent: 100,
      remaining: -100,
      percentage: 0,
      isOverBudget: false,
    });
  });

  it("uses the first day for a monthly database record", () => {
    assert.equal(monthStart("2026-12"), "2026-12-01");
  });
});
