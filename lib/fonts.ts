import localFont from "next/font/local";

/**
 * Vivacity-inspired type (restyle layer — see app/vivacity.css).
 *
 * Outfit is the single family across the whole site: it publishes as
 * --font-sans (what every rule in theme.css resolves to) and vivacity.css points
 * --font-display at it too, so headings and body share one typeface — 'Outfit',
 * sans-serif — with weight doing the work.
 *
 * To undo the restyle, revert this file (PP Mori below reclaims --font-sans) and
 * app/vivacity.css.
 *
 * Self-hosted rather than loaded through next/font/google. The Google loader
 * downloads the font at BUILD time, and Hostinger's build server could not
 * reach fonts.googleapis.com (deploy of dd945a5 failed with "next/font/google
 * queries have exactly one entry"). A local file makes the build independent of
 * the network. Same face: the Outfit variable font (OFL-1.1, from
 * @fontsource-variable/outfit 5.3.0), Latin subset, one file covering every
 * weight from 100 to 900.
 */
export const outfit = localFont({
  src: [{ path: "../public/theme/fonts/Outfit-Variable.woff2", weight: "100 900", style: "normal" }],
  display: "swap",
  variable: "--font-sans",
  fallback: ["sans-serif"],
});

/**
 * The real PP Mori, self-hosted. Kept available as --font-mori; nothing
 * references it while the Vivacity restyle is active, so the browser never
 * downloads the faces. Reverting fonts.ts restores it to --font-sans.
 *
 * Weight names map to the theme's numeric scale:
 *   Extralight 100 · Light 200 · Book 300 · Regular 400
 *   Medium 500 · SemiBold 600 · Bold 700
 * Body copy is weight 300 (Book) — the theme leans on it heavily, so keep it.
 */
export const ppMori = localFont({
  src: [
    { path: "../public/theme/fonts/PPMori-Extralight.woff2", weight: "100", style: "normal" },
    { path: "../public/theme/fonts/PPMori-ExtralightItalic.woff2", weight: "100", style: "italic" },
    { path: "../public/theme/fonts/PPMori-Light.woff2", weight: "200", style: "normal" },
    { path: "../public/theme/fonts/PPMori-LightItalic.woff2", weight: "200", style: "italic" },
    { path: "../public/theme/fonts/PPMori-Book.woff2", weight: "300", style: "normal" },
    { path: "../public/theme/fonts/PPMori-BookItalic.woff2", weight: "300", style: "italic" },
    { path: "../public/theme/fonts/PPMori-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/theme/fonts/PPMori-RegularItalic.woff2", weight: "400", style: "italic" },
    { path: "../public/theme/fonts/PPMori-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/theme/fonts/PPMori-MediumItalic.woff2", weight: "500", style: "italic" },
    { path: "../public/theme/fonts/PPMori-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../public/theme/fonts/PPMori-SemiBoldItalic.woff2", weight: "600", style: "italic" },
    { path: "../public/theme/fonts/PPMori-Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/theme/fonts/PPMori-BoldItalic.woff2", weight: "700", style: "italic" },
  ],
  display: "swap",
  variable: "--font-mori",
  fallback: ["sans-serif"],
  /**
   * next/font preloads every declared face by default, and it does so from the
   * @font-face block alone — not from whether any CSS rule resolves the family.
   * With the Vivacity restyle active nothing uses --font-mori, so all 14 faces
   * (~570KB) were being fetched on every page for type that never renders.
   *
   * `preload: false` keeps the family defined and one revert away: the faces
   * now download only if a rule actually asks for them.
   */
  preload: false,
});
