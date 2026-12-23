export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  /** Backwards-friendly alias kept in sync for internal page metadata */
  name: string;
  category: string;
  filterGroup: "E-Commerce" | "Digital Brand";
  partnershipLabel: string;
  description: string;
  shortDescription: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  thumbnail: string;
  desktopPreview: string;
  mobilePreview: string;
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
}

/**
 * Scalable portfolio dataset.
 * Add any future project object below with a unique id, slug, and displayOrder —
 * the FeaturedProjects carousel and /projects archive automatically include it.
 */
const rawProjects: ProjectItem[] = [
  {
    id: "picobazar",
    slug: "picobazar",
    title: "Picobazar",
    name: "Picobazar",
    category: "E-Commerce · Technology Partnership",
    filterGroup: "E-Commerce",
    partnershipLabel: "Official Technology Partner · Picova Tech",
    description:
      "A multi-category online marketplace covering fashion, gadgets, beauty, kids' essentials, and grocery — engineered for everyday shoppers in Bangladesh with cash on delivery.",
    shortDescription:
      "A multi-category online marketplace covering fashion, gadgets, beauty, kids' essentials, and grocery — built for easy, trustworthy shopping in Bangladesh with cash on delivery.",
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
    thumbnail: "/projects/picobazar-banner.webp",
    desktopPreview: "/projects/picobazar-banner.webp",
    mobilePreview: "/projects/picobazar-banner.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    projectUrl: "https://picobazar.com/",
    liveUrl: "https://picobazar.com/",
    liveLabel: "Visit picobazar.com",
    caseStudyUrl: "/projects/picobazar",
    displayOrder: 1,
    highlights: [
      { label: "Categories", value: "5" },
      { label: "Checkout", value: "Cash on Delivery" },
      { label: "Role", value: "Technology Partner" },
      { label: "Build", value: "In-house" },
    ],
    accent: "#16D9E8",
    visualType: "picobazar",
    featured: true,
  },
  {
    id: "jamdani-artistry",
    slug: "jamdani-artistry",
    title: "Jamdani Artistry",
    name: "Jamdani Artistry",
    category: "E-Commerce Website · Heritage Fashion",
    filterGroup: "E-Commerce",
    partnershipLabel: "Developed by Picova Tech",
    description:
      "An online storefront dedicated to authentic Jamdani fashion, crafted by Picova Tech to present traditional woven artistry in an accessible digital shopping experience.",
    shortDescription:
      "An online storefront dedicated to authentic Jamdani fashion, developed by Picova Tech to present traditional woven craftsmanship in an accessible digital shopping experience.",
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
    technologies: ["Web Storefront", "Responsive UI", "E-Commerce"],
    projectUrl: "https://www.jamdaniartistry.com/",
    liveUrl: "https://www.jamdaniartistry.com/",
    liveLabel: "Visit jamdaniartistry.com",
    caseStudyUrl: "/projects/jamdani-artistry",
    displayOrder: 2,
    highlights: [
      { label: "Sector", value: "Heritage Fashion" },
      { label: "Platform", value: "E-Commerce Website" },
      { label: "Role", value: "Development" },
      { label: "Status", value: "Live" },
    ],
    accent: "#FF8738",
    visualType: "jamdani",
    featured: true,
  },
  {
    id: "natural-cure-bd",
    slug: "natural-cure-bd",
    title: "Natural Cure BD",
    name: "Natural Cure BD",
    category: "Facebook Page · Digital Brand Presence",
    filterGroup: "Digital Brand",
    partnershipLabel: "Project by Picova Tech",
    description:
      "A Facebook page digital presence project crafted for Natural Cure BD by Picova Tech to establish a cohesive, recognizable brand home on social media.",
    shortDescription:
      "A Facebook page digital presence project crafted for Natural Cure BD by Picova Tech to establish a cohesive, recognizable brand home on social media.",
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
    thumbnail: "/projects/picobazar-logo.png",
    desktopPreview: "",
    mobilePreview: "",
    technologies: ["Social Media Setup", "Brand Presence", "Content Direction"],
    projectUrl: "https://www.facebook.com/naturalcurebd2026",
    liveUrl: "https://www.facebook.com/naturalcurebd2026",
    liveLabel: "View Facebook Page",
    caseStudyUrl: "/projects/natural-cure-bd",
    displayOrder: 3,
    highlights: [
      { label: "Channel", value: "Facebook" },
      { label: "Sector", value: "Natural Wellness" },
      { label: "Role", value: "Digital Presence" },
      { label: "Status", value: "Live" },
    ],
    accent: "#00C9A7",
    visualType: "natural-cure",
    featured: true,
  },
];

export const projects: ProjectItem[] = [...rawProjects].sort(
  (a, b) => a.displayOrder - b.displayOrder
);

export const featuredProjects: ProjectItem[] = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
