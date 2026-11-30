import type { Metadata } from "next";
import localFont from "next/font/local";

import { metadataFromDb } from "@/lib/page-seo";
import { ogImageFor } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { LenisProvider } from "@/components/aeo/LenisProvider";
import "../../aeo.css";

/**
 * Route layout for the AEO/GEO landing page.
 *
 * The page itself is a Client Component (framer-motion, useState), which cannot
 * export metadata — so the SEO lives here, alongside the two fonts the design
 * needs and the smooth-scroll provider.
 *
 * Inter and JetBrains Mono are loaded through next/font and published as
 * scoped CSS variables rather than being set globally: the rest of the site
 * runs on Outfit, and this page must not change that.
 *
 * Both are self-hosted (Latin variable files, OFL-1.1, from @fontsource-variable)
 * rather than pulled through next/font/google, which downloads at build time and
 * broke the Hostinger deploy when the build server could not reach Google Fonts.
 */
const inter = localFont({
  src: [{ path: "../../../public/theme/fonts/Inter-Variable.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-aeo-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
const mono = localFont({
  src: [{ path: "../../../public/theme/fonts/JetBrainsMono-Variable.woff2", weight: "100 800", style: "normal" }],
  variable: "--font-aeo-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

export async function generateMetadata(): Promise<Metadata> {
  /**
   * metadataFromDb, not pageMetadataFromDb: the latter starts from
   * lib/routes.ts, which has no entry for this route and hands back the
   * FALLBACK "Not found" title. Passing our own base keeps the dashboard
   * override behaviour without inheriting the 404 defaults.
   */
  return metadataFromDb("/products/aeo-geo", {
    title: "AEO and GEO Services | Get Cited Inside AI Answers | OrbitWorks",
    description:
      "OrbitWorks helps businesses appear as direct answers and cited sources inside ChatGPT, Gemini, Perplexity and Google AI Overviews. Free audit, no long-term contracts.",
    alternates: { canonical: `${SITE_URL}/products/aeo-geo` },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/products/aeo-geo`,
      siteName: "OrbitWorks",
      title: "AEO and GEO Services | Get Cited Inside AI Answers",
      description:
        "Get your brand cited inside ChatGPT, Gemini and Perplexity. Free AEO + GEO audit from OrbitWorks.",
      /**
       * Set here rather than inherited: this route builds its metadata from
       * its own base object instead of pageMetadata, so the ROUTE_OG map in
       * lib/seo.ts never runs for it.
       */
      images: [ogImageFor("/products/aeo-geo").image],
    },
    twitter: {
      card: "summary_large_image",
      title: "AEO and GEO Services | Get Cited Inside AI Answers",
      description:
        "Get your brand cited inside ChatGPT, Gemini and Perplexity. Free AEO + GEO audit from OrbitWorks.",
      images: [ogImageFor("/products/aeo-geo").image.url],
    },
  });
}

export default function AeoGeoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.variable} ${mono.variable}`}>
      <LenisProvider>{children}</LenisProvider>
    </div>
  );
}
