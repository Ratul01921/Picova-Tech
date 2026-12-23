export interface EcosystemGroup {
  id: string;
  title: string;
  caption: string;
  accent: string;
  items: { name: string; detail: string }[];
}

/**
 * Core capability & technology stack used across Picova Tech projects and services.
 * Note: Individual client projects list their own verified stack inside src/data/projects.ts.
 */
export const ecosystemGroups: EcosystemGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    caption: "Semantic, responsive, motion-ready web interfaces",
    accent: "#16D9E8",
    items: [
      { name: "HTML5 & CSS3", detail: "Semantic, accessible foundations" },
      { name: "JavaScript & TypeScript", detail: "Interactive, type-safe UI logic" },
      { name: "React & Next.js", detail: "Fast App Router web platforms" },
      { name: "Tailwind CSS", detail: "Consistent design-token styling" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    caption: "Structured APIs, business logic, and integrations",
    accent: "#2563EB",
    items: [
      { name: "Node.js", detail: "Server APIs & form handling" },
      { name: "REST & Server Actions", detail: "Validated data mutations" },
      { name: "Custom Dashboards", detail: "Workflow & admin logic" },
      { name: "Schema Validation", detail: "Safe input handling with Zod" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    caption: "Touch-first Android & iOS product delivery",
    accent: "#8B5CF6",
    items: [
      { name: "Mobile-First Web", detail: "Smooth phone & tablet UX" },
      { name: "Android & iOS", detail: "Cross-platform & native scoping" },
      { name: "Responsive Commerce", detail: "Shop-anywhere checkout flows" },
    ],
  },
  {
    id: "cloud",
    title: "Database & Cloud",
    caption: "Reliable hosting, media optimization & deployment",
    accent: "#00C9A7",
    items: [
      { name: "Modern Cloud Hosting", detail: "Fast edge-delivered web deploys" },
      { name: "Structured Data Stores", detail: "Catalogs, orders & user accounts" },
      { name: "Image Optimization", detail: "AVIF / WebP responsive delivery" },
      { name: "SEO & Performance", detail: "Clean sitemaps & Core Web Vitals" },
    ],
  },
  {
    id: "ai",
    title: "AI & Automation",
    caption: "Smart assistance that removes repetitive manual tasks",
    accent: "#FF8738",
    items: [
      { name: "AI-Assisted Workflows", detail: "Practical operational support" },
      { name: "Inquiry Routing", detail: "WhatsApp & email handoff flows" },
      { name: "Process Automation", detail: "Reducing repetitive manual work" },
    ],
  },
  {
    id: "design",
    title: "Design & Collaboration",
    caption: "Intentional systems and transparent client communication",
    accent: "#A855F7",
    items: [
      { name: "UI/UX Systems", detail: "Reusable typography & layout tokens" },
      { name: "Interactive Prototyping", detail: "Clear previews before build" },
      { name: "Three.js & Motion", detail: "WebGL, R3F & Framer Motion" },
      { name: "Direct Communication", detail: "WhatsApp, Email & sprint reviews" },
    ],
  },
];
