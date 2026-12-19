import { describe, expect, it } from "vitest";
import { clubs } from "../data/clubs";
import { detectConflicts, generateChallenge } from "./generator";

describe("generateChallenge", () => {
  it("creates a version-aware FC 24 tactical brief", () => {
    const c = generateChallenge({ version: "FC 24", club: clubs[0], difficulty: "Challenging", philosophies: ["Moneyball"], seed: 42 });
    expect(c.tactics.join(" ")).toContain("do not apply FC IQ");
  });
  it("keeps FC 27 provisional", () => {
    const c = generateChallenge({ version: "FC 27", club: clubs[0], difficulty: "Balanced", philosophies: ["Youth Academy"], seed: 42 });
    expect(c.tactics.join(" ")).toContain("verify all FC 27-specific options");
  });
  it("returns challenge rules", () => {
    const c = generateChallenge({ version: "FC 25", club: clubs[0], difficulty: "Insane", philosophies: ["Moneyball","Youth Academy"], seed: 42 });
    expect(c.rules.length).toBeGreaterThan(0);
  });
});
