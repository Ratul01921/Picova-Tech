export interface TeamMember {
  name: string;
  role: string;
  affiliations: string;
  image: string;
  imageAlt: string;
  bio: string;
  linkedin: string;
  facebook: string;
  accent: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Md Alamin",
    role: "Founder & CEO",
    affiliations: "Picova Tech · Picobazar",
    image: "/team/md-alamin.webp",
    imageAlt: "Portrait of Md Alamin, Founder and CEO of Picova Tech and Picobazar",
    bio: "Founder & CEO guiding the vision and product direction of Picova Tech and Picobazar with a focus on practical technology, innovation, and meaningful digital experiences.",
    linkedin: "https://www.linkedin.com/in/alamin433545/",
    facebook: "https://www.facebook.com/alamin433545",
    accent: "#16D9E8",
  },
  {
    name: "Md Arif Hasan Awal",
    role: "Co-Founder & COO",
    affiliations: "Picova Tech · Picobazar",
    image: "/team/md-arif-hasan-awal.webp",
    imageAlt: "Portrait of Md Arif Hasan Awal, Co-Founder and COO of Picova Tech and Picobazar",
    bio: "Co-Founder & COO leading operations and execution across Picova Tech and Picobazar, ensuring projects stay grounded in clarity, reliability, and business impact.",
    linkedin: "https://www.linkedin.com/in/md-arif-hasan-065535410/",
    facebook: "https://www.facebook.com/md.arif.hasan.awal.2025",
    accent: "#8B5CF6",
  },
];
