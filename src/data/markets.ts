export interface MarketLocation {
  id: string;
  country: string;
  regionLabel: string;
  flag: string;
  code: string;
  lat: number;
  lng: number;
  isHomeBase: boolean;
  statusLabel: string;
  description: string;
  focusServices: string[];
  timezoneNote: string;
  accent: string;
}

/**
 * Editable global market configuration.
 * Bangladesh is Picova Tech's verified home base.
 * All other entries are proposed target markets — NOT verified offices or client locations.
 */
export const marketLocations: MarketLocation[] = [
  {
    id: "bangladesh",
    country: "Bangladesh",
    regionLabel: "South Asia · Home Base",
    flag: "🇧🇩",
    code: "BD",
    lat: 23.685,
    lng: 90.3563,
    isHomeBase: true,
    statusLabel: "Agency Home Base",
    description:
      "Home to Picova Tech's founding leadership and core product studio. This is where we build our in-house platform Picobazar and partner with local businesses and entrepreneurs.",
    focusServices: [
      "Web Development",
      "E-Commerce Platforms",
      "Mobile App Development",
      "Digital Marketing",
    ],
    timezoneNote: "BST (UTC+6)",
    accent: "#16D9E8",
  },
  {
    id: "united-states",
    country: "United States",
    regionLabel: "North America · Proposed Target Market",
    flag: "🇺🇸",
    code: "US",
    lat: 39.8283,
    lng: -98.5795,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "A proposed future market for remote digital product engineering, startup MVP builds, and modern web applications — configurable for future international outreach.",
    focusServices: [
      "Web Development",
      "Custom Software Development",
      "UI/UX Design",
      "AI & Automation",
    ],
    timezoneNote: "Remote-async friendly overlap",
    accent: "#2563EB",
  },
  {
    id: "united-kingdom",
    country: "United Kingdom",
    regionLabel: "Europe · Proposed Target Market",
    flag: "🇬🇧",
    code: "UK",
    lat: 54.0,
    lng: -2.5,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "Identified as a potential future market for bespoke web platforms, brand storefronts, and workflow automation for growing SMBs.",
    focusServices: [
      "Web Development",
      "UI/UX Design",
      "Custom Software Development",
    ],
    timezoneNote: "BST / GMT collaboration window",
    accent: "#8B5CF6",
  },
  {
    id: "canada",
    country: "Canada",
    regionLabel: "North America · Proposed Target Market",
    flag: "🇨🇦",
    code: "CA",
    lat: 56.1304,
    lng: -106.3468,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "A proposed target region for future remote partnerships supporting startups and service businesses seeking scalable web and mobile solutions.",
    focusServices: [
      "Mobile App Development",
      "Web Development",
      "AI & Automation",
    ],
    timezoneNote: "Async-first sprint communication",
    accent: "#3B82F6",
  },
  {
    id: "australia",
    country: "Australia",
    regionLabel: "Oceania · Proposed Target Market",
    flag: "🇦🇺",
    code: "AU",
    lat: -25.2744,
    lng: 133.7751,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "A proposed expansion market where overlapping daytime hours with Bangladesh make real-time design reviews and agile delivery practical.",
    focusServices: [
      "Web Development",
      "Mobile App Development",
      "Digital Marketing",
    ],
    timezoneNote: "Strong daytime overlap with UTC+6",
    accent: "#A855F7",
  },
  {
    id: "uae",
    country: "United Arab Emirates",
    regionLabel: "Middle East · Proposed Target Market",
    flag: "🇦🇪",
    code: "AE",
    lat: 23.4241,
    lng: 53.8478,
    isHomeBase: false,
    statusLabel: "Proposed Target Market",
    description:
      "A proposed future market well-suited for e-commerce experiences, hospitality/retail web platforms, and digital brand growth.",
    focusServices: [
      "Web Development",
      "UI/UX Design",
      "Digital Marketing",
      "Custom Software Development",
    ],
    timezoneNote: "2-hour time difference from BST",
    accent: "#FF8738",
  },
];
