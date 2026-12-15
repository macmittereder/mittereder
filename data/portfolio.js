/**
 * Portfolio content — single source of truth for experience, education, and social links.
 */

export const SOCIAL_LINKS = {
  github: "https://github.com/macmittereder",
  linkedin: "https://www.linkedin.com/in/mackenzie-mittereder/",
};

export const workExperience = [
  {
    company: "WebstaurantStore",
    logo: "/images/webstaurantstore-logo.png",
    location: "Remote",
    totalTime: "March 2024 - Present",
    featured: true,
    positions: [
      {
        title: "Software Engineer III",
        time: "January 2026 - Present",
        content: [
          "Led AutoCharge from design through release, recovering over $1 million in membership revenue and processing over 10,000 successful charges within approximately nine months",
          "Planned and delivered customer data migrations, including staged backfills of 10 million email records and 11 million default payment records",
          "Built Prometheus metrics and Grafana monitoring to surface production issues and track feature performance",
          "Partnered across teams on payment events and billing APIs, and presented practical AI-assisted development techniques to the department",
        ],
      },
      {
        title: "Software Engineer II",
        time: "March 2024 - January 2026",
        content: [
          "Contributed to Customer Overview and Customer Search and helped launch the Custom Quotes management tool",
          "Coordinated the CS Tools application migration to Kubernetes and improved service resilience with circuit breakers and RabbitMQ retries",
          "Introduced Playwright for end-to-end testing and mentored a teammate transitioning from ColdFusion to C#/.NET",
        ],
      },
    ],
    technologies: [
      "React",
      "C#/.NET",
      "TypeScript",
      "REST APIs",
      "GraphQL",
      "RabbitMQ",
      "Kubernetes",
      "Grafana",
      "Vault",
      "Playwright",
      "SQL Server",
      "SQL Query Planner",
      "Redgate",
      "Liquibase",
      "LLM",
      "RAG",
      "Vertex AI",
      "LangChain",
    ],
  },
  {
    company: "Lexicon",
    logo: "/images/lexicon-logo.png",
    location: "Remote",
    featured: true,
    positions: [
      {
        title: "Full Stack Software Developer",
        time: "March 2023 - March 2024",
        content: [
          "Added features to Angular applications and refactored legacy code",
          "Improved database and API performance, reducing response times by 30%",
        ],
      },
    ],
    technologies: ["Angular", "C#/.NET", "SSMS", "REST APIs"],
  },
  {
    company: "Dollar Bank",
    logo: "/images/dollar-bank-logo.png",
    location: "Pittsburgh, PA",
    featured: true,
    positions: [
      {
        title: "Senior Application Developer",
        time: "August 2021 - March 2023",
        content: [
          "Built .NET applications, from console programs to web services used by thousands of people",
          "Led migration of ASP.NET pages to .NET MVC",
          "Built and maintained SSIS packages for data migration and synchronization between systems",
        ],
      },
    ],
    technologies: ["Razor", "C#/.NET", "SQL Server", "SSIS", "ASP.NET MVC"],
  },
  {
    company: "aSa",
    logo: "/images/aSa-logo.png",
    location: "Murrysville, PA",
    positions: [
      {
        title: "Software Developer II",
        time: "May 2018 - August 2021",
        content: [
          "Led feature development for Processing and Inventory Tracking using AngularJS and Entity Framework",
          "Supported customers worldwide and resolved production issues across time zones",
          "Designed SSRS reports used daily by customers worldwide",
        ],
      },
    ],
    technologies: [
      "AngularJS",
      "C#/.NET",
      "Entity Framework",
      "SSRS",
      "SQL Server",
    ],
  },
];

/** Companies shown in the hero social-proof row */
export const featuredCompanies = workExperience.filter((job) => job.featured);

export const education = {
  school: "Saint Vincent College",
  logo: "/images/svc-logo.png",
  location: "Latrobe, PA",
  degree: "B.S. in Computing and Information Science",
  summary:
    "Relevant coursework includes Server-Side Programming, Database Concepts and Information Structures, Software Engineering, Discrete Mathematics, Computer Architecture and Operating Systems, and Website Design.",
};

export const NAV_ITEMS = [
  { href: "/", label: "Home", id: "home" },
  { href: "/#experience", label: "Experience", id: "experience" },
  { href: "/#education", label: "Education", id: "education" },
];
