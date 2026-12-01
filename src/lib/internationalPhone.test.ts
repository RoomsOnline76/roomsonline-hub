import { describe, it, expect } from "vitest";
import { isValidInternationalPhone, internationalPhoneError } from "./internationalPhone";

describe("international guest phone", () => {
  it("accepts a number with + and country code", () => {
    expect(isValidInternationalPhone("+27 82 123 4567")).toBe(true);
    expect(isValidInternationalPhone("+44 (20) 7946-0958")).toBe(true);
  });
  it("rejects a local number without country code", () => {
    expect(isValidInternationalPhone("082 123 4567")).toBe(false);
    expect(internationalPhoneError("0821234567")).toMatch(/country code/);
  });
  it("rejects empty, letters, too short and too long", () => {
    expect(isValidInternationalPhone("")).toBe(false);
    expect(isValidInternationalPhone("+27 82 abc")).toBe(false);
    expect(isValidInternationalPhone("+27 82")).toBe(false);
    expect(isValidInternationalPhone("+1234567890123456")).toBe(false);
  });
});
