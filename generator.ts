import { GameVersion } from "@/data/gameVersions";
import { Club } from "@/data/clubs";

export type Difficulty = "Casual" | "Balanced" | "Challenging" | "Hardcore" | "Insane";
export type Challenge = {
  id: string; title: string; club: Club; version: GameVersion; difficulty: Difficulty; careerType: string;
  premise: string; philosophies: string[]; recruitment: string[]; squad: string[];
  tactics: string[]; academy: string[]; finance: string[]; objectives: { title: string; season: string }[];
  recovery: string[]; rules: Rule[]; createdAt: string;
};
export type Rule = { id: string; text: string; difficulty: number; category: string; active: boolean };

const pools: Record<string, string[]> = {
  Moneyball: ["Prioritise value-for-money attributes over overall rating.", "Sell a player when a qualifying offer reaches 150% of their estimated value.", "No permanent signing may become the highest earner in the squad."],
  "Youth Academy": ["Promote at least two academy players every season.", "At least three matchday-squad places must be occupied by academy graduates.", "Youth signings must fit the club's chosen regional scouting footprint."],
  "Regional Recruitment": ["Only sign players from your club's home nation or neighbouring nations.", "Keep one active scout inside your chosen recruitment region.", "At least 60% of permanent signings must come from your selected region."],
  "Financial Restrictions": ["Spend no more than 60% of incoming transfer fees in the same window.", "Keep the top earner below 1.5× the squad's median wage.", "No transfer fee may exceed 25% of the season's starting budget."],
  "Selling Club": ["Accept offers from elite clubs that meet your premium valuation threshold.", "Replace every outgoing starter internally or with a player below their wage.", "Finish each season with a positive net transfer balance."],
  "Tactical Identity": ["Use the selected tactical identity for at least 70% of league matches.", "Recruit only players whose key attributes suit the chosen system.", "Change your primary tactical identity only after a full season."],
  "One-Club Philosophy": ["Do not sign players who have represented your fiercest domestic rival.", "Renewals take priority over like-for-like external replacements.", "Build a leadership group from players with at least two seasons at the club."],
  "Survival": ["Prioritise defensive depth before spending on luxury positions.", "Keep a minimum of 25% of the budget unspent until January.", "If survival is threatened, suspend all non-essential permanent transfers."]
};

const formations = ["4-3-3 Holding", "4-2-3-1 Wide", "4-4-2", "3-5-2", "4-1-4-1", "4-3-2-1", "5-3-2"];
const identities = ["Gegenpressing", "Positional Play", "Direct Counterattacking", "Possession Football", "Low Block", "High Press", "Wing Play", "Vertical Tiki-Taka", "Long Ball", "Flexible Transition Football"];
const objectives = [
  [{title:"Establish a stable mid-table finish",season:"Season 1"},{title:"Reach the promotion play-offs",season:"Season 2"},{title:"Win promotion and consolidate",season:"Seasons 3–4"},{title:"Qualify for continental competition",season:"Long term"}],
  [{title:"Finish above the club's previous league position",season:"Season 1"},{title:"Integrate two academy graduates",season:"Season 2"},{title:"Win a domestic cup tie against a higher-division club",season:"Seasons 2–3"},{title:"Become financially self-sustaining",season:"Long term"}],
  [{title:"Avoid relegation without breaking the wage model",season:"Season 1"},{title:"Build a core of players under 25",season:"Season 2"},{title:"Secure a top-half finish",season:"Seasons 3–4"},{title:"Challenge for promotion or Europe",season:"Long term"}]
];

const limits: Record<Difficulty, { transfer: number; academy: number; reinvest: number; severity: number }> = {
  Casual: { transfer: 5, academy: 1, reinvest: 90, severity: 1 },
  Balanced: { transfer: 4, academy: 2, reinvest: 75, severity: 2 },
  Challenging: { transfer: 2, academy: 2, reinvest: 60, severity: 3 },
  Hardcore: { transfer: 1, academy: 3, reinvest: 45, severity: 4 },
  Insane: { transfer: 1, academy: 4, reinvest: 30, severity: 5 }
};

const pick = <T,>(arr: T[], seed: number) => arr[Math.abs(seed) % arr.length];
const shuffle = <T,>(arr: T[], seed: number) => [...arr].sort((a,b) => ((a.toString().length + seed * 13) % 7) - ((b.toString().length + seed * 17) % 7));

export function generateChallenge(input: {
  version: GameVersion; club: Club; difficulty: Difficulty; philosophies: string[]; careerType: string; seed?: number;
}): Challenge {
  const seed = input.seed ?? Math.floor(Math.random() * 100000);
  const p = input.philosophies.length ? input.philosophies : ["Moneyball", "Youth Academy", "Financial Restrictions"];
  const cap = limits[input.difficulty];
  const rules = shuffle(p.flatMap(x => (pools[x] || ["Create a clear club-specific rule for this philosophy."]).map(text => ({ id: `${seed}-${x}-${text.slice(0,5)}`, text, difficulty: Math.min(5, cap.severity), category: x, active: true }))), seed)
    .slice(0, input.difficulty === "Insane" ? 9 : input.difficulty === "Hardcore" ? 8 : 6);
  const tactical = pick(identities, seed);
  const formation = pick(formations, seed + 11);
  const isIQ = input.version !== "FC 24";
  const tactics = [
    `Primary identity: ${tactical}.`,
    `Base shape: ${formation}.`,
    input.version === "FC 24" ? "Use FC 24 tactical vision and individual instructions; do not apply FC IQ role familiarity." :
      input.version === "FC 27" ? "Use generic tactical guidance only; verify all FC 27-specific options in-game." :
      `Use ${input.version} FC IQ roles and role familiarity where available.`,
    "Review tactical fit after each transfer window."
  ];
  const recruitment = [
    `Maximum ${cap.transfer} permanent signings per season.`,
    `Reinvest no more than ${cap.reinvest}% of transfer income.`,
    "Prioritise role fit, age curve and wage efficiency over headline overall rating.",
    p.includes("Regional Recruitment") ? "Recruit only within one declared region." : "Scouting must identify a role-specific need before a bid.",
    p.includes("Moneyball") ? "No signing may exceed the club's pre-declared value ceiling." : "Avoid panic buying in the final 48 hours of a window."
  ];
  const squad = [
    input.difficulty === "Insane" || input.difficulty === "Hardcore" ? "Maintain a first-team squad of 22–24 players." : "Maintain a balanced squad with two options for key positions.",
    p.includes("Youth Academy") ? `Promote at least ${cap.academy} academy player(s) each season.` : "Academy integration is encouraged but not mandatory.",
    "No player should be promised a role that the squad structure cannot support."
  ];
  const recovery = [
    "Relegation: enter a one-window financial reset; sell only one high earner and prioritise loans.",
    "Missed promotion: reduce the next window's permanent-signing limit by one, but allow academy promotions.",
    "Major player sale: replace internally first; if no suitable player exists, permit one emergency loan.",
    "Poor academy intake: extend scouting by one cycle and develop an existing prospect instead of restarting."
  ];
  return {
    id: `career-${seed}`, title: pick(["The Last Resort","Project New Dawn","The Academy Blueprint","The Value Revolution","Built, Not Bought","A Different Way"], seed),
    club: input.club, version: input.version, difficulty: input.difficulty, careerType: input.careerType,
    premise: `${input.club.name} appoints a new project manager to build a sustainable identity. The board accepts that progress may be uneven, but expects a clear football model and measurable improvement.`,
    philosophies: p, recruitment, squad, tactics,
    academy: [`Active youth scouts: ${input.difficulty === "Insane" ? 1 : input.difficulty === "Hardcore" ? 1 : 2}.`, "Choose a defined scouting region and keep it consistent for the season.", "Track academy minutes and promotion outcomes each season."],
    finance: [`Reinvest up to ${cap.reinvest}% of incoming transfer fees.`, "Keep wage growth below revenue growth where practical.", "Maintain an emergency reserve before the winter window."],
    objectives: pick(objectives, seed + 3), recovery, rules, createdAt: new Date().toISOString()
  };
}

export function detectConflicts(rules: Rule[]) {
  const active = rules.filter(r => r.active).map(r => r.text.toLowerCase());
  const conflicts: string[] = [];
  if (active.some(x => x.includes("only sign") || x.includes("recruit only")) && active.some(x => x.includes("global scouting"))) conflicts.push("Regional-only recruitment conflicts with unrestricted global scouting.");
  if (active.some(x => x.includes("no permanent signing")) && active.some(x => x.includes("permanent signings"))) conflicts.push("A no-signing rule conflicts with a permanent-signing allowance.");
  if (active.some(x => x.includes("sell")) && active.some(x => x.includes("never sell"))) conflicts.push("Mandatory selling conflicts with a never-sell restriction.");
  return conflicts;
}
