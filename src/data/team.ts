export interface TeamMember {
  id: string;
  name: string;
  role: string;
  designation: string;
  affiliations: string;
  image: string;
  imageAlt: string;
  bio: string;
  biography: string;
  linkedin?: string;
  facebook?: string;
  portfolio?: string;
  accent: string;
  objectPosition?: string;
  displayOrder: number;
  showOnHomepage: boolean;
}

/**
 * Centralized team dataset (5 members).
 * Exact sequence on About Us:
 *   Row 1 (3): Md Alamin, Md Arif Hasan Awal, Rakib Hosain
 *   Row 2 (2 centered): Shahriar Ratul, Towfik Islam
 * Homepage displays ONLY members with showOnHomepage: true (2 leadership members).
 *
 * Biography lengths are closely balanced (~35–38 words each, within a 3-word spread).
 */
export const teamMembers: TeamMember[] = [
  {
    id: "md-alamin",
    name: "Md Alamin",
    role: "Founder & CEO",
    designation: "Founder & CEO",
    affiliations: "Picova Tech · Picobazar",
    image: "/team/md-alamin.webp",
    imageAlt: "Portrait of Md Alamin, Founder and CEO of Picova Tech and Picobazar",
    bio: "Leads company vision, product direction, and strategic growth across Picova Tech and Picobazar. Focuses on building practical technology, strong partnerships, and trustworthy digital solutions that help modern businesses simplify operations and grow sustainably online.",
    biography:
      "Leads company vision, product direction, and strategic growth across Picova Tech and Picobazar. Focuses on building practical technology, strong partnerships, and trustworthy digital solutions that help modern businesses simplify operations and grow sustainably online.",
    linkedin: "https://www.linkedin.com/in/alamin433545/",
    facebook: "https://www.facebook.com/alamin433545",
    accent: "#16D9E8",
    objectPosition: "object-[50%_20%]",
    displayOrder: 1,
    showOnHomepage: true,
  },
  {
    id: "md-arif-hasan-awal",
    name: "Md Arif Hasan Awal",
    role: "Co-Founder & COO",
    designation: "Co-Founder & COO",
    affiliations: "Picova Tech · Picobazar",
    image: "/team/md-arif-hasan-awal.webp",
    imageAlt: "Portrait of Md Arif Hasan Awal, Co-Founder and COO of Picova Tech and Picobazar",
    bio: "Directs daily operations, project coordination, and execution quality across Picova Tech and Picobazar. Ensures every initiative stays aligned with client goals, clear communication, reliable delivery timelines, and long-term business value across digital platforms.",
    biography:
      "Directs daily operations, project coordination, and execution quality across Picova Tech and Picobazar. Ensures every initiative stays aligned with client goals, clear communication, reliable delivery timelines, and long-term business value across digital platforms.",
    linkedin: "https://www.linkedin.com/in/md-arif-hasan-065535410/",
    facebook: "https://www.facebook.com/md.arif.hasan.awal.2025",
    accent: "#8B5CF6",
    objectPosition: "object-top",
    displayOrder: 2,
    showOnHomepage: true,
  },
  {
    id: "rakib-hosain",
    name: "Rakib Hosain",
    role: "CTO & Full-Stack Developer",
    designation: "CTO & Full-Stack Developer",
    affiliations: "Picova Tech",
    image: "/team/rakib-hosain.webp",
    imageAlt: "Portrait of Rakib Hosain, CTO and Full-Stack Developer at Picova Tech",
    bio: "Oversees technology strategy, software architecture, and full-stack development at Picova Tech. Guides engineering decisions, system design, and technical implementation to deliver scalable, secure, and maintainable digital products aligned directly with client business objectives.",
    biography:
      "Oversees technology strategy, software architecture, and full-stack development at Picova Tech. Guides engineering decisions, system design, and technical implementation to deliver scalable, secure, and maintainable digital products aligned directly with client business objectives.",
    accent: "#2563EB",
    objectPosition: "object-top",
    displayOrder: 3,
    showOnHomepage: false,
  },
  {
    id: "shahriar-ratul",
    name: "Shahriar Ratul",
    role: "FDE | Full-Stack Engineer",
    designation: "FDE | Full-Stack Engineer",
    affiliations: "Picova Tech",
    image: "/team/shahriar-ratul.webp",
    imageAlt: "Portrait of Shahriar Ratul, FDE and Full-Stack Engineer at Picova Tech",
    bio: "Transforms business requirements into scalable, production-ready digital solutions. Specializes in full-stack engineering, eCommerce, AI integration, and automation while leading solution architecture, end-to-end project execution, and client-focused engineering across modern digital platforms.",
    biography:
      "Transforms business requirements into scalable, production-ready digital solutions. Specializes in full-stack engineering, eCommerce, AI integration, and automation while leading solution architecture, end-to-end project execution, and client-focused engineering across modern digital platforms.",
    linkedin: "https://www.linkedin.com/in/shahriarratul/",
    portfolio: "https://shahriar-ratul-portfolio.vercel.app/",
    accent: "#FF8738",
    objectPosition: "object-top",
    displayOrder: 4,
    showOnHomepage: false,
  },
  {
    id: "towfik-islam",
    name: "Towfik Islam",
    role: "Backend Developer",
    designation: "Backend Developer",
    affiliations: "Picova Tech",
    image: "/team/towfik-islam.webp",
    imageAlt: "Portrait of Towfik Islam, Backend Developer at Picova Tech",
    bio: "Focuses on server-side development, API architecture, database integration, and application reliability. Contributes to secure, maintainable backend systems that support complex business requirements, efficient data processing, and seamless integration across modern digital applications.",
    biography:
      "Focuses on server-side development, API architecture, database integration, and application reliability. Contributes to secure, maintainable backend systems that support complex business requirements, efficient data processing, and seamless integration across modern digital applications.",
    accent: "#00C9A7",
    objectPosition: "object-top",
    displayOrder: 5,
    showOnHomepage: false,
  },
].sort((a, b) => a.displayOrder - b.displayOrder);

export const homepageTeamMembers: TeamMember[] = teamMembers.filter(
  (m) => m.showOnHomepage
);
