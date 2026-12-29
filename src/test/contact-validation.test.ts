import { describe, expect, it } from "vitest";
import { contactNumberSchema } from "../lib/contact-validation";

describe("contactNumberSchema", () => {
  it("accepts an international contact number with common formatting", () => {
    expect(contactNumberSchema.safeParse("+234 801 234 5678").success).toBe(true);
  });

  it("rejects numbers with fewer than 7 digits", () => {
    expect(contactNumberSchema.safeParse("123-456").success).toBe(false);
  });

  it("rejects numbers with more than 15 digits", () => {
    expect(contactNumberSchema.safeParse("1234567890123456").success).toBe(false);
  });

  it("rejects non-phone characters", () => {
    expect(contactNumberSchema.safeParse("call-me-234").success).toBe(false);
  });

  it("rejects an empty contact number", () => {
    expect(contactNumberSchema.safeParse("").success).toBe(false);
  });
});