// ASMS-Rounaqh "Maison" theme (branch astryx-maison): an editorial, premium look.
// Light mode is ivory paper with ink-black type and buttons; dark mode is noir with ivory
// type and champagne-gold accents. Sections that sit on black nest <ForestTheme> (the
// dark-band wrapper), so every Astryx component inside them follows. Square corners and a
// high-contrast serif for headings. Run `npm run theme:build` after editing.
import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

const c = {
  ivory: "#F5F1EA", ivory2: "#ECE6DB", ivory3: "#E2DACB", paper: "#FBF9F5",
  ink: "#12110F", ink2: "#3A3732", stone: "#6B655C", rule: "#D4CCBE",
  noir: "#0F0E0C", noir2: "#181715", noir3: "#22201C", noirRule: "#3A3631",
  bone: "#EFE9DF", bone2: "#A59C8E",
  gold: "#C9AE7C", goldDeep: "#8C6D3F", goldMid: "#A8874F",
  error: "#A3261F", errorNoir: "#F09A8E", success: "#3F6B4A", successNoir: "#9CC7A6",
};

export const asmsTheme = defineTheme({
  name: "asms",
  extends: neutralTheme,
  typography: {
    scale: { base: 16, ratio: 1.3 },
    // next/font serves the faces under hashed names exposed as these variables.
    body: { family: "var(--font-body-face)", fallbacks: "Jost, ui-sans-serif, system-ui, sans-serif" },
    heading: { family: "var(--font-heading-face)", fallbacks: "\"Cormorant Garamond\", Georgia, \"Times New Roman\", serif", weights: { 1: "500", 2: "500", 3: "500", 4: "600" } },
  },
  // Keep the light lead weight on phones too (the base theme's phone rule resets it).
  adaptations: {
    rules: [{ when: { pointer: "coarse", width: { below: "lg" } }, value: { tokens: { "--text-large-weight": "400" } } }],
  },
  tokens: {
    // Lead paragraphs stay light in this look; weight comes from size, not boldness.
    "--text-large-weight": "400",
    "--radius-inner": "0px",
    "--radius-element": "1px",
    "--radius-container": "2px",
    "--radius-page": "0px",
    "--radius-chat": "2px",

    "--color-background-body": [c.ivory, c.noir],
    "--color-background-surface": [c.ivory, c.noir],
    "--color-background-card": [c.paper, c.noir2],
    "--color-background-popover": [c.paper, c.noir3],
    "--color-background-muted": [c.ivory2, c.noir2],
    "--color-background-inverted": [c.noir, c.bone],

    "--color-accent": [c.ink, c.gold],
    "--color-accent-muted": ["#12110F14", "#C9AE7C26"],
    "--color-on-accent": [c.ivory, c.noir],
    "--color-text-accent": [c.goldDeep, c.gold],
    "--color-icon-accent": [c.goldMid, c.gold],

    "--color-text-primary": [c.ink, c.bone],
    "--color-text-secondary": [c.stone, c.bone2],
    "--color-text-disabled": ["#A39C90", "#6E675D"],
    "--color-icon-primary": [c.ink, c.bone],
    "--color-icon-secondary": [c.stone, c.bone2],
    "--color-on-dark": c.bone,
    "--color-on-light": c.ink,

    "--color-border": ["#12110F24", "#EFE9DF29"],
    "--color-border-emphasized": [c.rule, c.noirRule],
    "--color-neutral": ["#12110F0F", "#EFE9DF1A"],
    "--color-overlay": ["#0F0E0CB3", "#000000CC"],
    "--color-overlay-hover": ["#12110F0A", "#EFE9DF12"],
    "--color-overlay-pressed": ["#12110F17", "#EFE9DF21"],
    "--color-shadow": ["#12110F14", "#00000066"],
    "--color-track": [c.ivory3, c.noirRule],
    "--color-skeleton": [c.ivory3, c.noir3],

    "--color-success": [c.success, c.success],
    "--color-text-success": [c.success, c.successNoir],
    "--color-error": [c.error, c.error],
    "--color-text-error": [c.error, c.errorNoir],
    "--color-warning": [c.goldMid, c.gold],
    "--color-on-warning": [c.noir, c.noir],
    "--color-warning-muted": ["#A8874F24", "#C9AE7C2E"],
    "--color-on-warning-muted": [c.goldDeep, c.gold],
    "--color-text-warning": [c.goldDeep, c.gold],
    "--color-info": [c.ink2, c.bone],
    "--color-info-muted": ["#12110F12", "#EFE9DF1A"],
    "--color-on-info-muted": [c.ink, c.bone],
    "--color-text-info": [c.ink2, c.bone],
  },
});
