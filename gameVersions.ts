export type GameVersion = "FC 24" | "FC 25" | "FC 26" | "FC 27";
export const gameVersions: Record<GameVersion, {
  label: string; tacticalSystem: string; supported: string[]; unavailable: string[]; status: string;
}> = {
  "FC 24": {
    label: "EA SPORTS FC 24", tacticalSystem: "Tactical Visions & Instructions",
    supported: ["Manager Career", "Player Career", "Youth Academy", "Scouting networks", "Development plans", "Training plans & sharpness", "Custom formations and player instructions"],
    unavailable: ["FC IQ player roles", "Manager Live Challenges", "Authentic / Competitive gameplay presets"],
    status: "Established"
  },
  "FC 25": {
    label: "EA SPORTS FC 25", tacticalSystem: "FC IQ",
    supported: ["Manager Career", "Player Career", "FC IQ player roles", "Role familiarity", "Tactical presets", "Youth Academy Rush", "Custom tactics"],
    unavailable: ["FC 26 Manager Live Challenge content"],
    status: "Established"
  },
  "FC 26": {
    label: "EA SPORTS FC 26", tacticalSystem: "Updated FC IQ",
    supported: ["Manager Career", "Player Career", "Authentic / Competitive presets", "Updated FC IQ roles", "Manager Live Challenges", "Career-specific settings"],
    unavailable: [],
    status: "Version profile"
  },
  "FC 27": {
    label: "EA SPORTS FC 27", tacticalSystem: "Provisional — verify in-game",
    supported: ["Version-aware challenge templates", "Core Manager / Player Career structure", "Custom rules and tracking"],
    unavailable: ["Unverified FC 27-specific mechanics are intentionally disabled"],
    status: "Provisional"
  }
};

export const versionNotes: Record<GameVersion, string> = {
  "FC 24": "Uses the pre-FC IQ tactical model: formations, tactical visions and individual instructions. FC IQ role familiarity is not used.",
  "FC 25": "Uses FC IQ roles and role familiarity. Tactical instructions from FC 24 are not copied across as if they were identical.",
  "FC 26": "Uses an updated FC IQ profile and separates Authentic and Competitive gameplay presets. Confirm exact in-game options before applying a generated setup.",
  "FC 27": "Provisional compatibility mode. Only generic career rules are generated until FC 27 mechanics are verified against reliable release information."
};
