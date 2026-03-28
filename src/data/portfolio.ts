export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  achievements: string[];
}

export interface Project {
  title: string;
  duration: string;
  description: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  cgpa: string;
}

export interface Achievement {
  title: string;
  description: string;
}

export const portfolioData = {
  personalInfo: {
    name: "Anushka Gupta",
    role: "Software Engineer | React · TypeScript · Node.js",
    tagline: "I build scalable frontend architectures and robust backend systems with a focus on polished user experiences.",
    email: "anushkamukeshgupta@gmail.com",
    phone: "+91 8905943103",
    location: "Jaipur, India",
    linkedin: "https://linkedin.com/in/anushkagpt",
  },
  experience: [
    {
      company: "Softsensor.ai",
      role: "Software Engineer",
      duration: "May 2025 – Present",
      achievements: [
        "Developed a Driver Management Portal with features for driver onboarding, profile management, license tracking, and real-time GPS-based location monitoring using React + Redux Toolkit + Node.js.",
        "Built a Driver Scorecard module to track performance metrics — trip ratings, on-time delivery %, safety scores, and analytics.",
        "Engineered an Inventory Management system integrated with PostgreSQL + Redis for high-performance reads.",
        "Designed and implemented an Admin Access Portal with granular RBAC, multi-tenant support, and JWT-based auth flows.",
        "Built a Vehicle Management module for fleet registration, maintenance scheduling, and real-time vehicle dashboards using TypeScript + Material UI.",
        "Engineered reusable frontend component library improving UX consistency and reducing code duplication by 40%.",
        "Drove end-to-end feature delivery across the SDLC: Technical Design Docs, code reviews, and CI/CD integration."
      ],
    },
    {
      company: "Ingenious Techzoid",
      role: "Software Developer",
      duration: "Dec 2024 – May 2025",
      achievements: [
        "Customized 10+ Odoo modules for client workflows using Python & JavaScript, improving operational efficiency by 25%.",
        "Migrated ERP systems across 5+ client environments and automated data pipelines via Python scripts, reducing data errors by 60%.",
        "Collaborated directly with clients to translate business requirements into product features."
      ],
    },
    {
      company: "Celebal Technologies",
      role: "DevOps Engineer Intern",
      duration: "May 2024 – Jul 2024",
      achievements: [
        "Automated .NET deployments to IIS via Azure DevOps with CI/CD pipelines — increasing deployment speed by 20%.",
        "Implemented pipeline monitoring and rollback strategies, improving release reliability."
      ],
    },
  ],
  projects: [
    {
      title: "FinVue — Personal Finance & Portfolio Dashboard",
      duration: "Jan 2026 – Mar 2026",
      description: [
        "Built a React + TypeScript + Redux SPA with real-time stock/MF portfolio tracking, live P&L, asset allocation charts, and SIP calculators.",
        "Integrated mock REST APIs with Node.js/Express, JWT auth, and PostgreSQL."
      ],
    },
    {
      title: "WealthPath — SIP & Mutual Fund Goal Planner",
      duration: "Aug 2025 – Dec 2025",
      description: [
        "Developed an interactive Next.js tool with SIP return projections, inflation-adjusted targets, and fund comparison features.",
        "Focused on performance and accessibility — lazy loading, responsive design, and WCAG compliance."
      ],
    },
    {
      title: "Realtime Multilingual Video/Audio Converter",
      duration: "Jul 2024 – Jan 2025",
      description: [
        "Built with TensorFlow, OpenAI Whisper, React.js — 95%+ transcription accuracy across 50+ languages.",
        "Integrated Google Cloud Speech-to-Text API for real-time subtitles, reducing production costs by 15%."
      ],
    },
  ],
  skills: [
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Redux Toolkit", "HTML5", "CSS3", "Tailwind CSS", "Material UI", "Webpack"],
    },
    {
      category: "Backend & Databases",
      items: ["Node.js", "Express.js", "RESTful APIs", "Flask", "PostgreSQL", "MySQL", "Firebase", "Redis"],
    },
    {
      category: "Tools & DevOps",
      items: ["Git", "Azure DevOps", "CI/CD", "JIRA", "Jenkins", "Postman", "Linux", "Bash"],
    },
    {
      category: "Languages",
      items: ["JavaScript", "TypeScript", "Python", "Java", "C++"],
    },
  ],
  education: [
    {
      degree: "B.Tech in Computer Science Engineering",
      institution: "Rajasthan Technical University",
      duration: "2021 – 2025",
      cgpa: "9.0",
    },
  ],
  achievements: [
    {
      title: "Indira Priyadarshini Award",
      description: "INR 1L scholarship for district-level academic excellence.",
    },
    {
      title: "GDSC Lead",
      description: "Organised 28+ technical workshops and developer events.",
    },
  ],
};
