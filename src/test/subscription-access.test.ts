import { describe, expect, it } from "vitest";
import {
  getLegacyTrialEndsAt,
  isLegacyTrialActive,
  isSubscriptionExemptPath,
} from "@/lib/subscription-access";

describe("subscription access policy", () => {
  it("requires new signups to subscribe instead of granting a trial", () => {
    const newSignup = "2026-12-27T05:56:00.000Z";

    expect(getLegacyTrialEndsAt(newSignup)).toBeNull();
    expect(isLegacyTrialActive(newSignup, Date.parse("2026-12-27T06:00:00.000Z"))).toBe(false);
  });

  it("preserves an earlier account's original 30-day trial only until it expires", () => {
    const existingSignup = "2026-12-20T05:56:00.000Z";
    const trialEndsAt = "2027-01-19T05:56:00.000Z";

    expect(getLegacyTrialEndsAt(existingSignup)).toBe(trialEndsAt);
    expect(isLegacyTrialActive(existingSignup, Date.parse("2027-01-19T05:55:59.999Z"))).toBe(true);
    expect(isLegacyTrialActive(existingSignup, Date.parse(trialEndsAt))).toBe(false);
  });

  it("lets unpaid users reach Wallet while keeping other paid routes locked", () => {
    expect(isSubscriptionExemptPath("/wallet")).toBe(true);
    expect(isSubscriptionExemptPath("/social")).toBe(true);
    expect(isSubscriptionExemptPath("/sales")).toBe(false);
  });
});