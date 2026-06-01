export interface Skill {
  name: string;
  level: number; // percentage e.g. 95
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Project {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  liveUrl: string;
  sourceUrl: string;
}

export interface Certification {
  name: string;
  instructor: string;
  student: string;
  completionDate: string;
  duration: string;
  source: string;
  pdfPath: string;
}

export interface PortfolioConfig {
  personal: {
    name: string;
    title: string;
    tagline: string;
    phone: string;
    email: string;
    linkedin: string;
    github: string;
    avatar: string;
    resumeUrl: string;
  };
  skills: SkillCategory[];
  heroSkills: string[];
  stats: {
    label: string;
    value: string;
  }[];
  projects: Project[];
  certification: Certification;
}

export const portfolioConfig: PortfolioConfig = {
  personal: {
    name: "Anoop Kumar H",
    title: "Full Stack Web Developer",
    tagline: "I Build Professional Websites for Small Businesses & Startups",
    phone: "+91 9538174683",
    email: "anoopkumarh3@gmail.com",
    linkedin: "https://www.linkedin.com/in/anoop-kumar-h-2b2169408",
    github: "https://github.com/anoopkumarh3-sudo", // Centralized placeholder for future update
    avatar: "/assets/anoop.png",
    resumeUrl: "/assets/resume.pdf", // Path to resume PDF in public assets
  },
  heroSkills: ["HTML", "CSS", "JavaScript", "MongoDB", "Next.js", "Express.js"],
  skills: [
    {
      title: "Frontend Development",
      skills: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 },
        { name: "JavaScript", level: 85 },
      ],
    },
    {
      title: "Backend Development",
      skills: [
        { name: "MongoDB", level: 80 },
        { name: "Express.js", level: 85 },
        { name: "Next.js", level: 80 },
      ],
    },
  ],
  stats: [
    { label: "Projects Completed", value: "6+" },
    { label: "Learning Hours", value: "22+" },
    { label: "Technologies Learned", value: "6+" },
  ],
  projects: [
    {
      title: "Bistro Haven",
      category: "Restaurant Website",
      description: "A premium, dark-themed fine dining restaurant landing page featuring interactive tab-based menus, elegant chef presentations, and a fully functional reservation booking form.",
      technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
      image: "/assets/restaurant_demo.png",
      liveUrl: "/demo/restaurant",
      sourceUrl: "#",
    },
    {
      title: "Apex Fitness",
      category: "Gym & Health Club",
      description: "An energetic, high-performance fitness center website featuring detailed program showcases and a fully interactive real-time membership price contract calculator.",
      technologies: ["Next.js", "React", "Tailwind CSS", "Lucide Icons"],
      image: "/assets/gym_demo.png",
      liveUrl: "/demo/gym",
      sourceUrl: "#",
    },
    {
      title: "Aura Salon & Spa",
      category: "Luxury Salon & Spa",
      description: "A beautiful rose-gold minimal sanctuary landing page featuring treatment catalogs, master stylist cards, and an interactive reservation selector scheduling form.",
      technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
      image: "/assets/salon_demo.png",
      liveUrl: "/demo/salon",
      sourceUrl: "#",
    },
    {
      title: "Luxe Estates",
      category: "Luxury Real Estate",
      description: "An elite obsidian & emerald marble property landing page featuring interactive real-time property type filtering, structured specifications, and custom brochure brokering requests.",
      technologies: ["Next.js", "React", "Tailwind CSS", "Lucide Icons"],
      image: "/assets/realestate_demo.png",
      liveUrl: "/demo/real-estate",
      sourceUrl: "#",
    },
    {
      title: "QuickMart",
      category: "E-Commerce Showcase",
      description: "A lightning-fast, high-performance retail e-commerce storefront featuring gorgeous product display cards, side-draw shopping cart drawers, and fully responsive search filters.",
      technologies: ["Next.js", "React", "Tailwind CSS", "Lucide Icons"],
      image: "/assets/ecommerce_demo.png",
      liveUrl: "#",
      sourceUrl: "#",
    },
    {
      title: "TechStart",
      category: "SaaS Product Landing",
      description: "A conversion-optimized SaaS product and tech startup landing page featuring pricing tables, detailed dashboard mockups, and structured client inquiry contact channels.",
      technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
      image: "/assets/saas_demo.png",
      liveUrl: "#",
      sourceUrl: "#",
    },
    {
      title: "The Ice Gola",
      category: "Ice Cream Website",
      description: "A modern responsive business website designed for an ice cream brand featuring attractive product presentation, menu showcase, and order-focused user experience.",
      technologies: ["HTML", "CSS", "JavaScript"],
      image: "/assets/ice_gola.png",
      liveUrl: "#",
      sourceUrl: "#",
    },
    {
      title: "Prime Hydration",
      category: "Product Landing Page",
      description: "A premium product website inspired by the PRIME hydration brand featuring product highlights, responsive layouts, and modern UI design.",
      technologies: ["HTML", "CSS", "JavaScript"],
      image: "/assets/prime.png",
      liveUrl: "#",
      sourceUrl: "#",
    },
  ],
  certification: {
    name: "Ultimate Web Development Course 2026 - Build Modern Websites",
    instructor: "Haris Ali Khan",
    student: "Anoop Kumar H Official",
    completionDate: "May 23, 2026",
    duration: "22 Hours",
    source: "Udemy",
    pdfPath: "/assets/certificate.pdf",
  },
};
