import { Code2, MonitorSmartphone, Globe, Database, Palette, Smartphone } from "lucide-react";

export const portfolioData = {
  hero: {
    name: "Sadik Ali",
    role: "Senior Frontend Developer",
    roles: [
      "Senior Frontend Developer",
      "React.js Developer",
      "Next.js Developer",
      "Frontend Engineer",
    ],
    experience: "6+ Years Experience",
    description:
      "I am a Senior Frontend Developer with 6+ years of experience building scalable, responsive, and high-performance web applications. I specialize in React.js, Next.js, TypeScript, and modern UI development, with a strong focus on clean architecture, reusable components, and exceptional user experiences.",
    coreTech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "REST APIs",
    ],
  },
  about: {
    summary:
      "I am a Senior Frontend Developer with 6+ years of experience developing responsive, scalable, and user-friendly web applications. My expertise includes React.js, Next.js, TypeScript, JavaScript, and modern UI technologies. I focus on reusable component architecture, maintainable code, and delivering seamless user experiences.",

    objective:
      "My goal is to build scalable, accessible, and high-performance web applications that solve real business problems. I have hands-on experience developing fintech platforms, including 5nance, integrating REST APIs, building reusable UI components, and improving frontend performance.",
  },
  skills: {
    Frontend: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
    ],
    UI: [
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
      "Framer Motion",
      "Responsive Design",
    ],
    API_Integration: [
      "REST APIs",
      "API Integration",
      "JSON",
    ],
    Tools: [
      "Git",
      "GitHub",
      "Bitbucket",
      "VS Code",
    ],
    Additional: [
      "Flutter",
      "Node.js",
      "MSSQL",
      "MongoDB",
      "MySQL",
      "Firebase",
      "Supabase",
      "PostgreSQL",
    ],
  },

  experience: [
    {
      id: 1,
      company: "Innovage Fintech Private Limited",
      role: "Senior Frontend Developer",
      duration: "Oct 2021 – Present",
      description:
        "Developing and maintaining scalable fintech web applications using React.js, Next.js, TypeScript, and JavaScript. Building reusable UI components, integrating REST APIs, implementing responsive interfaces, and improving frontend performance. Collaborating with backend developers, designers, and product teams to deliver reliable, user-friendly applications.",
      responsibilities: [
        "Develop and maintain production-ready fintech applications using React.js and Next.js.",
        "Build reusable UI components and maintain consistent frontend architecture.",
        "Integrate REST APIs and handle application data and UI states.",
        "Develop responsive and user-friendly interfaces using Tailwind CSS and Material UI.",
        "Optimize frontend performance, loading experience, and code maintainability.",
        "Collaborate with cross-functional teams to deliver features from requirements to release."
      ],
    },
    {
      id: 2,
      company: "Noesis Tech",
      role: "Junior Web Developer",
      duration: "Dec 2019 – Jul 2020",
      description:
        "Developed and maintained web application interfaces, integrated APIs, and implemented responsive UI components to improve usability and user experience.",
    },
    {
      id: 3,
      company: "Idnus Systems & Services Pvt Ltd",
      role: "Web Designer",
      duration: "Jul 2019 – Dec 2019",
      description:
        "Designed responsive web interfaces and converted design concepts into functional web pages using HTML, CSS, and JavaScript.",
    },
    {
      id: 4,
      company: "GInfomedia Solution",
      role: "Web Developer",
      duration: "Dec 2018 – Apr 2019",
      description:
        "Developed landing pages and corporate websites, focusing on frontend implementation, responsive layouts, and cross-browser compatibility.",
    },
  ],

  projects: [
    {
      title: "5nance.com",
      company: "Innovage Fintech Private Limited",
      category: "Professional Web Application",
      description:
        "A fintech platform providing financial products and investment services. Contributed to frontend development, responsive UI implementation, reusable components, and API integration across the platform.",
      tech: [
        "React.js",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Bootstrap",
      ],
      links: [
        { label: "5nance Website", url: "https://www.5nance.com" },
        { label: "Partner Portal", url: "https://partner.5nance.com" },
        { label: "Products Portal", url: "https://products.5nance.com/login" },
      ],
      image: "/projects/5nance.jpg",
      featured: true,
    },

    {
      title: "Bollyglow.com",
      company: "Noesis.tech",
      category: "E-commerce Website",
      description:
        "A beauty and personal care e-commerce platform. Contributed to frontend development and implementation of responsive website interfaces.",
      tech: ["HTML5", "CSS3", "JavaScript", "WordPress"],
      links: [
        { label: "Live Website", url: "https://www.bollyglow.com" },
      ],
      featured: true,
    },

    {
      title: "Core Jewellery",
      company: "Noesis.tech",
      category: "E-commerce Website",
      description:
        "A jewellery e-commerce platform featuring product catalog and shopping functionality. Contributed to frontend implementation and website UI development.",
      tech: ["HTML5", "CSS3", "JavaScript", "WordPress"],
      links: [
        { label: "Live Website", url: "https://corejewellery.com" },
      ],
      featured: true,
    },

    {
      title: "NYKD by Nykaa",
      company: "Noesis.tech",
      category: "E-commerce Website",
      description:
        "A beauty and personal care brand's e-commerce website. Contributed to frontend development and responsive user interface implementation.",
      tech: ["HTML5", "CSS3", "JavaScript", "WordPress"],
      links: [
        { label: "Live Website", url: "https://nykdbynykaa.com" },
      ],
      featured: true,
    },

    {
      title: "Zoomedia",
      company: "Noesis.tech",
      category: "Web Platform",
      description:
        "A client media platform. Contributed to frontend development and implementation of website interfaces.",
      tech: ["HTML5", "CSS3", "JavaScript", "WordPress"],
      links: [
        { label: "Live Website", url: "https://zoomedia.in" },
      ],
      featured: false,
    },

    {
      title: "TaskMate",
      company: "Personal Project",
      category: "HR Management Application",
      description:
        "A Human Resource Management System featuring role-based authentication, task management, employee dashboards, and leave management functionality.",
      tech: ["Flutter", "Node.js", "MSSQL", "REST APIs"],
      links: [
        { label: "TaskMate Web", url: "http://taskmate.5nance.com/" },
        { label: "TaskMate App", url: "https://myportfolio-sooty-five-12.vercel.app/apps" },
      ],
      featured: true,
    },

    {
      title: "5nance AI App",
      company: "Innovage Fintech Private Limited",
      category: "Mobile Application",
      description:
        "An AI-powered wealth and investing platform designed to provide users with a smarter and more transparent investment experience.",
      tech: ["Flutter", "Dart", "Firebase"],
      links: [
        {
          label: "5nance AI App",
          url: "https://play.google.com/store/search?q=5nance+ai&c=apps&hl=en_IN",
        },
        {
          label: "AR by 5nance",
          url: "https://play.google.com/store/apps/details?id=com.finance.allrounder&hl=en_IN",
        },
      ],
      featured: false,
    },

    {
      title: "Salatuk App",
      company: "Personal Project",
      category: "Mobile Application",
      description:
        "A prayer companion application featuring prayer time tracking and Qibla direction functionality.",
      tech: ["Flutter", "Dart"],
      links: [
        {
          label: "View App",
          url: "https://myportfolio-sooty-five-12.vercel.app/apps",
        },
      ],
      featured: false,
    },

    {
      title: "Qalb Noor App",
      company: "Personal Project",
      category: "Mobile Application",
      description:
        "A collection of daily duas and morning and evening supplications with translations in English, Hindi, and Urdu.",
      tech: ["Flutter", "Dart"],
      links: [
        {
          label: "View App",
          url: "https://myportfolio-sooty-five-12.vercel.app/apps",
        },
      ],
      featured: false,
    },

    {
      title: "CIFE",
      company: "Idnus Systems & Services Pvt. Ltd.",
      category: "Professional Website",
      description:
        "Contributed to frontend development and implementation of website interfaces for the Central Institute of Fisheries Education.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      links: [
        { label: "Live Website", url: "https://www.cife.edu.in/" },
      ],
      featured: false,
    },
  ],

  achievements: [
    { label: "Years Experience", value: 6, suffix: ".10+" },
    { label: "Projects Completed", value: 8, suffix: "+" },
  ],

  services: [
    {
      id: 1,
      title: "Frontend Development",
      description:
        "Building scalable, responsive, and maintainable web applications using modern frontend technologies and best practices.",
      icon: Code2,
    },
    {
      id: 2,
      title: "React.js Development",
      description:
        "Developing interactive web applications using React.js, reusable components, hooks, and modern state management patterns.",
      icon: Globe,
    },
    {
      id: 3,
      title: "Next.js Development",
      description:
        "Building high-performance web applications using Next.js with optimized rendering, routing, and SEO-friendly architecture.",
      icon: Globe,
    },
    {
      id: 4,
      title: "UI Development",
      description:
        "Creating clean, accessible, and user-friendly interfaces using Tailwind CSS, Material UI, HTML, and CSS.",
      icon: Palette,
    },
    {
      id: 5,
      title: "API Integration",
      description:
        "Integrating REST APIs, managing application data, and connecting frontend interfaces with backend services.",
      icon: MonitorSmartphone,
    },
    {
      id: 6,
      title: "Responsive Web Design",
      description:
        "Developing mobile-first interfaces that deliver consistent user experiences across mobile, tablet, and desktop devices.",
      icon: MonitorSmartphone,
    },
  ],

  contact: {
    location: "Mumbai, India",
    email: "alisadik99@gmail.com",
    phone: "+91 7303224509",
    github: "https://github.com/sadik0786",
    linkedin: "https://www.linkedin.com/in/sadik-ali-175239207/",
  },
  apps: [
    {
      title: "Qalb Noor App",
      icon: "/image/qalbnoor.png",
      file: "/downloads/qalbnoor.apk",
      version: "1.0.0+2",
      size: "33.4 MB",
      platform: "Android",
      active: true,
      isUpdate: true,
      date: "31 Dec 2026",
    },
    {
      title: "Salatuk App",
      icon: "/image/salatuk_icon.png",
      file: "/downloads/salatuk.apk",
      version: "1.0.0",
      size: "36.6 MB",
      platform: "Android",
      active: true,
      isUpdate: false,
      date: "25 June 2026",
    },

    {
      title: "taskmate App",
      icon: "/image/taskmate.png",
      file: "/downloads/taskmate.apk",
      version: "1.0.0",
      size: "21.9 MB",
      platform: "Android",
      active: true,
      isUpdate: true,
      date: "07 Sep 2026",
    },
    {
      title: "Runzy App",
      icon: "/image/runzy.png",
      file: "/downloads/runzy.apk",
      version: "1.0.0",
      size: "39.3 MB",
      platform: "Android",
      active: true,
      isUpdate: false,
      date: "10 June 2026",
    },
    {
      title: "Family Wallet App",
      icon: "/image/familywallet.png",
      file: "/downloads/familywallet.apk",
      version: "1.0.0",
      size: "20.5 MB",
      platform: "Android",
      active: true,
      isUpdate: false,
      date: "25 June 2026",
    },
    {
      title: "ZenHr App",
      icon: "/image/zenhr_logo.png",
      file: "/downloads/zenhr.apk",
      version: "1.0.0",
      size: "19.8 MB",
      platform: "Android",
      active: false,
      isUpdate: false,
    },
    {
      title: "MasjidHub App",
      icon: "/image/masjidhub_logo.png",
      file: "/downloads/masjidhub.apk",
      version: "1.0.0",
      size: "19.8 MB",
      platform: "Android",
      active: false,
      isUpdate: false,
    },
    {
      title: "ApnaGo App",
      icon: "/image/apnaGo.png",
      file: "/downloads/apnagogo.apk",
      version: "1.0.0",
      size: "19.8 MB",
      platform: "Android",
      active: false,
      isUpdate: false,
    }
  ]
};
