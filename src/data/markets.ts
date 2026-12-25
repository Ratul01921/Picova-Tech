export interface MarketLocation {
  id: string;
  country: string;
  shortLabel: string;
  regionLabel: string;
  code: string;
  lat: number;
  lng: number;
  isHomeBase: boolean;
  statusLabel: string;
  description: string;
  timezoneNote: string;
  accent: string;
}

/**
 * Centralized universal service availability shared across ALL countries.
 * Picova Tech offers its complete 6-service portfolio internationally.
 */
export const universalServiceCategories: string[] = [
  "Web & eCommerce Development",
  "Mobile App Development",
  "Custom Software Development",
  "UI/UX Design",
  "AI & Automation",
  "Digital Marketing",
];

export const universalCollaborationMessage =
  "Our complete range of digital services is available to businesses looking to design, build, automate, and grow.";

/**
 * Editable global market configuration (12 total).
 * Bangladesh is Picova Tech's verified home base.
 * All 11 other entries are proposed/addressable target markets — NOT verified offices or active client claims.
 */
export const marketLocations: MarketLocation[] = [
  {
    id: "bangladesh",
    country: "Bangladesh",
    shortLabel: "Bangladesh",
    regionLabel: "South Asia · Home Base",
    code: "BD",
    lat: 23.685,
    lng: 90.3563,
    isHomeBase: true,
    statusLabel: "Agency Home Base",
    description:
      "Home to Picova Tech's founding leadership and core multidisciplinary team. From Bangladesh we collaborate with local and remote businesses worldwide.",
    timezoneNote: "BST (UTC+6)",
    accent: "#16D9E8",
  },
  {
    id: "united-states",
    country: "United States",
    shortLabel: "United States",
    regionLabel: "North America · Proposed Market",
    code: "US",
    lat: 39.8283,
    lng: -98.5795,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "Remote-friendly collaboration supporting startups and established businesses across North American time zones.",
    timezoneNote: "Remote-async friendly overlap",
    accent: "#2563EB",
  },
  {
    id: "united-kingdom",
    country: "United Kingdom",
    shortLabel: "UK",
    regionLabel: "Europe · Proposed Market",
    code: "UK",
    lat: 54.0,
    lng: -2.5,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "Convenient daytime overlap enabling clear reviews, iterative sprints, and smooth communication.",
    timezoneNote: "BST / GMT collaboration window",
    accent: "#8B5CF6",
  },
  {
    id: "canada",
    country: "Canada",
    shortLabel: "Canada",
    regionLabel: "North America · Proposed Market",
    code: "CA",
    lat: 56.1304,
    lng: -106.3468,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "Async-first delivery tailored for remote startups, product teams, and growing digital brands.",
    timezoneNote: "Async-first sprint communication",
    accent: "#3B82F6",
  },
  {
    id: "australia",
    country: "Australia",
    shortLabel: "Australia",
    regionLabel: "Oceania · Proposed Market",
    code: "AU",
    lat: -25.2744,
    lng: 133.7751,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "Strong daytime overlap with UTC+6 supporting real-time planning, design feedback, and rapid iteration.",
    timezoneNote: "Strong daytime overlap with UTC+6",
    accent: "#A855F7",
  },
  {
    id: "uae",
    country: "United Arab Emirates",
    shortLabel: "UAE",
    regionLabel: "Middle East · Proposed Market",
    code: "AE",
    lat: 23.4241,
    lng: 53.8478,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "A minimal two-hour time difference making live collaboration seamless across every project phase.",
    timezoneNote: "2-hour time difference from BST",
    accent: "#FF8738",
  },
  {
    id: "germany",
    country: "Germany",
    shortLabel: "Germany",
    regionLabel: "Europe · Proposed Market",
    code: "DE",
    lat: 51.1657,
    lng: 10.4515,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "Structured engineering workflows and reliable communication aligned with European business hours.",
    timezoneNote: "4–5 hour overlap with CET/CEST",
    accent: "#16D9E8",
  },
  {
    id: "netherlands",
    country: "Netherlands",
    shortLabel: "Netherlands",
    regionLabel: "Europe · Proposed Market",
    code: "NL",
    lat: 52.1326,
    lng: 5.2913,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "Collaborative remote delivery for modern digital products, design systems, and automated workflows.",
    timezoneNote: "4–5 hour overlap with CET/CEST",
    accent: "#FF8738",
  },
  {
    id: "singapore",
    country: "Singapore",
    shortLabel: "Singapore",
    regionLabel: "Southeast Asia · Proposed Market",
    code: "SG",
    lat: 1.3521,
    lng: 103.8198,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "Nearly identical working hours enabling fast feedback cycles and close day-to-day coordination.",
    timezoneNote: "2-hour difference from UTC+6",
    accent: "#00C9A7",
  },
  {
    id: "saudi-arabia",
    country: "Saudi Arabia",
    shortLabel: "Saudi Arabia",
    regionLabel: "Middle East · Proposed Market",
    code: "SA",
    lat: 23.8859,
    lng: 45.0792,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "Three-hour time overlap supporting responsive collaboration from discovery through post-launch care.",
    timezoneNote: "3-hour difference from UTC+6",
    accent: "#00C9A7",
  },
  {
    id: "france",
    country: "France",
    shortLabel: "France",
    regionLabel: "Europe · Proposed Market",
    code: "FR",
    lat: 46.2276,
    lng: 2.2137,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "Design-led digital execution paired with dependable technical delivery and transparent milestones.",
    timezoneNote: "4–5 hour overlap with CET/CEST",
    accent: "#3B82F6",
  },
  {
    id: "sweden",
    country: "Sweden",
    shortLabel: "Sweden",
    regionLabel: "Northern Europe · Proposed Market",
    code: "SE",
    lat: 60.1282,
    lng: 18.6435,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "Thoughtful, uncluttered digital craftsmanship suited for remote Nordic product partnerships.",
    timezoneNote: "4–5 hour overlap with CET/CEST",
    accent: "#A855F7",
  },
];
