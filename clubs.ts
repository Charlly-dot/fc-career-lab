export type Club = { name: string; country: string; league: string; tier: string; tags: string[]; rep: number; budget: "Low" | "Medium" | "High"; };
export const clubs: Club[] = [
  { name: "Sunderland", country: "England", league: "EFL Championship", tier: "Second tier", tags: ["Sleeping giant", "Historic", "Large fanbase"], rep: 3, budget: "Medium" },
  { name: "Portsmouth", country: "England", league: "EFL Championship", tier: "Second tier", tags: ["Historic", "Underdog"], rep: 2, budget: "Low" },
  { name: "Wrexham", country: "Wales", league: "EFL League One", tier: "Third tier", tags: ["Road to Glory", "Underdog"], rep: 2, budget: "Medium" },
  { name: "Hamburger SV", country: "Germany", league: "2. Bundesliga", tier: "Second tier", tags: ["Fallen giant", "Historic"], rep: 4, budget: "Medium" },
  { name: "Schalke 04", country: "Germany", league: "2. Bundesliga", tier: "Second tier", tags: ["Fallen giant", "Academy"], rep: 4, budget: "Low" },
  { name: "Saint-Étienne", country: "France", league: "Ligue 2", tier: "Second tier", tags: ["Fallen giant", "Historic"], rep: 3, budget: "Low" },
  { name: "Deportivo La Coruña", country: "Spain", league: "Primera Federación / database dependent", tier: "Database dependent", tags: ["Fallen giant", "Historic"], rep: 3, budget: "Low" },
  { name: "Parma", country: "Italy", league: "Serie A / version dependent", tier: "Version dependent", tags: ["Historic", "Rebuild"], rep: 3, budget: "Medium" },
  { name: "Ajax", country: "Netherlands", league: "Eredivisie", tier: "Top tier", tags: ["Academy", "Historic"], rep: 5, budget: "High" },
  { name: "Athletic Club", country: "Spain", league: "LaLiga", tier: "Top tier", tags: ["Nationality restriction", "One-club identity"], rep: 4, budget: "Medium" },
  { name: "Boavista", country: "Portugal", league: "Liga Portugal / version dependent", tier: "Version dependent", tags: ["Financial rebuild", "Underdog"], rep: 2, budget: "Low" },
  { name: "Dynamo Dresden", country: "Germany", league: "3. Liga / version dependent", tier: "Version dependent", tags: ["Road to Glory", "Historic"], rep: 2, budget: "Low" }
];
