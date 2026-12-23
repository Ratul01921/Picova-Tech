export interface TechLogoItem {
  id: string;
  name: string;
  brandColor: string;
}

/**
 * Logo-only technology ecosystem rows verified for Picova Tech's web, UI/UX,
 * motion, and 3D stack (HTML5, CSS3, JavaScript verified on picovatech.com;
 * React, Next.js, TypeScript, Tailwind, Node.js, Three.js, Framer Motion, GSAP,
 * Zod powering this platform).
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
    durationSeconds: 34,
    items: [
      { id: "html5", name: "HTML5", brandColor: "#E34F26" },
      { id: "css3", name: "CSS3", brandColor: "#38BDF8" },
      { id: "javascript", name: "JavaScript", brandColor: "#F7DF1E" },
      { id: "typescript", name: "TypeScript", brandColor: "#3178C6" },
      { id: "react", name: "React", brandColor: "#61DAFB" },
      { id: "nextjs", name: "Next.js", brandColor: "#FFFFFF" },
    ],
  },
  {
    id: "row-2",
    direction: "rtl",
    durationSeconds: 38,
    items: [
      { id: "tailwind", name: "Tailwind CSS", brandColor: "#38BDF8" },
      { id: "nodejs", name: "Node.js", brandColor: "#5FA04E" },
      { id: "threejs", name: "Three.js", brandColor: "#16D9E8" },
      { id: "framer", name: "Framer Motion", brandColor: "#A855F7" },
      { id: "gsap", name: "GSAP", brandColor: "#88CE02" },
      { id: "zod", name: "Zod", brandColor: "#3B82F6" },
    ],
  },
  {
    id: "row-3",
    direction: "ltr",
    durationSeconds: 46,
    items: [
      { id: "nextjs", name: "Next.js", brandColor: "#FFFFFF" },
      { id: "threejs", name: "Three.js", brandColor: "#16D9E8" },
      { id: "typescript", name: "TypeScript", brandColor: "#3178C6" },
      { id: "html5", name: "HTML5", brandColor: "#E34F26" },
      { id: "react", name: "React", brandColor: "#61DAFB" },
      { id: "tailwind", name: "Tailwind CSS", brandColor: "#38BDF8" },
    ],
  },
];
