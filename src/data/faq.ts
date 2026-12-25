export interface FaqItem {
  question: string;
  answer: string;
  category: "Web & eCommerce" | "Software & Design" | "Marketing" | "Process";
}

export const homeFaqs: FaqItem[] = [
  {
    category: "Web & eCommerce",
    question: "What types of websites do you develop?",
    answer:
      "We build Shopify stores, WordPress and WooCommerce websites, custom business sites, high-converting landing pages, and full-stack web applications using React, Next.js, Node.js, Laravel, and Django — tailored to your goals.",
  },
  {
    category: "Web & eCommerce",
    question: "Can you build a complete Shopify store from scratch?",
    answer:
      "Yes. We handle complete Shopify store setup, Online Store 2.0 themes, custom Liquid sections, product and collection pages, metafields, AJAX carts, app integrations, and large-scale CSV product migration.",
  },
  {
    category: "Web & eCommerce",
    question: "Do you provide Shopify theme customization and custom functionality?",
    answer:
      "Absolutely. Beyond full store builds, we customize existing Shopify themes with custom sections, dynamic metafield content, variant selectors, navigation restructuring, and storefront performance tuning.",
  },
  {
    category: "Web & eCommerce",
    question: "Do you develop WordPress and WooCommerce websites?",
    answer:
      "Yes. We design and develop business websites, blogs, and WooCommerce online stores using Elementor, Gutenberg, or custom themes and plugins — structured for easy editing and reliable day-to-day management.",
  },
  {
    category: "Software & Design",
    question: "Can you build a custom web application instead of using a CMS?",
    answer:
      "Yes. When your workflow goes beyond standard CMS capabilities, we engineer custom web applications using the MERN stack, Next.js, TypeScript, PHP/Laravel, or Python/Django with clean APIs and structured databases.",
  },
  {
    category: "Software & Design",
    question: "Do you provide custom software and business management systems?",
    answer:
      "We build custom dashboards, order and inventory tools, CRM/ERP modules, and internal workflow systems designed around how your team actually operates.",
  },
  {
    category: "Web & eCommerce",
    question: "Can you redesign or migrate my existing website?",
    answer:
      "Yes. We modernize outdated interfaces, migrate catalogs and structured data cleanly across platforms, and improve mobile responsiveness and usability without losing your brand identity.",
  },
  {
    category: "Marketing",
    question: "Do you offer SEO, Meta Ads, and Google Ads services?",
    answer:
      "We support technical SEO foundations, social media presence, content planning, Meta Ads (Facebook & Instagram), Google Ads, conversion tracking, and analytics aligned directly with your website or eCommerce store.",
  },
  {
    category: "Process",
    question: "How much does a website or software project cost?",
    answer:
      "Every project is scoped individually based on features, integrations, design complexity, and timeline. Once we understand your goals, we share a clear plan and honest quote before any work begins.",
  },
  {
    category: "Process",
    question: "Do you provide maintenance and post-launch support?",
    answer:
      "Yes. After launch we stay available for updates, bug fixes, performance tuning, content changes, and phased feature additions as your business grows.",
  },
  {
    category: "Process",
    question: "Can you work with international clients?",
    answer:
      "Our studio is based in Bangladesh and structured for remote-friendly collaboration across time zones using clear milestones, email, and WhatsApp communication.",
  },
  {
    category: "Process",
    question: "How do we start a project with Picova Tech?",
    answer:
      "Send us a message through the contact form, email (info@picovatech.com), or WhatsApp (+880 1575-847515). We will discuss your goals and reply with recommended next steps.",
  },
];

export const careerTracks = [
  {
    title: "Software Development",
    description: "Building custom business software and structured digital systems.",
    subject: "Application - Software Development",
    accent: "#8B5CF6",
  },
  {
    title: "Web Development",
    description: "Modern Shopify, WordPress, Next.js, and custom web storefronts.",
    subject: "Application - Web Development",
    accent: "#16D9E8",
  },
  {
    title: "Mobile App Development",
    description: "Android and iOS apps with clean, reliable everyday experiences.",
    subject: "Application - Mobile App",
    accent: "#2563EB",
  },
  {
    title: "UI/UX Design",
    description: "Simple, refined, and intuitive interfaces that clarify complex workflows.",
    subject: "Application - UI/UX Design",
    accent: "#A855F7",
  },
  {
    title: "Digital Marketing",
    description: "Content, social presence, SEO, and growth strategy for clients and in-house products.",
    subject: "Application - Digital Marketing",
    accent: "#00C9A7",
  },
  {
    title: "Internship",
    description: "Hands-on learning opportunities for students and recent graduates.",
    subject: "Application - Internship",
    accent: "#FF8738",
  },
];
