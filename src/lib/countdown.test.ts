import { describe, expect, it } from "vitest";
import { formatCountdown } from "./client/useNow";

describe("formatCountdown", () => {
  it("shows days only when there are any", () => {
    expect(formatCountdown((2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000)).toBe(
      "2 д 03:04:05",
    );
    expect(formatCountdown((3600 + 1) * 1000)).toBe("01:00:01");
  });
  it("never goes negative", () => {
    expect(formatCountdown(-5000)).toBe("00:00:00");
  });
});
