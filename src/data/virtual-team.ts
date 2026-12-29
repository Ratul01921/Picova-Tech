export interface VirtualTeamService {
  id: string;
  title: string;
  description: string;
  accent: string;
  iconName: "store" | "code" | "palette" | "megaphone" | "sparkles" | "inbox";
}

export type VirtualTeamPackageId = "Trial" | "Starter" | "Growth" | "Full Team";

export interface VirtualTeamPlan {
  id: Exclude<VirtualTeamPackageId, "Trial">;
  name: string;
  price: number;
  priceLabel: string;
  tagline: string;
  ctaLabel: string;
  badge?: string;
  recommended?: boolean;
  accent: string;
  teamHours: string;
  hoursLabel: string;
  features: string[];
  storeUpdates: string;
  productUploads: string;
  reels: string;
  socialPosts: string;
  inboxAdmin: string;
  googleAds: string;
  reporting: string;
  contact: string;
}

export interface VirtualTeamComparisonRow {
  label: string;
  starter: string;
  growth: string;
  fullTeam: string;
}

export interface VirtualTeamStep {
  number: string;
  title: string;
  description: string;
  accent: string;
}

export interface VirtualTeamFaqItem {
  question: string;
  answer: string;
}

export const virtualTeamBookingUrl =
  process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || "";

export const virtualTeamConsultationHref =
  virtualTeamBookingUrl || "/contact?service=Virtual+Team&intent=consultation";

export const virtualTeamIsExternalBooking = Boolean(virtualTeamBookingUrl);

export const virtualTeamCapabilitiesList: string[] = [
  "Shopify Store Development & Customization",
  "WordPress & WooCommerce Development",
  "Website Design & Development",
  "Custom Full-Stack Web Development",
  "MERN Stack & Next.js Development",
  "Website Maintenance & Technical Support",
  "UI/UX Design & Creative Branding",
  "Graphic Design & Social Media Content",
  "Digital Marketing & SEO",
  "eCommerce Management",
  "AI Solutions & Workflow Automation",
  "Software & Mobile App Development",
  "Business & Virtual Assistance",
];

export const virtualTeamPlans: VirtualTeamPlan[] = [
  {
    id: "Starter",
    name: "Starter",
    price: 199,
    priceLabel: "$199",
    tagline: "Essential digital support for startups and small businesses.",
    ctaLabel: "Get Started",
    accent: "#16D9E8",
    teamHours: "40",
    hoursLabel: "40 hours/month",
    features: [
      "Flexible website and eCommerce support",
      "Shopify and WordPress customization",
      "Website maintenance and minor bug fixes",
      "Basic graphic design and content support",
      "Basic SEO and digital marketing assistance",
      "Product and content management",
      "Monthly progress summary",
      "Standard communication and support",
    ],
    storeUpdates: "Yes",
    productUploads: "20",
    reels: "4",
    socialPosts: "8",
    inboxAdmin: "No",
    googleAds: "+$199/month",
    reporting: "Monthly",
    contact: "One contact person",
  },
  {
    id: "Growth",
    name: "Growth",
    price: 349,
    priceLabel: "$349",
    tagline:
      "Flexible development, design, and marketing support for growing businesses.",
    ctaLabel: "Choose Growth",
    badge: "Most Popular",
    recommended: true,
    accent: "#2563EB",
    teamHours: "80",
    hoursLabel: "80 hours/month",
    features: [
      "Everything in Starter",
      "Website and landing page development within allocated hours",
      "Advanced Shopify and WordPress customization",
      "Custom web development tasks",
      "UI/UX and branding support",
      "eCommerce store management",
      "SEO and digital marketing support",
      "Basic AI and workflow automation",
      "Weekly progress updates",
      "Priority communication",
    ],
    storeUpdates: "Yes",
    productUploads: "50",
    reels: "8",
    socialPosts: "12",
    inboxAdmin: "Yes",
    googleAds: "+$199/month",
    reporting: "Weekly",
    contact: "One contact person",
  },
  {
    id: "Full Team",
    name: "Full Team",
    price: 599,
    priceLabel: "$599",
    tagline:
      "A multidisciplinary digital team for businesses that need ongoing technical and creative support.",
    ctaLabel: "Build Your Team",
    accent: "#8B5CF6",
    teamHours: "160",
    hoursLabel: "160 hours/month",
    features: [
      "Everything in Growth",
      "Full-stack website development support",
      "Shopify and WooCommerce development",
      "Custom software and mobile app development support",
      "Advanced UI/UX and creative branding",
      "AI integration and workflow automation",
      "Digital marketing and SEO support",
      "Google Ads campaign management support",
      "Flexible access to development, design, and marketing expertise",
      "Priority task management",
      "Regular progress reporting",
    ],
    storeUpdates: "Yes, plus new sections and pages",
    productUploads: "100",
    reels: "12",
    socialPosts: "20",
    inboxAdmin: "Yes",
    googleAds: "Included",
    reporting: "Weekly, plus monthly call",
    contact: "Dedicated manager",
  },
];

export const virtualTeamTrial = {
  title: "Try Your Virtual Team for Just $49",
  description:
    "Test our workflow, communication, and multidisciplinary capabilities with zero long-term commitment.",
  price: 49,
  priceLabel: "$49",
  duration: "2-week trial",
  hours: "10 hours",
  ctaLabel: "Start Your $49 Trial",
  features: [
    "2-week trial with 10 hours of support",
    "Website development and customization tasks",
    "Shopify or WordPress assistance",
    "Design and digital marketing support",
    "Technical support and business assistance",
    "Experience our communication and workflow",
    "No long-term commitment",
  ],
} as const;

export const virtualTeamPackageOptions: {
  id: VirtualTeamPackageId;
  label: string;
  priceNote: string;
}[] = [
  {
    id: "Trial",
    label: "Trial",
    priceNote: `${virtualTeamTrial.priceLabel} · 2 weeks · ${virtualTeamTrial.hours}`,
  },
  ...virtualTeamPlans.map((plan) => ({
    id: plan.id,
    label: plan.name,
    priceNote: `${plan.priceLabel}/month · ${plan.teamHours} hrs`,
  })),
];

export const virtualTeamHero = {
  eyebrow: "Virtual Team · Multidisciplinary Digital Support",
  headline: "Your Virtual Team for Digital Growth",
  description:
    "Get flexible access to developers, designers, marketing specialists, and automation experts — spanning Shopify, WordPress, custom web development, UI/UX, AI automation, and digital growth. From $199/month.",
  primaryCtaLabel: "Book a free 15-minute call",
  secondaryCtaLabel: "Start Your $49 Trial",
} as const;

export const virtualTeamServices: VirtualTeamService[] = [
  {
    id: "ecommerce-cms",
    title: "Shopify, WordPress & eCommerce",
    description:
      "Shopify store customization, WordPress & WooCommerce development, product uploads, maintenance, and day-to-day eCommerce management.",
    accent: "#16D9E8",
    iconName: "store",
  },
  {
    id: "web-software",
    title: "Custom Web, Software & Apps",
    description:
      "Full-stack web development (MERN & Next.js), landing pages, technical support, and software or mobile app support within your monthly hours.",
    accent: "#2563EB",
    iconName: "code",
  },
  {
    id: "design-content",
    title: "UI/UX, Branding & Video",
    description:
      "UI/UX design, creative branding, graphic design, social media content, Reels, TikToks, and short promo video editing.",
    accent: "#A855F7",
    iconName: "palette",
  },
  {
    id: "marketing-seo",
    title: "Digital Marketing, SEO & Ads",
    description:
      "SEO support, content planning, social media scheduling, and Google Ads campaign setup, weekly checks, and clear reporting.",
    accent: "#00C9A7",
    iconName: "megaphone",
  },
  {
    id: "ai-automation",
    title: "AI & Workflow Automation",
    description:
      "Practical AI integrations, smart workflows, and operational automations tailored to save repetitive hours across your business.",
    accent: "#8B5CF6",
    iconName: "sparkles",
  },
  {
    id: "virtual-assistance",
    title: "Business & Virtual Assistance",
    description:
      "Inbox replies, data entry, catalog updates, research, and ongoing administrative coordination with one clear point of contact.",
    accent: "#FF8738",
    iconName: "inbox",
  },
];

export const virtualTeamComparisonRows: VirtualTeamComparisonRow[] = [
  {
    label: "Price per month",
    starter: "$199",
    growth: "$349",
    fullTeam: "$599",
  },
  {
    label: "Team hours / month",
    starter: "40",
    growth: "80",
    fullTeam: "160",
  },
  {
    label: "Store updates and small fixes (Shopify or WooCommerce)",
    starter: "Yes",
    growth: "Yes",
    fullTeam: "Yes, plus new sections and pages",
  },
  {
    label: "Custom web, MERN / Next.js & software support",
    starter: "Maintenance & minor fixes",
    growth: "Custom web tasks",
    fullTeam: "Full-stack, software & mobile app support",
  },
  {
    label: "UI/UX design & creative branding",
    starter: "Basic design support",
    growth: "Yes",
    fullTeam: "Advanced",
  },
  {
    label: "AI solutions & workflow automation",
    starter: "No",
    growth: "Basic automation",
    fullTeam: "AI integration & automation",
  },
  { label: "Product uploads", starter: "20", growth: "50", fullTeam: "100" },
  { label: "Reels (up to 60 seconds)", starter: "4", growth: "8", fullTeam: "12" },
  { label: "Social media posts", starter: "8", growth: "12", fullTeam: "20" },
  { label: "Inbox and admin help", starter: "No", growth: "Yes", fullTeam: "Yes" },
  {
    label: "Google Ads management",
    starter: "+$199/month",
    growth: "+$199/month",
    fullTeam: "Included",
  },
  {
    label: "Reporting",
    starter: "Monthly",
    growth: "Weekly",
    fullTeam: "Weekly, plus monthly call",
  },
  {
    label: "Contact",
    starter: "One contact person",
    growth: "One contact person",
    fullTeam: "Dedicated manager",
  },
];

export const virtualTeamPricingNotes = {
  allocationNote:
    "All prices are in USD. Allocate your monthly working hours flexibly across eligible services based on your priorities.",
  scopeNote:
    "Larger websites, custom software, mobile applications, and complex integrations may require additional hours or a separate project quotation.",
  exclusionNote:
    "Advertising budgets, hosting, domains, premium themes, paid plugins, subscriptions, and third-party fees are not included.",
  extraHourLabel: "$12",
  googleAdsAddOnLabel: "+$199/month",
} as const;

export const virtualTeamPortfolioSlugs = [
  "zhexudai-shopify-store",
  "fluff-hardware",
  "schalfabrik",
] as const;

export const virtualTeamSteps: VirtualTeamStep[] = [
  {
    number: "01",
    title: "Talk",
    description: "tell us what is taking up your time.",
    accent: "#16D9E8",
  },
  {
    number: "02",
    title: "Try",
    description: "start with a 2-week trial (10 hours) for $49.",
    accent: "#60A5FA",
  },
  {
    number: "03",
    title: "Continue",
    description: "move to a monthly plan if you are happy.",
    accent: "#C4B5FD",
  },
];

export const virtualTeamWhoWeAre =
  "Picova Tech is a team based in Dhaka, Bangladesh. You get one contact person, regular updates and work agreed in writing. You keep ownership of all your accounts, and we never ask for your passwords.";

export const virtualTeamFaqs: VirtualTeamFaqItem[] = [
  {
    question: "What services can I use my monthly hours for?",
    answer:
      "You can allocate your monthly working hours across eligible services in your plan — including Shopify, WordPress, WooCommerce, custom web development, UI/UX design, content, SEO, digital marketing, AI automation, and virtual assistance.",
  },
  {
    question: "Which eCommerce and web platforms do you support?",
    answer:
      "Shopify, WordPress, WooCommerce, and modern custom web stacks including React, Next.js, and MERN.",
  },
  {
    question: "Are large websites or full mobile apps included in a monthly plan?",
    answer:
      "Monthly plans cover ongoing tasks and development support within your allocated hours. Larger websites, complete custom software, mobile applications, and complex integrations may require additional hours or a separate project quotation.",
  },
  {
    question: "Do unused hours roll over?",
    answer: "No, hours reset each month.",
  },
  {
    question: "What if I need more hours?",
    answer: "Extra hours are $12 each, agreed with you first.",
  },
  {
    question: "How many revisions do I get?",
    answer: "Two rounds per video or post.",
  },
  {
    question: "Can I cancel?",
    answer: "Yes, with 14 days' notice before your next billing date.",
  },
  {
    question: "Do you need my passwords?",
    answer:
      "No. You invite us as staff or a manager, and you can remove access anytime.",
  },
  {
    question: "Are ad budgets and third-party tools included?",
    answer:
      "No. Advertising budgets, hosting, domains, premium themes, paid plugins, subscriptions, and third-party fees are paid directly by you.",
  },
];

export const virtualTeamSeo = {
  title: "Virtual Team for Digital Growth & Online Stores | Picova Tech",
  description:
    "Flexible virtual team for Shopify, WordPress, custom web development, UI/UX design, AI automation, and digital marketing. Monthly plans from $199 (40–160 hrs), or a 2-week trial (10 hrs) for $49.",
} as const;
