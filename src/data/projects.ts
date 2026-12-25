import { importedProjects } from "@/data/imported-projects";

export type ProjectFilterGroup =
  | "Shopify"
  | "WordPress & CMS"
  | "eCommerce"
  | "Full-Stack Applications"
  | "Custom Software"
  | "Frontend Development"
  | "Digital Brand";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  name: string;
  category: string;
  filterGroup: ProjectFilterGroup;
  partnershipLabel: string;
  attribution: "picova_tech" | "team_portfolio";
  description: string;
  shortDescription: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  thumbnail: string;
  desktopPreview: string;
  mobilePreview: string;
  gallery: string[];
  technologies: string[];
  projectUrl: string;
  liveUrl: string;
  liveLabel: string;
  caseStudyUrl: string;
  displayOrder: number;
  highlights: { label: string; value: string }[];
  accent: string;
  visualType: "picobazar" | "jamdani" | "natural-cure" | "generic";
  featured: boolean;
  published: boolean;
}

const corePicovaProjects: ProjectItem[] = [
  {
    id: "picobazar",
    slug: "picobazar",
    title: "Picobazar",
    name: "Picobazar",
    category: "eCommerce · Technology Partnership",
    filterGroup: "eCommerce",
    partnershipLabel: "Official Technology Partner · Picova Tech",
    attribution: "picova_tech",
    description:
      "A multi-category online marketplace covering fashion, gadgets, beauty, kids' essentials, and grocery — built for everyday shoppers in Bangladesh with cash on delivery.",
    shortDescription:
      "Multi-category online marketplace with live cart drawer, customer accounts, and cash-on-delivery checkout.",
    overview:
      "Picobazar is an e-commerce marketplace supported by technology partner Picova Tech, created to give everyday shoppers in Bangladesh a simple, trustworthy way to browse and order online. It brings together five everyday categories — fashion, gadgets, beauty, kids' essentials, and grocery — inside a single responsive storefront with cash on delivery and doorstep shipping.",
    challenge:
      "Many shoppers in Bangladesh hesitate to buy online because of unclear pricing, unfamiliar sellers, and payment worries. The goal was an online storefront that feels simple, honest, and safe from the very first click.",
    solution:
      "One clean storefront uniting five everyday shopping categories, a cart drawer that updates live, customer accounts, order tracking, and cash on delivery at checkout so shoppers do not have to pay before receiving their order.",
    features: [
      "Multi-category storefront (Fashion, Gadgets, Beauty, Kids, Grocery)",
      "Shopping cart with live cart drawer",
      "Wishlist",
      "Customer login & account area",
      "Order tracking page",
      "Cash on delivery checkout",
      "Category mega-menu navigation",
      "Email newsletter sign-up",
    ],
    thumbnail: "/projects/picobazar-banner-sm.webp",
    desktopPreview: "/projects/picobazar-banner-sm.webp",
    mobilePreview: "/projects/picobazar-banner-sm.webp",
    gallery: [
      "/projects/picobazar-banner-1.webp",
      "/projects/picobazar-banner-2.webp",
      "/projects/picobazar-banner-3.webp",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    projectUrl: "https://picobazar.com/",
    liveUrl: "https://picobazar.com/",
    liveLabel: "Visit picobazar.com",
    caseStudyUrl: "/projects/picobazar",
    displayOrder: 5,
    highlights: [
      { label: "Categories", value: "5" },
      { label: "Checkout", value: "Cash on Delivery" },
      { label: "Role", value: "Technology Partner" },
      { label: "Build", value: "In-house" },
    ],
    accent: "#16D9E8",
    visualType: "picobazar",
    featured: true,
    published: true,
  },
  {
    id: "jamdani-artistry",
    slug: "jamdani-artistry",
    title: "Jamdani Artistry",
    name: "Jamdani Artistry",
    category: "eCommerce Website · Heritage Fashion",
    filterGroup: "eCommerce",
    partnershipLabel: "Developed by Picova Tech",
    attribution: "picova_tech",
    description:
      "An online storefront dedicated to authentic Jamdani fashion, developed by Picova Tech to present traditional woven craftsmanship in an accessible digital shopping experience.",
    shortDescription:
      "Online storefront for traditional Bangladeshi Jamdani fashion built for clean mobile browsing.",
    overview:
      "Jamdani Artistry brings traditional Bangladeshi Jamdani sarees to shoppers online. Developed by Picova Tech, the storefront gives intricate woven artistry a clean, approachable online presentation tailored for browsing collections smoothly across devices.",
    challenge:
      "Traditional textile brands need digital storefronts that let intricate patterns breathe visually while keeping product browsing and ordering simple for shoppers.",
    solution:
      "A focused e-commerce website structured around visual storytelling, clear product discovery, and responsive mobile-friendly browsing.",
    features: [
      "Dedicated online storefront for Jamdani collections",
      "Responsive layout for desktop and mobile shoppers",
      "Clean visual presentation focused on woven craftsmanship",
      "Direct online catalog browsing experience",
    ],
    thumbnail: "/projects/jamdani-1.webp",
    desktopPreview: "/projects/jamdani-1.webp",
    mobilePreview: "/projects/jamdani-2.webp",
    gallery: ["/projects/jamdani-2.webp"],
    technologies: ["Web Storefront", "Responsive UI", "eCommerce"],
    projectUrl: "https://www.jamdaniartistry.com/",
    liveUrl: "https://www.jamdaniartistry.com/",
    liveLabel: "Visit jamdaniartistry.com",
    caseStudyUrl: "/projects/jamdani-artistry",
    displayOrder: 6,
    highlights: [
      { label: "Sector", value: "Heritage Fashion" },
      { label: "Platform", value: "eCommerce Website" },
      { label: "Role", value: "Development" },
      { label: "Status", value: "Live" },
    ],
    accent: "#FF8738",
    visualType: "jamdani",
    featured: true,
    published: true,
  },
  {
    id: "natural-cure-bd",
    slug: "natural-cure-bd",
    title: "Natural Cure BD",
    name: "Natural Cure BD",
    category: "Facebook Page · Digital Brand Presence",
    filterGroup: "Digital Brand",
    partnershipLabel: "Project by Picova Tech",
    attribution: "picova_tech",
    description:
      "A Facebook page digital presence project crafted for Natural Cure BD by Picova Tech to establish a cohesive, recognizable brand home on social media.",
    shortDescription:
      "Social media brand presence and Facebook storefront crafted for Natural Cure BD.",
    overview:
      "Natural Cure BD partnered with Picova Tech to establish its digital presence on Facebook. The project delivers a structured, approachable social storefront that makes it easy for audiences to discover the brand and connect directly.",
    challenge:
      "For growing wellness brands in Bangladesh, a credible, clearly structured Facebook page is often the very first touchpoint where customers evaluate trust and reach out.",
    solution:
      "Picova Tech shaped the brand's social media presence on Facebook with clear identity cues and direct communication pathways so prospective customers can engage effortlessly.",
    features: [
      "Dedicated brand presence on Facebook",
      "Clear visual and messaging identity",
      "Direct customer discovery and inquiry channel",
      "Aligned with Picova Tech digital marketing practices",
    ],
    thumbnail: "",
    desktopPreview: "",
    mobilePreview: "",
    gallery: [],
    technologies: ["Social Media Setup", "Brand Presence", "Content Direction"],
    projectUrl: "https://www.facebook.com/naturalcurebd2026",
    liveUrl: "https://www.facebook.com/naturalcurebd2026",
    liveLabel: "View Facebook Page",
    caseStudyUrl: "/projects/natural-cure-bd",
    displayOrder: 90,
    highlights: [
      { label: "Channel", value: "Facebook" },
      { label: "Sector", value: "Natural Wellness" },
      { label: "Role", value: "Digital Presence" },
      { label: "Status", value: "Live" },
    ],
    accent: "#00C9A7",
    visualType: "natural-cure",
    featured: false,
    published: true,
  },
];

// Deduplicate defensively by slug, normalized title, and normalized URL
const merged: ProjectItem[] = [];
const seenSlugs = new Set<string>();
const seenTitles = new Set<string>();
const seenUrls = new Set<string>();

for (const proj of [...corePicovaProjects, ...importedProjects]) {
  if (!proj.published) continue;
  const slugKey = proj.slug.trim().toLowerCase();
  const titleKey = proj.title.trim().toLowerCase();
  const urlKey = proj.liveUrl.trim().toLowerCase().replace(/\/+$/, "");

  if (seenSlugs.has(slugKey) || seenTitles.has(titleKey) || (urlKey && seenUrls.has(urlKey))) {
    continue;
  }
  seenSlugs.add(slugKey);
  seenTitles.add(titleKey);
  if (urlKey) seenUrls.add(urlKey);
  merged.push(proj);
}

// Homepage displays exactly 5 curated featured projects in exact sequence.
const HOMEPAGE_FEATURED_SLUGS = [
  "zhexudai-shopify-store",
  "srr-bazar",
  "fluff-hardware",
  "picobazar",
  "jamdani-artistry",
];

export const projects: ProjectItem[] = merged.sort(
  (a, b) => a.displayOrder - b.displayOrder
);

export const featuredProjects: ProjectItem[] = HOMEPAGE_FEATURED_SLUGS.map((slug) =>
  projects.find((p) => p.slug === slug)
).filter((p): p is ProjectItem => Boolean(p));

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
