import { describe, expect, it } from "vitest";
import { isEmail, normalizeKenyanPhone } from "./validation";

describe("normalizeKenyanPhone", () => {
  it.each([
    ["0712 345 678", "254712345678"],
    ["+254 712 345 678", "254712345678"],
    ["254712345678", "254712345678"],
    ["712345678", "254712345678"],
    ["0110 123 456", "254110123456"],
    ["(0751) 128-860", "254751128860"],
  ])("normalises %s", (input, expected) => {
    expect(normalizeKenyanPhone(input)).toBe(expected);
  });

  it.each(["", "12345", "0812345678", "2547123456789", "07123abc78"])("rejects %s", (input) => {
    expect(normalizeKenyanPhone(input)).toBeNull();
  });
});

describe("isEmail", () => {
  it("accepts normal addresses and rejects malformed ones", () => {
    expect(isEmail("jane@company.co.ke")).toBe(true);
    expect(isEmail("jane@company")).toBe(false);
    expect(isEmail("not an email")).toBe(false);
  });
});
