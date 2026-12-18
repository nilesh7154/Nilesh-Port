import {
  FaGithub,
  FaLinkedin,
  FaHackerrank,
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
} from "react-icons/fa";

export const PROFILE = {
  name: "Nilesh Vasant Rathod",
  shortName: "Nilesh Rathod",
  headline:
    "Aspiring Java Full Stack Developer | Computer Science Engineer | React.js Developer",
  typedRoles: [
    "Java Full Stack Developer",
    "Spring Boot Backend Developer",
    "React.js Developer",
    "Computer Science Engineer",
  ],
  location: "Mumbai, Maharashtra, India",
  hometown: "Jalgaon, Maharashtra",
  email: "rathodnilesh7154@gmail.com",
  phone: "+91 8530019387",
  phoneHref: "tel:+918530019387",
  resumeUrl: "/Image/Nilesh_Vasant_Rathod_Resume.pdf",
  portfolioUrl: "https://nilesh-port.vercel.app/",
  tagline: "Focused on clean UI, scalable Spring Boot APIs, and smart code.",
  summary:
    "Computer Science and Engineering graduate (2026) with a strong foundation in Core Java, Java 8, OOP, Spring Boot, Spring Security, Spring Data JPA, Hibernate, RESTful APIs, SQL, and React.js. Experienced in building full-stack applications with clean MVC architecture, secure authentication, database persistence, automated testing (JUnit & Mockito), and responsive user interfaces.",
};

export const SOCIAL_LINKS = [
  {
    href: "https://github.com/nilesh7154",
    icon: FaGithub,
    label: "GitHub",
    handle: "@nilesh7154",
    shadow: "shadow-[0_0_15px_#38bdf8]",
    color: "text-[#38bdf8]",
  },
  {
    href: "https://www.linkedin.com/in/rathod-nilesh7154/",
    icon: FaLinkedin,
    label: "LinkedIn",
    handle: "rathod-nilesh7154",
    shadow: "shadow-[0_0_15px_#0A66C2]",
    color: "text-[#38bdf8]",
  },
  {
    href: "https://www.hackerrank.com/profile/rathodnilesh7154",
    icon: FaHackerrank,
    label: "HackerRank",
    handle: "@rathodnilesh7154",
    shadow: "shadow-[0_0_15px_#2EC866]",
    color: "text-[#2EC866]",
  },
  {
    href: "https://www.instagram.com/niluu_.3",
    icon: FaInstagram,
    label: "Instagram",
    handle: "@niluu_.3",
    shadow: "shadow-[0_0_15px_#E1306C]",
    color: "text-[#E1306C]",
  },
  {
    href: "https://www.facebook.com/nilesh.rathod.997408",
    icon: FaFacebook,
    label: "Facebook",
    handle: "Nilesh Rathod",
    shadow: "shadow-[0_0_15px_#1877F2]",
    color: "text-[#60a5fa]",
  },
  {
    href: "https://wa.me/918530019387",
    icon: FaWhatsapp,
    label: "WhatsApp",
    handle: "+91 8530019387",
    shadow: "shadow-[0_0_15px_#25D366]",
    color: "text-[#25D366]",
  },
];

export const HERO_STATS = [
  { label: "B.E. CSE CGPA", value: 8.01, decimals: 2, suffix: "" },
  { label: "GitHub Repositories", value: 19, decimals: 0, suffix: "+" },
  { label: "HackerRank Java", value: 5, decimals: 0, suffix: "★" },
  { label: "Verified Credentials", value: 4, decimals: 0, suffix: "" },
];

export const EDUCATION_TIMELINE = [
  {
    year: "2022 – 2026",
    type: "Education",
    degree: "Bachelor of Engineering (B.E.) in Computer Science Engg.",
    stream: "Computer Science & Engineering",
    institute: "Shri Jaykumar Rawal Institute of Technology, Dondaicha",
    board: "KBC North Maharashtra University, Jalgaon",
    score: "8.01 CGPA",
    side: "left",
  },
  {
    year: "July 2024 – Sep 2025",
    type: "Training",
    degree: "Full Stack Java Development Training",
    stream: "Java, Spring Boot, Hibernate, React.js & SQL",
    institute: "Net-Tech India, Thane",
    board: "Web Design · React.js Developer · Java Full Stack",
    score: "REST APIs, CRUD, JPA, Git & Postman",
    side: "right",
  },
  {
    year: "2025",
    type: "Internship",
    degree: "Java Programming Virtual Internship",
    stream: "Core Java & Object-Oriented Design",
    institute: "Sumerix Global",
    board: "Virtual Internship Program",
    score: "Core Java, OOP, Collections & Exception Handling",
    side: "left",
  },
  {
    year: "2021 – 2022",
    type: "Education",
    degree: "Higher Secondary Certificate (HSC – Class XII)",
    stream: "Science Stream",
    institute: "AGRG Junior Science College, Shendurni, Jalgaon",
    board: "Maharashtra State Board",
    score: "77.33%",
    side: "right",
  },
  {
    year: "2019 – 2020",
    type: "Education",
    degree: "Secondary School Certificate (SSC – Class X)",
    stream: "General Studies",
    institute: "K.S. Pawar School, Varsade, Pachora, Jalgaon",
    board: "Maharashtra State Board",
    score: "85.40%",
    side: "left",
  },
];

export const EXTRACURRICULAR = [
  {
    title: "National Service Scheme (NSS) Volunteer",
    highlights: [
      "Participated in a 7-day special NSS camp involving community development, cleanliness drives, and social awareness activities.",
      "Collaborated with fellow volunteers in community initiatives, awareness campaigns, and college technical events.",
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "backend",
    filterLabel: "Backend & Java",
    title: "Java & Backend Engineering",
    skills: [
      { name: "Java", iconKey: "java" },
      { name: "Core Java & Java 8", iconKey: "java" },
      { name: "Spring Boot", iconKey: "springboot" },
      { name: "Spring MVC", iconKey: "spring" },
      { name: "Spring Security", iconKey: "security" },
      { name: "Hibernate / JPA", iconKey: "hibernate" },
      { name: "JDBC / JSP / Servlets", iconKey: "api" },
      { name: "RESTful APIs", iconKey: "api" },
    ],
  },
  {
    id: "frontend",
    filterLabel: "Frontend",
    title: "Frontend Development",
    skills: [
      { name: "React.js", iconKey: "react" },
      { name: "JavaScript (ES6+)", iconKey: "javascript" },
      { name: "HTML5", iconKey: "html" },
      { name: "CSS3", iconKey: "css" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Bootstrap", iconKey: "bootstrap" },
      { name: "Redux", iconKey: "redux" },
      { name: "Axios", iconKey: "axios" },
    ],
  },
  {
    id: "database",
    filterLabel: "Databases",
    title: "Databases & Data Formats",
    skills: [
      { name: "SQL", iconKey: "sql" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "JSON", iconKey: "json" },
    ],
  },
  {
    id: "tools",
    filterLabel: "Tools & Testing",
    title: "Tools, Testing & IDEs",
    skills: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Postman", iconKey: "postman" },
      { name: "Maven", iconKey: "maven" },
      { name: "JUnit & Mockito", iconKey: "junit" },
      { name: "IntelliJ IDEA", iconKey: "intellij" },
      { name: "Eclipse / NetBeans", iconKey: "eclipse" },
      { name: "VS Code", iconKey: "vscode" },
    ],
  },
];

export const CORE_CONCEPTS = [
  "Object-Oriented Programming (OOP)",
  "Java Collections Framework",
  "Data Structures",
  "Exception Handling",
  "MVC Architecture",
  "DBMS",
  "SDLC",
  "Computer Networks",
];

export const PROFESSIONAL_SKILLS = [
  { name: "Problem-Solving", badge: "🧩" },
  { name: "Analytical Thinking", badge: "🔎" },
  { name: "Debugging & Troubleshooting", badge: "🛠️" },
  { name: "Team Collaboration", badge: "🤝" },
  { name: "Communication", badge: "💬" },
  { name: "Quick Learner", badge: "🚀" },
];

export const INTERESTS = [
  { name: "Coding & Problem Solving", badge: "💻" },
  { name: "Exploring Java Frameworks", badge: "☕" },
  { name: "Full Stack Architecture", badge: "🌐" },
  { name: "Low-Level System Design", badge: "📐" },
];

export const HACKERRANK_PROFILE = {
  username: "rathodnilesh7154",
  url: "https://www.hackerrank.com/profile/rathodnilesh7154",
  badges: [
    { name: "Java", stars: 5, level: "Gold · Level 3", points: "253 pts", solved: "27 solved" },
    { name: "SQL", stars: 2, level: "Bronze · Level 1", points: "180 pts", solved: "15 solved" },
    { name: "React", stars: 1, level: "Bronze · Level 1", points: "120 pts", solved: "Frontend" },
    { name: "30 Days of Code", stars: 1, level: "Tutorial", points: "3 solved", solved: "Daily Practice" },
  ],
};

export const GITHUB_HIGHLIGHTS = {
  username: "nilesh7154",
  url: "https://github.com/nilesh7154",
  publicRepos: 19,
  topRepos: [
    {
      name: "medi_connect_backend",
      stack: "Java · Spring Boot",
      url: "https://github.com/nilesh7154/medi_connect_backend",
    },
    {
      name: "medi_connect_frontend",
      stack: "React.js · Tailwind",
      url: "https://github.com/nilesh7154/medi_connect_frontend",
    },
    {
      name: "EMS (PeopleDesk)",
      stack: "Spring Boot 3 · React 19",
      url: "https://github.com/nilesh7154/EMS",
    },
    {
      name: "Event_Ticket_Booking_System",
      stack: "Spring Security · JWT",
      url: "https://github.com/nilesh7154/Event_Ticket_Booking_System",
    },
    {
      name: "Java-Full-Stack-interview-preparation-notes",
      stack: "Core Java · Spring · SQL",
      url: "https://github.com/nilesh7154/Java-Full-Stack-interview-preparation-notes",
    },
  ],
};

export const CERTIFICATIONS = [
  {
    title: "Low-Level Design of Payment Apps",
    issuer: "Scaler Masterclass",
    date: "17 Dec 2026",
    category: "System Design",
    description:
      "Completed Scaler Masterclass on designing scalable payment workflows, low-level architecture, and transaction reliability.",
    verifyUrl: "https://moonshot.scaler.com/s/sl/pw35Bmruzj",
    image: "/Image/scaler_lld_payment_apps_cert.png",
  },
  {
    title: "SQL (Basic) Skill Certification",
    issuer: "HackerRank",
    date: "01 Dec 2026 · Score 100%",
    category: "Database",
    description:
      "Verified assessment covering SQL queries, relational schemas, joins, filtering, and aggregation functions.",
    verifyUrl: "https://www.hackerrank.com/certificates/f89c370095ea",
    image: null,
  },
  {
    title: "Full Stack Java Development Training",
    issuer: "Net-Tech India, Thane",
    date: "July 2024 – Sep 2025",
    category: "Full Stack",
    description:
      "Intensive training across Core & Advanced Java, Spring Boot, Hibernate, REST APIs, React.js, Tailwind CSS, SQL, Git, and Postman.",
    verifyUrl: null,
    image: null,
  },
  {
    title: "Java Programming Virtual Internship",
    issuer: "Sumerix Global",
    date: "2025",
    category: "Internship",
    description:
      "Hands-on Java programming internship focused on OOP principles, Collections Framework, exception handling, and modular coding.",
    verifyUrl: null,
    image: null,
  },
];

export const PROJECTS = [
  {
    title: "Medi-Connect – Smart Patient Appointment System",
    category: "Full Stack Java",
    featured: true,
    description:
      "Full-stack healthcare application supporting secure patient authentication, doctor appointment booking workflows, RESTful APIs, JPA/Hibernate persistence, and automated WhatsApp appointment notifications.",
    tech: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "React.js",
      "Tailwind CSS",
      "PostgreSQL",
      "WhatsApp API",
    ],
    github: "https://github.com/nilesh7154/medi_connect_frontend",
    backendGithub: "https://github.com/nilesh7154/medi_connect_backend",
    liveUrl: "https://medi-connect-pms.vercel.app/",
    image: null,
    previewTheme: "cyan",
    previewMetrics: ["Spring Security Auth", "REST APIs + JPA", "WhatsApp Alerts"],
  },
  {
    title: "PeopleDesk – Employee Management System",
    category: "Full Stack Java",
    featured: true,
    description:
      "Enterprise-style HR dashboard for managing employees and departments with full CRUD operations, pagination, sorting, debounced search, DTO validation, centralized exception handling, and JUnit & Mockito test suites.",
    tech: [
      "Java 21",
      "Spring Boot 3",
      "Spring Data JPA",
      "Hibernate",
      "MySQL",
      "React.js",
      "Vite",
      "Tailwind CSS",
      "JUnit & Mockito",
    ],
    github: "https://github.com/nilesh7154/EMS",
    liveUrl: null,
    image: null,
    previewTheme: "indigo",
    previewMetrics: ["Pagination & Search", "MySQL + Hibernate", "JUnit 5 + Mockito"],
  },
  {
    title: "EventPulse – Event Ticket Booking System",
    category: "Full Stack Java",
    featured: true,
    description:
      "Full-stack ticket reservation platform featuring JWT stateless authentication, role-based user/admin portals, pessimistic locking to prevent overbooking, Flyway migrations, and 97 automated backend & frontend tests.",
    tech: [
      "Java 21",
      "Spring Boot 3.5",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "Flyway",
      "React.js",
      "Tailwind CSS",
      "JUnit & Mockito",
    ],
    github: "https://github.com/nilesh7154/Event_Ticket_Booking_System",
    liveUrl: null,
    image: "/Image/eventpulse.png",
  },
  {
    title: "E-Commerce Footwear Application",
    category: "Frontend / React",
    featured: false,
    description:
      "Responsive footwear shopping storefront featuring dynamic product listings, category & price filtering, interactive cart quantity and total calculations, login/signup interfaces, and Redux state management.",
    tech: ["React.js", "JavaScript (ES6+)", "Redux", "Axios", "HTML5", "CSS3", "JSON Server"],
    github: "https://github.com/nilesh7154/E-Commerce-Footwear",
    liveUrl: null,
    image: "/Image/Shoeweb.png",
  },
  {
    title: "Travel & Tourism Management System",
    category: "Core Java & Web",
    featured: false,
    description:
      "Desktop travel booking and package management application built in Java Swing/AWT with user authentication, tour itinerary handling, and MySQL database persistence.",
    tech: ["Java (Swing, AWT)", "NetBeans", "JDBC", "MySQL"],
    github: "https://github.com/nilesh7154/TTMS",
    liveUrl: null,
    image: "/Image/TTMS.png",
  },
  {
    title: "Developer Portfolio Website",
    category: "Frontend / React",
    featured: false,
    description:
      "Personal interactive developer portfolio built with React, Tailwind CSS, Framer Motion, and React-Typed to showcase full-stack Java projects, certifications, and coding profiles.",
    tech: ["React.js", "Tailwind CSS", "Framer Motion", "React-Typed", "EmailJS"],
    github: "https://github.com/nilesh7154/Nilesh-Port",
    liveUrl: "https://nilesh-port.vercel.app/",
    image: "/Image/port.png",
  },
  {
    title: "Classic Snake Game",
    category: "Core Java & Web",
    featured: false,
    description:
      "Browser-based arcade snake game crafted with vanilla HTML5, CSS3, and JavaScript featuring smooth collision detection, keyboard controls, and real-time score tracking.",
    tech: ["HTML5", "CSS3", "JavaScript", "DOM Manipulation"],
    github: "https://github.com/nilesh7154/JS-Game",
    liveUrl: null,
    image: "/Image/Snakeg.png",
  },
];
