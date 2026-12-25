export interface TechLogoItem {
  id: string;
  name: string;
  brandColor: string;
}

/**
 * Expanded 3-row logo-only infinite technology marquee.
 * Alternating directions and speeds; zero category cards or visible tags.
 */
export const techMarqueeRows: {
  id: string;
  direction: "ltr" | "rtl";
  durationSeconds: number;
  items: TechLogoItem[];
}[] = [
  {
    id: "row-1",
    direction: "ltr",
    durationSeconds: 38,
    items: [
      { id: "shopify", name: "Shopify", brandColor: "#95BF47" },
      { id: "wordpress", name: "WordPress", brandColor: "#21759B" },
      { id: "woocommerce", name: "WooCommerce", brandColor: "#A855F7" },
      { id: "elementor", name: "Elementor", brandColor: "#FF4D8D" },
      { id: "react", name: "React", brandColor: "#61DAFB" },
      { id: "nextjs", name: "Next.js", brandColor: "#FFFFFF" },
      { id: "typescript", name: "TypeScript", brandColor: "#3178C6" },
      { id: "tailwind", name: "Tailwind CSS", brandColor: "#38BDF8" },
      { id: "html5", name: "HTML5", brandColor: "#E34F26" },
      { id: "css3", name: "CSS3", brandColor: "#38BDF8" },
    ],
  },
  {
    id: "row-2",
    direction: "rtl",
    durationSeconds: 44,
    items: [
      { id: "javascript", name: "JavaScript", brandColor: "#F7DF1E" },
      { id: "nodejs", name: "Node.js", brandColor: "#5FA04E" },
      { id: "express", name: "Express.js", brandColor: "#FFFFFF" },
      { id: "mongodb", name: "MongoDB", brandColor: "#47A248" },
      { id: "php", name: "PHP", brandColor: "#8892BE" },
      { id: "laravel", name: "Laravel", brandColor: "#FF2D20" },
      { id: "python", name: "Python", brandColor: "#3776AB" },
      { id: "django", name: "Django", brandColor: "#44B78B" },
      { id: "postgresql", name: "PostgreSQL", brandColor: "#4169E1" },
      { id: "mysql", name: "MySQL", brandColor: "#00758F" },
    ],
  },
  {
    id: "row-3",
    direction: "ltr",
    durationSeconds: 50,
    items: [
      { id: "firebase", name: "Firebase", brandColor: "#FFCA28" },
      { id: "docker", name: "Docker", brandColor: "#2496ED" },
      { id: "vercel", name: "Vercel", brandColor: "#FFFFFF" },
      { id: "cloudinary", name: "Cloudinary", brandColor: "#3448C5" },
      { id: "threejs", name: "Three.js", brandColor: "#16D9E8" },
      { id: "framer", name: "Framer Motion", brandColor: "#A855F7" },
      { id: "gsap", name: "GSAP", brandColor: "#88CE02" },
      { id: "figma", name: "Figma", brandColor: "#F24E1E" },
      { id: "n8n", name: "n8n", brandColor: "#FF6D5A" },
      { id: "meta", name: "Meta Ads", brandColor: "#0866FF" },
      { id: "googleads", name: "Google Ads", brandColor: "#4285F4" },
      { id: "github", name: "GitHub", brandColor: "#FFFFFF" },
    ],
  },
];
