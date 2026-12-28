export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  longDescription: string;
  accent: string;
  gradientFrom: string;
  gradientTo: string;
  iconName:
    | "code"
    | "smartphone"
    | "layers"
    | "palette"
    | "sparkles"
    | "trending-up";
  deliverables: string[];
  idealFor: string[];
  processHighlights: { step: string; title: string; detail: string }[];
  faqs: { q: string; a: string }[];
  whatsappPrompt: string;
}

export const services: ServiceItem[] = [
  {
    slug: "web-development",
    index: "01",
    title: "Web Development",
    shortTitle: "Web",
    tagline: "Fast, responsive, conversion-focused web platforms built to scale.",
    summary:
      "Modern websites, e-commerce storefronts, and custom web applications engineered for speed, clarity, and mobile-first reliability.",
    longDescription:
      "From launch-ready business websites to multi-category online marketplaces like Picobazar, we craft responsive web platforms that load fast, guide visitors intuitively, and give your team a clean foundation to grow on.",
    accent: "#16D9E8",
    gradientFrom: "#16D9E8",
    gradientTo: "#2563EB",
    iconName: "code",
    deliverables: [
      "Custom responsive marketing & corporate websites",
      "E-commerce storefronts & catalog architecture",
      "Frontend engineering with semantic HTML, CSS, JavaScript & modern React frameworks",
      "Performance tuning, mobile-first layout & accessibility checks",
      "SEO-ready metadata, sitemaps & clean URL structure",
    ],
    idealFor: [
      "Businesses launching or redesigning their primary web presence",
      "Retail & heritage brands moving into direct online sales",
      "Startups needing a reliable, fast web product foundation",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Content & Architecture",
        detail: "Map user journeys, page hierarchy, and core conversion actions before design begins.",
      },
      {
        step: "02",
        title: "Visual & Interactive Craft",
        detail: "Design clean responsive layouts tailored to your brand identity on desktop and mobile.",
      },
      {
        step: "03",
        title: "Engineering & Launch",
        detail: "Build maintainable code, test across real viewports, optimize speed, and ship cleanly.",
      },
    ],
    faqs: [
      {
        q: "Can you build online stores with cash on delivery?",
        a: "Yes. Our work on Picobazar focuses directly on practical e-commerce flows including cash-on-delivery checkout, category navigation, live cart drawers, and order tracking.",
      },
      {
        q: "Will my website work well on mobile phones?",
        a: "Every layout we deliver is engineered mobile-first and tested across laptop, tablet, and smartphone viewports.",
      },
    ],
    whatsappPrompt: "Hello Picova Tech! I am interested in Web Development.",
  },
  {
    slug: "mobile-app-development",
    index: "02",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    tagline: "Android and iOS experiences designed for clarity and everyday use.",
    summary:
      "User-friendly mobile applications focused on smooth navigation, dependable performance, and clean interface craft.",
    longDescription:
      "We help businesses extend their products directly into customers' hands with thoughtfully planned Android and iOS experiences that stay intuitive on smaller screens and feel effortless to navigate.",
    accent: "#2563EB",
    gradientFrom: "#3B82F6",
    gradientTo: "#8B5CF6",
    iconName: "smartphone",
    deliverables: [
      "Product scoping & mobile user-flow wireframes",
      "Android and iOS application interfaces",
      "API integration for accounts, catalogs & notifications",
      "Responsive touch-friendly interaction design",
      "Pre-launch testing & refinement across screen sizes",
    ],
    idealFor: [
      "E-commerce stores ready for a dedicated shopping app",
      "Service businesses digitizing booking or customer tracking",
      "Founders validating a mobile-first product idea",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Flow Mapping",
        detail: "Strip away friction so users complete core actions in the fewest possible taps.",
      },
      {
        step: "02",
        title: "Prototype & Review",
        detail: "Validate screen layouts and interaction states interactively before full build.",
      },
      {
        step: "03",
        title: "Build & Verify",
        detail: "Engineer reliable screens, wire live data, and verify responsiveness on real device sizes.",
      },
    ],
    faqs: [
      {
        q: "Do you support both Android and iOS?",
        a: "Yes — we scope projects for Android, iOS, or cross-platform delivery based on your audience and budget.",
      },
    ],
    whatsappPrompt: "Hello Picova Tech! I am interested in Mobile App Development.",
  },
  {
    slug: "custom-software-development",
    index: "03",
    title: "Custom Software Development",
    shortTitle: "Software",
    tagline: "Tailored business systems, dashboards, and digitized workflows.",
    summary:
      "Practical software designed around how your business actually operates — replacing messy manual steps with structured systems.",
    longDescription:
      "Off-the-shelf tools rarely match every real workflow. We design and build custom software systems, internal dashboards, and management interfaces tailored to reduce manual overhead and improve operational clarity.",
    accent: "#8B5CF6",
    gradientFrom: "#8B5CF6",
    gradientTo: "#16D9E8",
    iconName: "layers",
    deliverables: [
      "Internal management dashboards & admin panels",
      "Workflow digitization & order/operations tracking",
      "Custom web-based business tools",
      "Database-backed data entry, search & reporting views",
      "Ongoing maintenance & feature iteration",
    ],
    idealFor: [
      "Growing teams outgrowing spreadsheets and manual logs",
      "Merchants needing structured order & inventory visibility",
      "Organizations seeking bespoke internal portals",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Workflow Discovery",
        detail: "Shadow your real daily steps to uncover bottlenecks before writing a line of code.",
      },
      {
        step: "02",
        title: "System Blueprint",
        detail: "Define clean modules, roles, and practical milestones you can review clearly.",
      },
      {
        step: "03",
        title: "Iterative Delivery",
        detail: "Build in clear stages, gather team feedback, and refine before full rollout.",
      },
    ],
    faqs: [
      {
        q: "Can software be built in phases to manage budget?",
        a: "Yes. We recommend starting with the highest-impact core workflow first and expanding cleanly once your team adopts it.",
      },
    ],
    whatsappPrompt: "Hello Picova Tech! I am interested in Custom Software Development.",
  },
  {
    slug: "ui-ux-design",
    index: "04",
    title: "UI/UX Design",
    shortTitle: "UI/UX",
    tagline: "Clear, refined, intuitive interfaces people enjoy using.",
    summary:
      "Thoughtful user flows, visual systems, and interactive interfaces that make complex digital products immediately understandable.",
    longDescription:
      "Great design is never decoration — it removes confusion, builds trust on the first impression, and makes every interaction feel intentional. We pair clean visual direction with structured usability.",
    accent: "#A855F7",
    gradientFrom: "#A855F7",
    gradientTo: "#FF4D6D",
    iconName: "palette",
    deliverables: [
      "Information architecture & user-flow mapping",
      "Wireframes & interactive interface prototypes",
      "Visual design systems (color, typography, components)",
      "Responsive web & mobile screen design",
      "Usability reviews & redesign of existing interfaces",
    ],
    idealFor: [
      "Teams building a new web or mobile product from scratch",
      "Existing platforms seeking a cleaner, higher-trust visual identity",
      "Founders preparing clear product prototypes for feedback",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Clarity Audit",
        detail: "Identify where users hesitate, drop off, or feel overwhelmed.",
      },
      {
        step: "02",
        title: "Design Language",
        detail: "Craft cohesive typography, color, spacing, and reusable component rules.",
      },
      {
        step: "03",
        title: "Developer-Ready Handoff",
        detail: "Deliver structured states across desktop, tablet, and mobile breakpoints.",
      },
    ],
    faqs: [
      {
        q: "Can you redesign an existing website without rebuilding everything?",
        a: "Yes. We can start with a UX/UI refresh and apply the new interface cleanly to your highest-priority pages first.",
      },
    ],
    whatsappPrompt: "Hello Picova Tech! I am interested in UI/UX Design.",
  },
  {
    slug: "ai-automation",
    index: "05",
    title: "AI & Automation",
    shortTitle: "AI & Automation",
    tagline: "Smart automation and AI-assisted workflows that reduce repetitive work.",
    summary:
      "Practical AI-assisted processes and workflow automations designed to save time and unlock smarter operations.",
    longDescription:
      "We focus on useful automation rather than hype — identifying repetitive inquiries, manual data routing, and time-consuming content or support steps that can be streamlined reliably.",
    accent: "#FF8738",
    gradientFrom: "#FF8738",
    gradientTo: "#FF4D6D",
    iconName: "sparkles",
    deliverables: [
      "Workflow audits to spot automation opportunities",
      "AI-assisted customer inquiry & response workflows",
      "Automated lead capture, routing & notification flows",
      "Content and operational process assistance",
      "Human-in-the-loop safeguards & testing",
    ],
    idealFor: [
      "Small teams spending too much time on repetitive manual tasks",
      "Online stores handling recurring customer questions",
      "Businesses exploring practical AI adoption step by step",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Identify High-Value Steps",
        detail: "Focus only on repetitive processes where automation saves measurable effort.",
      },
      {
        step: "02",
        title: "Design Safe Flows",
        detail: "Keep clear fallbacks and human review where accuracy matters most.",
      },
      {
        step: "03",
        title: "Deploy & Refine",
        detail: "Monitor real output quality and tune workflows as your business evolves.",
      },
    ],
    faqs: [
      {
        q: "Do we need a large technical team to use AI automation?",
        a: "No. We aim to deliver simple, manageable automations your team can operate confidently every day.",
      },
    ],
    whatsappPrompt: "Hello Picova Tech! I am interested in AI & Automation.",
  },
  {
    slug: "digital-marketing",
    index: "06",
    title: "Digital Marketing",
    shortTitle: "Marketing",
    tagline: "Google Ads, short-form video editing, social media, and growth campaigns that connect.",
    summary:
      "Google Ads management, short-form video editing (Reels, TikToks & promo videos), social media management, and practical digital content built to drive genuine reach and engagement.",
    longDescription:
      "A great website or store needs steady visibility. We support brands with Google Ads management (campaign setup, keywords, weekly checks, and clear monthly reporting), short-form video editing for Reels and TikToks, structured social media management, and consistent messaging across digital channels — just like our social presence work for Natural Cure BD.",
    accent: "#00C9A7",
    gradientFrom: "#00C9A7",
    gradientTo: "#16D9E8",
    iconName: "trending-up",
    deliverables: [
      "Google Ads management (campaign setup, keywords, weekly checks & clear monthly report)",
      "Video editing for Reels, TikToks and short promo videos",
      "Social media page setup, brand presence styling & scheduling",
      "Content planning, captions & creative direction",
      "Customer engagement & messaging alignment",
      "Launch support aligned with website & store rollouts",
    ],
    idealFor: [
      "New brands establishing a credible social presence",
      "E-commerce stores building steady audience awareness",
      "Businesses aligning their website and social media storytelling",
    ],
    processHighlights: [
      {
        step: "01",
        title: "Positioning & Voice",
        detail: "Align what your brand says and how it looks across social and web.",
      },
      {
        step: "02",
        title: "Content Cadence",
        detail: "Plan clear, consistent content that educates, engages, and builds trust.",
      },
      {
        step: "03",
        title: "Feedback & Iteration",
        detail: "Adapt topics and creative formats around real audience response.",
      },
    ],
    faqs: [
      {
        q: "Can you manage both our website and our social media launch?",
        a: "Yes — coordinating both under one roof ensures your social audience lands on a cohesive, trustworthy web experience.",
      },
    ],
    whatsappPrompt: "Hello Picova Tech! I am interested in Digital Marketing.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}
