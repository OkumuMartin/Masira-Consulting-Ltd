import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("keeps custom display font sizes alongside text colours", () => {
    expect(cn("text-display-md font-semibold", "text-white")).toBe("text-display-md font-semibold text-white");
  });

  it("still resolves genuine conflicts", () => {
    expect(cn("h-12 rounded-xl", "h-10 rounded-full")).toBe("h-10 rounded-full");
  });
});
