export interface VirtualTeamService {
  id: string;
  title: string;
  description: string;
  accent: string;
  iconName: "store" | "video" | "share" | "megaphone" | "inbox";
}

export type VirtualTeamPackageId = "Trial" | "Starter" | "Growth" | "Full Team";

export interface VirtualTeamPlan {
  id: Exclude<VirtualTeamPackageId, "Trial">;
  name: string;
  price: number;
  priceLabel: string;
  recommended?: boolean;
  accent: string;
  teamHours: string;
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

export const virtualTeamPackageOptions: {
  id: VirtualTeamPackageId;
  label: string;
  priceNote: string;
}[] = [
  { id: "Trial", label: "Trial", priceNote: "$99 · 2 weeks" },
  { id: "Starter", label: "Starter", priceNote: "$399/month" },
  { id: "Growth", label: "Growth", priceNote: "$749/month" },
  { id: "Full Team", label: "Full Team", priceNote: "$1,399/month" },
];

export const virtualTeamHero = {
  eyebrow: "Virtual Team · Online Stores",
  headline: "Your Virtual Team for Online Stores",
  description:
    "Shopify and WooCommerce updates, product uploads, short videos and Google Ads, handled by one team. From $399/month.",
  primaryCtaLabel: "Book a free 15-minute call",
  secondaryCtaLabel: "Try 2 weeks for $99",
} as const;

export const virtualTeamServices: VirtualTeamService[] = [
  {
    id: "store-support",
    title: "Store support",
    description: "Shopify and WooCommerce updates, product uploads and small fixes",
    accent: "#16D9E8",
    iconName: "store",
  },
  {
    id: "video-editing",
    title: "Video editing",
    description: "Reels, TikToks and short promo videos",
    accent: "#8B5CF6",
    iconName: "video",
  },
  {
    id: "social-media",
    title: "Social media",
    description: "content planning, posts, captions and scheduling",
    accent: "#2563EB",
    iconName: "share",
  },
  {
    id: "google-ads",
    title: "Google Ads",
    description: "campaign setup, keywords, weekly checks and a clear monthly report",
    accent: "#00C9A7",
    iconName: "megaphone",
  },
  {
    id: "admin-help",
    title: "Admin help",
    description: "inbox replies, data entry and research",
    accent: "#FF8738",
    iconName: "inbox",
  },
];

export const virtualTeamPlans: VirtualTeamPlan[] = [
  {
    id: "Starter",
    name: "Starter",
    price: 399,
    priceLabel: "$399",
    accent: "#16D9E8",
    teamHours: "40",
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
    price: 749,
    priceLabel: "$749",
    recommended: true,
    accent: "#2563EB",
    teamHours: "80",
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
    price: 1399,
    priceLabel: "$1,399",
    accent: "#8B5CF6",
    teamHours: "160",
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

export const virtualTeamComparisonRows: VirtualTeamComparisonRow[] = [
  { label: "Price per month", starter: "$399", growth: "$749", fullTeam: "$1,399" },
  { label: "Team hours", starter: "40", growth: "80", fullTeam: "160" },
  {
    label: "Store updates and small fixes (Shopify or WooCommerce)",
    starter: "Yes",
    growth: "Yes",
    fullTeam: "Yes, plus new sections and pages",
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
  launchNote: "Launch pricing for our first 3 clients.",
  exclusionNote:
    "Ad budget, paid apps and themes, filming and new websites are not included.",
  extraHourLabel: "$12",
  googleAdsAddOnLabel: "+$199/month",
} as const;

export const virtualTeamTrial = {
  title: "Try us for 2 weeks: 10 hours for $99",
  description: "Includes 10 product uploads, 1 reel and small store fixes.",
  priceLabel: "$99",
  duration: "2 weeks",
  hours: "10 hours",
  ctaLabel: "Start $99 Trial",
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
    description: "start with a 2-week trial for $99.",
    accent: "#2563EB",
  },
  {
    number: "03",
    title: "Continue",
    description: "move to a monthly plan if you are happy.",
    accent: "#8B5CF6",
  },
];

export const virtualTeamWhoWeAre =
  "Picova Tech is a team based in Dhaka, Bangladesh. You get one contact person, regular updates and work agreed in writing. You keep ownership of all your accounts, and we never ask for your passwords.";

export const virtualTeamFaqs: VirtualTeamFaqItem[] = [
  {
    question: "Which platforms do you support?",
    answer: "Shopify and WooCommerce.",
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
    question: "Is the ad budget included?",
    answer: "No, you pay Google directly.",
  },
];

export const virtualTeamSeo = {
  title: "Virtual Team for Online Stores | Picova Tech",
  description:
    "Shopify and WooCommerce updates, product uploads, short videos and Google Ads from one remote team. Monthly plans from $399, or try us for 2 weeks for $99.",
} as const;
