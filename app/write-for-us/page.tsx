import type { Metadata } from "next";
import Link from "next/link";

import FaqSection from "@/components/blocks/FaqSection";
import PageHero from "@/components/blocks/PageHero";
import WriteForUsForm from "@/components/layout/WriteForUsForm";
import { BRAND } from "@/lib/content";
import type { FaqItem } from "@/lib/models";
import { pageMetadataFromDb } from "@/lib/page-seo";

/**
 * Guest-post pitches. Editable from the dashboard (Page SEO -> /write-for-us),
 * falling back to the copy in lib/routes.ts when no override is set. The FAQs
 * below are editable there too (Page SEO -> /write-for-us -> FAQs).
 */
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadataFromDb("/write-for-us");
}

const PITCH_SUBJECT = "Guest Post Pitch — [Your Topic]";
const PITCH_MAILTO = `mailto:${BRAND.email}?subject=${encodeURIComponent(PITCH_SUBJECT)}`;

const TOPICS = [
  {
    title: "Write for us technology",
    text: "Cloud migration, cybersecurity, software development, DevOps, and IT strategy.",
  },
  {
    title: "Write for us Agentic AI",
    text: "AI agents, workflow automation, LLMs, and applied AI in business.",
  },
  {
    title: "Write for us marketing",
    text: "SEO, paid media, content strategy, and demand generation.",
  },
  {
    title: "Write for us business",
    text: "Operations, scaling, process improvement, and leadership.",
  },
  {
    title: "Write for us website",
    text: "Web design, UX, performance, and conversion optimization.",
  },
  {
    title: "Write for us paid",
    text: "Sponsored and compensated placements for brands with a relevant story.",
  },
];

const WHY_PUBLISH = [
  {
    title: "A genuine readership",
    text: "Decision-makers in manufacturing, healthcare, fintech, SaaS, and professional services.",
  },
  {
    title: "Lasting visibility",
    text: "A professionally edited, SEO-optimized platform that keeps your work visible long after it goes live.",
  },
  {
    title: "A dofollow backlink from a trusted domain",
    text: "Ideal if you’re hunting for free guest posting sites for backlinks or guest posting websites for backlinks.",
  },
  {
    title: "Transparent editorial standards",
    text: "No hidden fees for standard contributions.",
  },
];

const GUIDELINES = [
  {
    title: "Original content only",
    text: "We do not accept content published elsewhere, including AI-spun or duplicated material.",
  },
  {
    title: "Length",
    text: "1,000–2,000 words, well-structured with clear headings.",
  },
  {
    title: "Tone",
    text: "Professional, practical, and jargon-light. Back claims with examples or data.",
  },
  {
    title: "Formatting",
    text: "Submit in Google Docs or Word with a short author bio and headshot.",
  },
  {
    title: "Links",
    text: "A maximum of two relevant links, including one to an authoritative source. Spammy or irrelevant links will be removed.",
  },
  {
    title: "Exclusivity",
    text: "Once published, the article stays live on OrbitWorks and should not be republished elsewhere.",
  },
];

const PITCH_INCLUDES = [
  { title: "Working title", text: "A working title and a 2–3 sentence summary." },
  { title: "Target", text: "The keyword or category your article targets." },
  { title: "Sample", text: "A short writing sample or a link to previous work." },
  { title: "About you", text: "Your name, role, and website." },
];

const FAQS: FaqItem[] = [
  {
    question: "Is guest posting really free?",
    answer:
      "Yes. Standard editorial contributions are free to publish. We only charge for sponsored placements that require guaranteed positioning or promotional support.",
  },
  {
    question: "Do you offer dofollow links?",
    answer:
      "Approved articles include relevant dofollow links, making OrbitWorks a strong option among free guest posting sites for SEO.",
  },
  {
    question: "Can I write about my own product?",
    answer:
      "You can reference your product where genuinely relevant, but articles must deliver real value to readers first. Overtly promotional pieces belong in our paid section.",
  },
  {
    question: "How do I know if my topic fits?",
    answer:
      "If it helps a business leader or technical team solve a problem in AI, cloud, software, marketing, or operations, it fits. When in doubt, send a quick pitch and we’ll guide you.",
  },
];

/** Shared row markup for the titled lists on this page. */
function List({ items, check = false }: { items: { title: string; text: string }[]; check?: boolean }) {
  return (
    <ul className={`orbit-list${check ? " orbit-list--check" : ""}`}>
      {items.map((item) => (
        <li key={item.title}>
          <strong>{item.title}</strong>
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function WriteForUs() {
  return (
    <main>
      <PageHero
        chip="Guest posting · content partnership"
        icon="blog"
        title="Write for Us: OrbitWorks Guest Posting & Content Partnership"
        lead={
          <>
            <Link href="/">OrbitWorks</Link> is an AI automation and IT services company helping
            businesses across 10+ countries scale through intelligent automation, cloud infrastructure,
            custom software, and data-driven marketing. <Link href="/blogs">Our blog</Link> is where
            founders, marketers, engineers, and technology leaders come to learn what actually works.
          </>
        }
        ctas={[
          { label: "Send a pitch", href: "#write-for-us-form" },
          { label: "Read the guidelines", href: "#guidelines", ghost: true },
        ]}
        proof={["Free for standard contributions", "Dofollow link on approved posts", "Reply in 2–3 business days"]}
        image="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1800&q=70"
      />

      {/* Intro */}
      <div
        className="wp-block-kenza-column-constraint column-constraint cols-12 orbit-sec"
        data-transition="slideup"
      >
        <div className="orbit-sec__head">
          <span className="orbit-eyebrow">Now accepting contributions</span>
          <h2 className="orbit-section-head">A genuine publishing opportunity, not a link farm</h2>
        </div>
        <div className="orbit-sec__body">
          <p className="large large-intro wp-block-paragraph">
            We&rsquo;re now accepting contributions from writers, consultants, and industry experts who
            want to share practical, experience-backed insights with our audience. If you have something
            genuinely useful to say about technology, business growth, or the future of AI, we&rsquo;d
            love to hear from you.
          </p>
          <p className="small tabletbodyxs wp-block-paragraph">
            Whether you&rsquo;re searching for free guest posting sites to build your portfolio or looking
            for the best free guest posting sites to earn a quality backlink, OrbitWorks offers a genuine
            publishing opportunity, not a link farm.
          </p>
        </div>
      </div>

      {/* What we're looking for */}
      <div
        className="wp-block-kenza-column-constraint column-constraint cols-12 orbit-sec"
        data-transition="slideup"
      >
        <div className="orbit-sec__head">
          <span className="orbit-eyebrow">Topics</span>
          <h2 className="orbit-section-head">What We&rsquo;re Looking For</h2>
        </div>
        <div className="orbit-sec__body">
          <p className="large large-intro wp-block-paragraph">
            We publish in-depth, original articles that solve real problems for business owners and
            technical teams. Our readers range from startup founders to enterprise IT leaders, so your
            content should be practical, specific, and free of fluff.
          </p>
          <p className="small tabletbodyxs wp-block-paragraph">We welcome submissions on:</p>
          <List items={TOPICS} />
          <p className="small tabletbodyxs wp-block-paragraph">
            If your expertise sits at the intersection of technology and growth, you&rsquo;re exactly who
            we want to hear from.
          </p>
        </div>
      </div>

      {/* Why publish */}
      <div
        className="wp-block-kenza-column-constraint column-constraint cols-12 orbit-sec"
        data-transition="slideup"
      >
        <div className="orbit-sec__head">
          <span className="orbit-eyebrow">Why OrbitWorks</span>
          <h2 className="orbit-section-head">Why Publish With OrbitWorks</h2>
        </div>
        <div className="orbit-sec__body">
          <p className="large large-intro wp-block-paragraph">
            There&rsquo;s no shortage of guest posting sites list roundups online, but few offer a real,
            engaged audience. Here&rsquo;s what makes OrbitWorks different:
          </p>
          <List items={WHY_PUBLISH} check />
          <p className="small tabletbodyxs wp-block-paragraph">
            For writers actively building authority, OrbitWorks ranks among the free guest posting sites
            with high DA worth your time, and among the free guest posting sites for SEO that actually
            move the needle.
          </p>
        </div>
      </div>

      {/* Guidelines */}
      <div
        className="wp-block-kenza-column-constraint column-constraint cols-12 orbit-sec"
        data-transition="slideup"
        id="guidelines"
      >
        <div className="orbit-sec__head">
          <span className="orbit-eyebrow">Before you write</span>
          <h2 className="orbit-section-head">Our Submission Guidelines</h2>
        </div>
        <div className="orbit-sec__body">
          <p className="large large-intro wp-block-paragraph">
            To keep quality high, please follow these requirements:
          </p>
          <List items={GUIDELINES} check />
          <p className="small tabletbodyxs wp-block-paragraph">
            We review every pitch personally. If your topic fits, we&rsquo;ll respond with feedback and a
            publishing timeline.
          </p>
        </div>
      </div>

      {/* Free, paid & exchange */}
      <div
        className="wp-block-kenza-column-constraint column-constraint cols-12 orbit-sec"
        data-transition="slideup"
      >
        <div className="orbit-sec__head">
          <span className="orbit-eyebrow">Placement options</span>
          <h2 className="orbit-section-head">Free, Paid &amp; Exchange</h2>
        </div>
        <div className="orbit-sec__body">
          <p className="large large-intro wp-block-paragraph">
            Need guaranteed placement, a specific anchor text, or a faster turnaround? We offer write for
            us paid options for brands and agencies seeking free guest posting sites write for us
            alternatives with premium visibility. Sponsored content is clearly labeled and held to the
            same editorial standards.
          </p>
          <p className="small tabletbodyxs wp-block-paragraph">
            Reach out with your topic, target keywords, and timeline, and we&rsquo;ll send you our rate
            card.
          </p>
        </div>
      </div>

      {/* How to submit */}
      <div
        className="wp-block-kenza-column-constraint column-constraint cols-12 orbit-sec"
        data-transition="slideup"
      >
        <div className="orbit-sec__head">
          <span className="orbit-eyebrow">Pitch us</span>
          <h2 className="orbit-section-head">How to Submit</h2>
        </div>
        <div className="orbit-sec__body">
          <p className="large large-intro wp-block-paragraph">
            Send your pitch to <a href={PITCH_MAILTO}>{BRAND.email}</a> with the subject line
            &ldquo;{PITCH_SUBJECT}&rdquo;, or use the form below. Include:
          </p>
          <List items={PITCH_INCLUDES} />
          <p className="small tabletbodyxs wp-block-paragraph">
            We aim to respond to all serious pitches within 2–3 business days.
          </p>
        </div>
      </div>

      {/* Form */}
      <div
        className="wp-block-kenza-column-constraint column-constraint cols-12"
        data-transition="slideup"
      >
        <span id="write-for-us-form" />
        <h2 className="wp-block-heading deco-l mobile">Pitch your post</h2>
        <WriteForUsForm />
      </div>

      <FaqSection
        path="/write-for-us"
        fallback={FAQS}
        heading="Frequently Asked Questions"
        lead="What writers ask before sending a pitch."
      />
    </main>
  );
}
