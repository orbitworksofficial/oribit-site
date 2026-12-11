/**
 * Per-route page chrome for OrbitWorks.
 *
 * The `body` classes are the Kenza theme's own template hooks and are NOT
 * cosmetic — theme.css scopes 179 rules to .service, 153 to .case, 88 to
 * .science and 17 to .contact-template. Each route reuses the template whose
 * layout it wants:
 *
 *   classic          general content page
 *   services         the services index treatment
 *   contact-template the contact treatment
 *
 * `nav` is the header color modifier: white over a dark hero, black over a
 * light page. It is a separate axis from the body class — the theme's own
 * /services page is nav-black in body yet renders `header` with no modifier,
 * which is why this is data rather than derived.
 */

export type RouteChrome = {
  body: string;
  nav: string;
  selected: string | null;
  title: string;
  description: string;
  /** Pages with a video hero get the in-hero .fake-nav clone. */
  hero?: boolean;
};

const THEME = "wp-theme-kenza-4-3-4 wp-embed-responsive wp-singular page";

export const ROUTES: Record<string, RouteChrome> = {
  "/": {
    body: `home ${THEME} classic homepage nav-white`,
    nav: "white",
    selected: null,
    title: "AI Automation & IT Services Company in USA | OrbitWorks",
    description:
      "OrbitWorks delivers AI automation, digital marketing, cloud solutions, and IT talent for US businesses ready to scale. Start with a free discovery call.",
    hero: true,
  },
  "/about": {
    body: `${THEME} classic nav-black`,
    nav: "black",
    selected: "About",
    title: "About OrbitWorks | AI and IT Services Company USA",
    description:
      "Meet the team behind OrbitWorks. We deliver AI automation, digital marketing, and IT infrastructure for US businesses under one unified strategy.",
  },
  "/services": {
    body: `${THEME} services page-parent nav-black`,
    nav: "black",
    selected: "Services",
    title: "IT and AI Services for US Businesses | OrbitWorks",
    description:
      "Explore 13 specialist services across AI automation, digital marketing, cloud infrastructure, and tech talent. One partner for everything your business needs.",
  },
  "/products": {
    body: `${THEME} classic nav-black`,
    nav: "black",
    selected: "Products",
    title: "Vivalex and Vivalid: IT Products in Build | OrbitWorks",
    description: "Vivalex and Vivalid: products in development at OrbitWorks.",
  },
  /**
   * The AEO/GEO campaign page renders its own chrome on a dark canvas (see the
   * isBareLanding branch in app/layout.tsx), so the body class here only has to
   * keep chromeFor() off FALLBACK — which would otherwise tag a live marketing
   * page with the error404 template.
   */
  "/products/aeo-geo": {
    body: `${THEME} classic nav-black`,
    nav: "black",
    selected: "Products",
    title: "AEO + GEO: Be the Answer in AI Search | OrbitWorks",
    description:
      "60% of searches now end without a click. OrbitWorks puts your business inside the answers ChatGPT, Perplexity and Google AI give — cited by name, in 60 days.",
  },
  "/industries": {
    body: `${THEME} classic nav-black`,
    nav: "black",
    selected: "Industries",
    title: "Industries We Serve | OrbitWorks",
    description:
      "OrbitWorks serves professional services, real estate, healthcare, e-commerce, SaaS, and more. Tailored AI and IT solutions built for your industry.",
  },
  "/case-studies": {
    body: `${THEME} classic page-parent nav-black`,
    nav: "black",
    selected: "Case Studies",
    title: "Client Case Studies | OrbitWorks",
    description: "Selected work, and what it changed.",
  },
  "/resources": {
    body: `${THEME} classic nav-black`,
    nav: "black",
    selected: "Resources",
    title: "Free IT, Cloud and Marketing Resources | OrbitWorks",
    description: "Guides, checklists and templates from our delivery teams.",
  },
  "/blogs": {
    body: `${THEME} classic page-parent nav-black`,
    nav: "black",
    selected: "Blog",
    title: "Insights on AI, Cloud and Growth | OrbitWorks Blog",
    description: "Notes on digital marketing, AI, cloud and software delivery.",
  },
  "/contact": {
    body: `${THEME} contact-template nav-black`,
    nav: "black",
    selected: "Contact",
    title: "Contact OrbitWorks | Book a Free IT Discovery Call",
    description: "Two offices, one inbox. Tell us what you are trying to move.",
  },
  // Not in the nav; linked from the footer.
  "/write-for-us": {
    body: `${THEME} contact-template nav-black`,
    nav: "black",
    selected: null,
    title: "Write for Us | Guest Posting on Tech, AI & Marketing | OrbitWorks",
    description:
      "Write for OrbitWorks. Free guest posting on technology, agentic AI, marketing, business and websites, with a dofollow link on approved articles. Pitch today.",
  },
  // Not in the nav, but linked from the footer and the cookie banner.
  "/legal": {
    body: `privacy-policy ${THEME} classic nav-black`,
    nav: "black",
    selected: null,
    title: "Legal | OrbitWorks",
    description: "Privacy, cookies and company details for OrbitWorks.",
  },
  "/privacy": {
    body: `privacy-policy ${THEME} classic nav-black`,
    nav: "black",
    selected: null,
    title: "Privacy Policy | OrbitWorks",
    description: "How OrbitWorks collects, uses, and protects your information.",
  },
  "/terms": {
    body: `privacy-policy ${THEME} classic nav-black`,
    nav: "black",
    selected: null,
    title: "Terms & Conditions | OrbitWorks",
    description: "The agreement between you and Orbit Works LLC when using our services.",
  },
  "/refund-policy": {
    body: `privacy-policy ${THEME} classic nav-black`,
    nav: "black",
    selected: null,
    title: "Cancellation & Refund Policy | OrbitWorks",
    description: "Clear terms for ending a service engagement with Orbit Works LLC.",
  },
};

const FALLBACK: RouteChrome = {
  body: `error404 ${THEME}`,
  nav: "black",
  selected: null,
  title: "Not found | OrbitWorks",
  description: "",
};

/**
 * Chrome for dynamic children (e.g. /blogs/<slug>). Without this they fall to
 * FALLBACK and render with the error404 body class — no nav color, wrong
 * template — which is invisible until you notice the header is missing.
 */
const SECTION_CHROME: [prefix: string, chrome: RouteChrome][] = [
  [
    "/blogs/",
    {
      body: `${THEME} classic page-child nav-black`,
      nav: "black",
      selected: "Blog",
      title: "OrbitWorks",
      description: "",
    },
  ],
];

export function chromeFor(pathname: string): RouteChrome {
  const key = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  if (ROUTES[key]) return ROUTES[key];

  for (const [prefix, chrome] of SECTION_CHROME) {
    if (key.startsWith(prefix)) return chrome;
  }
  return FALLBACK;
}
