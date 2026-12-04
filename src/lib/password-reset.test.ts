import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isRecoveryHash, validateNewPassword } from "./password-reset.ts";

describe("password recovery validation", () => {
  it("accepts only a recovery link hash", () => {
    assert.equal(isRecoveryHash("#access_token=token&type=recovery"), true);
    assert.equal(isRecoveryHash("#access_token=token&type=signup"), false);
    assert.equal(isRecoveryHash(""), false);
  });

  it("requires a password of at least eight characters", () => {
    assert.equal(validateNewPassword("short7", "short7"), "Password must be at least 8 characters.");
    assert.equal(validateNewPassword("longenough", "longenough"), null);
  });

  it("requires both new password fields to match", () => {
    assert.equal(validateNewPassword("longenough", "different"), "Passwords do not match.");
  });
});
