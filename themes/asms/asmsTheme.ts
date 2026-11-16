// Theme trial (branch astryx-theme-stone): Astryx's own Stone theme — warm stone and
// slate, Montserrat headings, Figtree body — with the site's crisp corners. The export
// keeps the name `asmsTheme` so pages and admin need no changes; `npm run theme:build`
// regenerates app/astryx/asms.css and asms.js.
//
// Stone's dark mode (slate) paints the bands that nest <ForestTheme>.
import { defineTheme } from "@astryxdesign/core/theme";
import { stoneTheme } from "@astryxdesign/theme-stone";

export const asmsTheme = defineTheme({
  name: "asms",
  extends: stoneTheme,
  // Stone's families and heading weights, at the site's 16px base (Stone ships 14px).
  typography: {
    scale: { base: 16, ratio: 1.22 },
    body: { family: "var(--font-body-face)", fallbacks: "Figtree, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif" },
    heading: { family: "var(--font-heading-face)", fallbacks: "Montserrat, Figtree, -apple-system, BlinkMacSystemFont, sans-serif", weights: { 3: "bold", 4: "bold" } },
    code: { family: "ui-monospace", fallbacks: "\"SF Mono\", Monaco, Consolas, monospace" },
  },
  tokens: {
    // Crisp corners, as on the main Astryx branch.
    "--radius-inner": "3px",
    "--radius-element": "6px",
    "--radius-container": "10px",
    "--radius-page": "16px",
    "--radius-chat": "16px",
  },
});
