import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { pitch: "#111713", panel: "#171e19", line: "#29342d", acid: "#b8f36b" } } },
  plugins: []
};
export default config;
