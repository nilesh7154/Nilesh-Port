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
  roleTitle: "Java Full Stack Developer & Software Engineer",
  roles: [
    "Software Engineer",
    "Java Full Stack Developer",
    "Java Backend Developer",
    "Spring Boot Developer",
  ],
  heroDescription:
    "I build scalable backend systems, secure REST APIs and modern full-stack applications using Java, Spring Boot, React and relational databases.",
  availability: "Open to Software Engineer & Java Full Stack Roles",
  location: "Mumbai, Maharashtra, India",
  hometown: "Jalgaon, Maharashtra",
  email: "rathodnilesh7154@gmail.com",
  phone: "+91 8530019387",
  phoneHref: "tel:+918530019387",
  resumeUrl: "/Image/Nilesh_Vasant_Rathod_Resume.pdf",
  resumeFilename: "Nilesh_Vasant_Rathod_Resume.pdf",
  portfolioUrl: "https://nilesh-port.vercel.app/",
  githubUsername: "nilesh7154",
  githubUrl: "https://github.com/nilesh7154",
  linkedinUrl: "https://www.linkedin.com/in/rathod-nilesh7154/",
  hackerrankUrl: "https://www.hackerrank.com/profile/rathodnilesh7154",
  portraitWebp: "/optimized/profile-hero.webp",
  portraitGallery: [
    {
      src: "/optimized/profile-hero.webp",
      alt: "Nilesh Vasant Rathod — Java Full Stack Engineer at desk",
      label: "Workspace",
      width: 760,
      height: 832,
    },
    {
      src: "/optimized/profile-standing.webp",
      alt: "Nilesh Vasant Rathod — Software Engineer Portrait",
      label: "Studio",
      width: 640,
      height: 962,
    },
  ],
  avatarWebp: "/optimized/profile-avatar.webp",
  contactBannerWebp: "/optimized/contact-banner.webp",
  contactBanners: [
    {
      src: "/optimized/contact-banner.webp",
      alt: "Human hand connecting with glowing digital mesh hand",
      label: "Digital Touch",
      width: 728,
      height: 408,
    },
    {
      src: "/optimized/contact-portal.webp",
      alt: "Wireframe hand connecting with human fingertip through circuit portal",
      label: "Circuit Portal",
      width: 880,
      height: 493,
    },
  ],
};

export const PRIMARY_SOCIALS = [
  {
    href: PROFILE.githubUrl,
    icon: FaGithub,
    label: "GitHub",
    handle: "@nilesh7154",
  },
  {
    href: PROFILE.linkedinUrl,
    icon: FaLinkedin,
    label: "LinkedIn",
    handle: "rathod-nilesh7154",
  },
  {
    href: PROFILE.hackerrankUrl,
    icon: FaHackerrank,
    label: "HackerRank",
    handle: "@rathodnilesh7154",
  },
];

export const ALL_SOCIALS = [
  ...PRIMARY_SOCIALS,
  {
    href: "https://wa.me/918530019387",
    icon: FaWhatsapp,
    label: "WhatsApp",
    handle: "+91 8530019387",
  },
  {
    href: "https://www.instagram.com/niluu_.3",
    icon: FaInstagram,
    label: "Instagram",
    handle: "@niluu_.3",
  },
  {
    href: "https://www.facebook.com/nilesh.rathod.997408",
    icon: FaFacebook,
    label: "Facebook",
    handle: "Nilesh Rathod",
  },
];

export const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Education", id: "education" },
  { label: "Credentials", id: "credentials" },
  { label: "Contact", id: "contact" },
];

export const ABOUT_DATA = {
  eyebrow: "Engineering Profile",
  title: "About Me",
  subtitle:
    "Focused on clean backend architecture, predictable REST APIs, and responsive user interfaces.",
  summary:
    "I am a 2026 Computer Science & Engineering graduate specializing in Java backend engineering and React-based full-stack development. My work centers on building secure, maintainable web applications backed by Spring Boot, relational schemas, and automated unit tests.",
  objective:
    "Seeking an entry-level Software Engineer or Java Full Stack Developer role where I can contribute production-ready APIs, collaborate across agile teams, and grow in distributed backend architecture.",
  interests: [
    {
      title: "Backend Architecture",
      detail: "Layered MVC services, stateless JWT security, and concurrency-safe transactions.",
    },
    {
      title: "Full-Stack Integration",
      detail: "Connecting RESTful Spring Boot endpoints cleanly to modular React interfaces.",
    },
    {
      title: "Low-Level System Design",
      detail: "Designing reliable domain models, validation flows, and clean exception handling.",
    },
    {
      title: "Automated Quality",
      detail: "Writing unit and integration tests with JUnit 5 and Mockito for predictable releases.",
    },
  ],
  leadership: {
    title: "National Service Scheme (NSS) Volunteer",
    detail:
      "Participated in a 7-day special NSS camp leading community development, cleanliness drives, awareness campaigns, and collaborative college technical events.",
  },
};

export const SKILL_CATEGORIES = [
  {
    id: "backend",
    label: "Backend Development",
    shortLabel: "Backend",
    description: "Server-side Java frameworks, security, ORM persistence, and REST API engineering.",
    skills: [
      {
        name: "Java (Core & Java 8)",
        iconKey: "java",
        note: "Streams, Lambda expressions, OOP design, and JVM fundamentals.",
      },
      {
        name: "Spring Boot",
        iconKey: "springboot",
        note: "Auto-configured REST services, layered architecture, and Spring Boot 3 apps.",
      },
      {
        name: "Spring MVC",
        iconKey: "spring",
        note: "Request routing, controller DTO mapping, and global exception handling.",
      },
      {
        name: "Spring Security",
        iconKey: "security",
        note: "Stateless JWT authentication, password hashing, and role-based access control.",
      },
      {
        name: "Hibernate",
        iconKey: "hibernate",
        note: "ORM entity relationships, pessimistic locking, and transaction management.",
      },
      {
        name: "Spring Data JPA",
        iconKey: "jpa",
        note: "Repository abstractions, pagination, sorting, and custom query methods.",
      },
      {
        name: "JDBC",
        iconKey: "jdbc",
        note: "Direct relational database connectivity and prepared SQL execution.",
      },
      {
        name: "Servlets & JSP",
        iconKey: "servlet",
        note: "Foundational Java web lifecycle, request dispatch, and server rendering.",
      },
      {
        name: "RESTful APIs",
        iconKey: "api",
        note: "Resource-oriented endpoints, HTTP status semantics, and DTO validation.",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend Development",
    shortLabel: "Frontend",
    description: "Modern responsive UI development, client state management, and API consumption.",
    skills: [
      {
        name: "HTML5",
        iconKey: "html",
        note: "Semantic markup, accessible landmarks, and clean document structure.",
      },
      {
        name: "CSS3",
        iconKey: "css",
        note: "Flexbox, Grid layouts, responsive media queries, and GPU transitions.",
      },
      {
        name: "JavaScript (ES6+)",
        iconKey: "javascript",
        note: "Async/await, Promises, modular syntax, and interactive DOM workflows.",
      },
      {
        name: "React.js",
        iconKey: "react",
        note: "Component composition, custom hooks, and single-page UI architecture.",
      },
      {
        name: "Tailwind CSS",
        iconKey: "tailwind",
        note: "Utility-first responsive design systems and dark/light theming.",
      },
      {
        name: "Redux",
        iconKey: "redux",
        note: "Predictable global state management for e-commerce and multi-view UIs.",
      },
      {
        name: "Axios",
        iconKey: "axios",
        note: "HTTP client interceptors, auth headers, and structured API requests.",
      },
      {
        name: "Bootstrap",
        iconKey: "bootstrap",
        note: "Rapid responsive grid prototyping and accessible UI utilities.",
      },
    ],
  },
  {
    id: "database",
    label: "Database",
    shortLabel: "Database",
    description: "Relational schema modeling, query optimization, migrations, and structured data.",
    skills: [
      {
        name: "PostgreSQL",
        iconKey: "postgresql",
        note: "Transactional relational storage paired with Spring Boot and Flyway.",
      },
      {
        name: "MySQL",
        iconKey: "mysql",
        note: "Normalized schemas for desktop and enterprise HR management systems.",
      },
      {
        name: "SQL",
        iconKey: "sql",
        note: "Joins, aggregations, indexing basics, and schema migrations.",
      },
      {
        name: "JSON",
        iconKey: "json",
        note: "Structured REST API payloads and mock API data modeling.",
      },
    ],
  },
  {
    id: "tools",
    label: "Development Tools",
    shortLabel: "Tools",
    description: "Version control, build automation, API inspection, and engineering IDEs.",
    skills: [
      {
        name: "Git",
        iconKey: "git",
        note: "Branching workflows, clean commit history, and collaborative merging.",
      },
      {
        name: "GitHub",
        iconKey: "github",
        note: "Remote repository hosting, documentation, and Vercel CI integration.",
      },
      {
        name: "Maven",
        iconKey: "maven",
        note: "Java dependency management, lifecycle builds, and test execution.",
      },
      {
        name: "Postman",
        iconKey: "postman",
        note: "Endpoint verification, auth header testing, and payload debugging.",
      },
      {
        name: "IntelliJ IDEA",
        iconKey: "intellij",
        note: "Primary IDE for Spring Boot refactoring, debugging, and JUnit runs.",
      },
      {
        name: "VS Code",
        iconKey: "vscode",
        note: "Frontend workspace for React, Vite, ESLint, and Tailwind CSS.",
      },
      {
        name: "Eclipse / NetBeans",
        iconKey: "eclipse",
        note: "Core Java, Swing/AWT desktop applications, and Servlet/JSP projects.",
      },
    ],
  },
  {
    id: "testing",
    label: "Testing & Engineering",
    shortLabel: "Testing & CS",
    description: "Automated verification, core computer science foundations, and clean software design.",
    skills: [
      {
        name: "JUnit 5",
        iconKey: "junit",
        note: "Unit and service-layer test suites validating business invariants.",
      },
      {
        name: "Mockito",
        iconKey: "mockito",
        note: "Isolated dependency mocking for fast, deterministic backend tests.",
      },
      {
        name: "OOP",
        iconKey: "oop",
        note: "Encapsulation, polymorphism, inheritance, and modular interfaces.",
      },
      {
        name: "Data Structures",
        iconKey: "dsa",
        note: "Arrays, maps, lists, trees, and complexity-aware problem solving.",
      },
      {
        name: "Collections Framework",
        iconKey: "collections",
        note: "List, Set, Map implementations, comparators, and thread-safe choices.",
      },
      {
        name: "Exception Handling",
        iconKey: "exception",
        note: "Centralized @ControllerAdvice error payloads and resilient recovery.",
      },
      {
        name: "MVC Architecture",
        iconKey: "mvc",
        note: "Clear separation of controller, service, repository, and DTO layers.",
      },
      {
        name: "DBMS & SDLC",
        iconKey: "dbms",
        note: "Normalization, ACID properties, and structured software delivery.",
      },
    ],
  },
];

export const ARCHITECTURE_FLOW = [
  {
    id: "react",
    step: "01",
    name: "React Frontend",
    tech: "React.js · Tailwind CSS",
    role: "Responsive UI, form validation, and route-aware client state.",
    details:
      "Captures user actions cleanly, manages component state, and renders loading, empty, and error states without full-page reloads.",
    projects: ["Medi-Connect", "PeopleDesk", "EventPulse"],
  },
  {
    id: "api",
    step: "02",
    name: "REST API Client",
    tech: "Axios · JSON · HTTP",
    role: "Typed JSON requests with bearer tokens and structured error handling.",
    details:
      "Dispatches REST requests over HTTPS, attaches JWT authorization headers when authenticated, and normalizes API responses.",
    projects: ["Medi-Connect", "PeopleDesk", "EventPulse"],
  },
  {
    id: "security",
    step: "03",
    name: "Spring Security",
    tech: "Spring Security · JWT",
    role: "Stateless token verification and role-based endpoint protection.",
    details:
      "Intercepts incoming requests through filter chains, validates JWT signatures, and enforces user vs. admin authorization rules.",
    projects: ["Medi-Connect", "EventPulse"],
  },
  {
    id: "springboot",
    step: "04",
    name: "Spring Boot Controller",
    tech: "Spring MVC · Bean Validation",
    role: "Request mapping, DTO validation, and centralized exception handling.",
    details:
      "Exposes clean REST endpoints, validates incoming DTO payloads before business execution, and returns consistent HTTP status codes.",
    projects: ["Medi-Connect", "PeopleDesk", "EventPulse"],
  },
  {
    id: "service",
    step: "05",
    name: "Service Layer",
    tech: "Java 8 / 21 · Business Logic",
    role: "Core workflows, transactional boundaries, and unit-tested rules.",
    details:
      "Coordinates domain invariants such as appointment booking workflows, debounced search pagination, or pessimistic seat locking—verified with JUnit & Mockito.",
    projects: ["Medi-Connect", "PeopleDesk", "EventPulse"],
  },
  {
    id: "jpa",
    step: "06",
    name: "JPA / Hibernate",
    tech: "Spring Data JPA · Hibernate",
    role: "Entity mapping, query derivation, and database concurrency control.",
    details:
      "Translates domain entities into parameterized SQL, handles sorting/pagination, and enforces database locks where concurrent writes compete.",
    projects: ["Medi-Connect", "PeopleDesk", "EventPulse"],
  },
  {
    id: "database",
    step: "07",
    name: "Relational Database",
    tech: "PostgreSQL · MySQL · Flyway",
    role: "ACID-compliant persistence and versioned schema migrations.",
    details:
      "Stores normalized entities with foreign-key integrity and deterministic Flyway schema versioning.",
    projects: ["Medi-Connect", "PeopleDesk", "EventPulse"],
  },
];

export const PROJECTS = [
  {
    id: "medi-connect",
    title: "Medi-Connect – Smart Patient Appointment System",
    shortTitle: "Medi-Connect",
    category: "Full Stack Java",
    featured: true,
    status: "Live Deployed",
    summary:
      "Full-stack healthcare appointment platform featuring Spring Security authentication, booking workflows, JPA/Hibernate persistence, and automated WhatsApp alerts.",
    problem:
      "Manual clinic scheduling leads to missed appointment confirmations, fragmented patient records, and unauthenticated access risks.",
    solution:
      "Built a decoupled Spring Boot + React.js platform with Spring Security protection, RESTful booking endpoints, PostgreSQL persistence, and automated WhatsApp notifications.",
    highlights: [
      "Secure patient authentication powered by Spring Security",
      "End-to-end doctor appointment booking & scheduling workflows",
      "PostgreSQL persistence modeled with Spring Data JPA & Hibernate",
      "Automated WhatsApp notifications for appointment updates",
    ],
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
    caseStudy: {
      architecture: "Decoupled React SPA communicating via REST APIs with a layered Spring Boot backend.",
      database: "PostgreSQL relational schema managed through Hibernate & Spring Data JPA repositories.",
      security: "Spring Security authentication protecting patient booking and record endpoints.",
      engineering: "Split frontend and backend repositories supporting independent deployment on Vercel.",
    },
    github: "https://github.com/nilesh7154/medi_connect_frontend",
    backendGithub: "https://github.com/nilesh7154/medi_connect_backend",
    liveUrl: "https://medi-connect-pms.vercel.app/",
    image: null,
    previewMetrics: ["Spring Security Auth", "PostgreSQL + JPA", "WhatsApp Alerts"],
  },
  {
    id: "peopledesk",
    title: "PeopleDesk – Employee Management System",
    shortTitle: "PeopleDesk (EMS)",
    category: "Full Stack Java",
    featured: true,
    status: "Completed",
    summary:
      "Enterprise HR dashboard built with Spring Boot 3, Java 21, MySQL, and React for full employee & department CRUD, pagination, sorting, and debounced search.",
    problem:
      "Growing HR datasets become slow and error-prone without server-side pagination, strict input validation, and unified API error responses.",
    solution:
      "Engineered a Spring Boot 3 REST backend with DTO validation, centralized exception handling, paginated queries over MySQL, and an interactive React dashboard.",
    highlights: [
      "Full employee and department CRUD workflows",
      "Server-side pagination, multi-column sorting, and debounced search",
      "DTO request validation and centralized exception handling",
      "Backend test suite built with JUnit & Mockito",
    ],
    tech: [
      "Java 21",
      "Spring Boot 3",
      "Spring Data JPA",
      "Hibernate",
      "MySQL",
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Maven",
      "JUnit & Mockito",
    ],
    caseStudy: {
      architecture: "Controller → Service → Repository pattern with clean DTO request/response separation.",
      database: "MySQL persistence using Spring Data JPA Pageable queries and department-employee relationships.",
      security: "Server-side Bean Validation and centralized exception mapping preventing malformed mutations.",
      engineering: "Unit-tested service logic with JUnit and Mockito alongside a responsive Vite + React UI.",
    },
    github: "https://github.com/nilesh7154/EMS",
    liveUrl: null,
    image: null,
    previewMetrics: ["Pagination & Search", "MySQL + Hibernate", "JUnit + Mockito"],
  },
  {
    id: "eventpulse",
    title: "EventPulse – Event Ticket Booking System",
    shortTitle: "EventPulse",
    category: "Full Stack Java",
    featured: true,
    status: "Completed",
    summary:
      "Concurrency-safe ticket reservation system featuring stateless JWT authentication, user/admin portals, pessimistic locking, Flyway migrations, and 97 automated tests.",
    problem:
      "Concurrent ticket purchases can oversell limited event inventory unless database reads and inventory updates are synchronized safely.",
    solution:
      "Implemented pessimistic locking inside Spring Boot 3.5 transactional services over PostgreSQL, paired with Flyway schema migrations, JWT role-based portals, and 97 automated backend & frontend tests.",
    highlights: [
      "Stateless JWT authentication with separate User and Admin portals",
      "Pessimistic locking preventing ticket overbooking under concurrent requests",
      "Versioned PostgreSQL schema migrations using Flyway",
      "97 automated backend & frontend tests across booking workflows",
    ],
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
    caseStudy: {
      architecture: "Role-segmented React frontend backed by Spring Boot 3.5 REST services and transactional booking locks.",
      database: "PostgreSQL managed with Flyway versioned migrations and pessimistic write locks on seat inventory.",
      security: "Stateless JWT filter chain isolating public discovery, user bookings, and admin event management.",
      engineering: "97 automated backend and frontend tests covering booking rules, security, and UI flows.",
    },
    github: "https://github.com/nilesh7154/Event_Ticket_Booking_System",
    liveUrl: null,
    image: "/optimized/eventpulse.webp",
    previewMetrics: ["JWT Role Portals", "Pessimistic Locking", "97 Automated Tests"],
  },
  {
    id: "ecommerce-footwear",
    title: "E-Commerce Footwear Application",
    shortTitle: "Footwear Store",
    category: "Frontend / React",
    featured: false,
    status: "Completed",
    summary:
      "Responsive React storefront with dynamic product catalogs, category and price filtering, Redux cart state management, and JSON Server API integration.",
    problem:
      "Maintaining synchronized cart counts, totals, and filtered catalog views across multiple storefront pages requires centralized predictable state.",
    solution:
      "Built reusable React components backed by Redux store slices and Axios requests to a RESTful JSON Server backend.",
    highlights: [
      "Dynamic product catalog with category and price filtering",
      "Interactive cart quantity updates and live total price calculation",
      "Login and signup user interfaces",
      "Redux state management with Axios data fetching",
    ],
    tech: [
      "React.js",
      "JavaScript (ES6+)",
      "Redux",
      "Axios",
      "HTML5",
      "CSS3",
      "JSON Server",
    ],
    caseStudy: {
      architecture: "Component-driven React storefront powered by Redux global cart & catalog state.",
      database: "JSON Server mock REST API persisting catalog and user session payloads locally.",
      security: "Structured login/signup client flows with form validation.",
      engineering: "Modular hooks and Redux reducers preventing prop drilling across product & cart views.",
    },
    github: "https://github.com/nilesh7154/E-Commerce-Footwear",
    liveUrl: null,
    image: "/optimized/shoeweb.webp",
  },
  {
    id: "ttms",
    title: "Travel & Tourism Management System",
    shortTitle: "TTMS Desktop",
    category: "Core Java & Web",
    featured: false,
    status: "Completed",
    summary:
      "Desktop travel and package management application built using Java Swing/AWT, JDBC connectivity, and MySQL persistence.",
    problem:
      "Managing customer registrations, tour itineraries, and booking details manually makes record lookup slow and error-prone.",
    solution:
      "Developed a modular Java Swing/AWT desktop interface connected via JDBC to a relational MySQL database.",
    highlights: [
      "User authentication and customer profile management",
      "Tour package browsing and itinerary booking workflows",
      "Direct JDBC database operations backed by MySQL",
    ],
    tech: ["Java (Swing, AWT)", "NetBeans", "JDBC", "MySQL"],
    caseStudy: {
      architecture: "Desktop Swing/AWT views connected directly to JDBC data access helpers.",
      database: "MySQL storing user credentials, tour packages, and customer bookings.",
      security: "Authenticated login screen gating management panels.",
      engineering: "Structured Java event listeners and prepared SQL queries in NetBeans.",
    },
    github: "https://github.com/nilesh7154/TTMS",
    liveUrl: null,
    image: "/optimized/ttms.webp",
  },
  {
    id: "portfolio",
    title: "Developer Portfolio Website",
    shortTitle: "Developer Portfolio",
    category: "Frontend / React",
    featured: false,
    status: "Live Deployed",
    summary:
      "Midnight-themed interactive Software Engineer portfolio crafted with React 19, Tailwind CSS, Framer Motion, WebP optimization, and Ctrl+K command navigation.",
    problem:
      "A standard static template struggles to showcase full-stack architecture, case studies, and live developer profiles quickly and accessibly.",
    solution:
      "Engineered a single-source, theme-aware portfolio with spotlight bento cards, interactive architecture visualization, Cmd/Ctrl+K command palette, and live GitHub API integration.",
    highlights: [
      "Midnight Blue + Light theme with persistent preference and zero flash",
      "Ctrl+K / Cmd+K command palette and interactive system architecture diagram",
      "Project case-study modals and live GitHub REST API repository sync",
      "Optimized WebP assets and accessible WCAG-focused navigation",
    ],
    tech: ["React.js", "Tailwind CSS", "Framer Motion", "EmailJS", "Vite"],
    caseStudy: {
      architecture: "Modular React sections backed by a single authoritative portfolioData.js module.",
      database: "Client-side sessionStorage caching for GitHub API responses and theme persistence.",
      security: "Honeypot spam protection and env-backed EmailJS delivery without hardcoded keys.",
      engineering: "WebP image pipeline, reduced-motion compliance, and manual vendor chunk splitting.",
    },
    github: "https://github.com/nilesh7154/Nilesh-Port",
    liveUrl: "https://nilesh-port.vercel.app/",
    image: "/optimized/port.webp",
  },
  {
    id: "snake-game",
    title: "Classic Snake Game",
    shortTitle: "Snake Game",
    category: "Core Java & Web",
    featured: false,
    status: "Completed",
    summary:
      "Browser-based arcade Snake game built with vanilla HTML5, CSS3, and JavaScript featuring smooth game loops, collision detection, and real-time score tracking.",
    problem:
      "Building responsive real-time grid movement and collision checks in vanilla JavaScript requires deterministic timing and clean DOM updates.",
    solution:
      "Implemented keyboard event handling, boundary/self collision logic, and live score updates with zero external dependencies.",
    highlights: [
      "Real-time keyboard directional controls and smooth movement loop",
      "Accurate food spawning, growth, and collision detection",
      "Live score counter using pure DOM manipulation",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "DOM Manipulation"],
    caseStudy: {
      architecture: "Event-driven vanilla JavaScript game loop over a grid board.",
      database: "In-memory game state and score tracking.",
      security: "Pure client-side static execution.",
      engineering: "Clean DOM rendering and input debouncing to prevent accidental reverse-turn collisions.",
    },
    github: "https://github.com/nilesh7154/JS-Game",
    liveUrl: null,
    image: "/optimized/snakeg.webp",
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: "sumerix-global",
    role: "Java Programming Virtual Intern",
    organization: "Sumerix Global",
    type: "Virtual Internship",
    duration: "2025",
    location: "Remote",
    responsibilities: [
      "Built modular Core Java applications applying Object-Oriented Programming principles.",
      "Implemented data handling workflows using the Java Collections Framework and structured Exception Handling.",
      "Practiced clean code structuring, debugging, and problem-solving on core Java assignments.",
    ],
    technologies: ["Core Java", "OOP", "Collections Framework", "Exception Handling"],
    credentialNote: "Virtual Internship Program",
  },
  {
    id: "net-tech-india",
    role: "Full Stack Java Development Trainee",
    organization: "Net-Tech India, Thane",
    type: "Technical Training",
    duration: null,
    location: "Thane, Maharashtra",
    responsibilities: [
      "Completed structured full-stack Java training spanning Core & Advanced Java, Spring Boot, Hibernate, and Spring Data JPA.",
      "Designed and tested RESTful APIs with CRUD persistence, SQL databases, and Postman verification.",
      "Developed responsive React.js and Tailwind CSS frontend modules integrated with backend endpoints using Git & GitHub.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Hibernate / JPA",
      "REST APIs",
      "React.js",
      "Tailwind CSS",
      "SQL",
      "Git",
      "Postman",
    ],
    credentialNote: "Web Design · React.js Developer · Java Full Stack",
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: "be-cse",
    level: "B.E. · Engineering Degree",
    degree: "Bachelor of Engineering (B.E.) in Computer Science & Engineering",
    stream: "Computer Science & Engineering",
    institute: "Shri Jaykumar Rawal Institute of Technology, Dondaicha",
    university:
      "Kavayitri Bahinabai Chaudhari North Maharashtra University (KBCNMU), Jalgaon",
    duration: "2022 – 2026",
    score: "8.01 / 10.00 CGPA",
    subScore: "74.70%",
    priority: true,
    highlights:
      "Graduated in 2026 with strong grounding in Core Java, Object-Oriented Programming (OOP), Data Structures, DBMS, Software Engineering, Computer Networks, and Full-Stack Web Development.",
  },
  {
    id: "hsc",
    level: "12th · HSC",
    degree: "Higher Secondary Certificate (12th / HSC – Class XII)",
    stream: "Science Stream",
    institute: "AGRG Junior Science College, Shendurni, Jalgaon",
    university:
      "Maharashtra State Board of Secondary and Higher Secondary Education",
    duration: "2021 – 2022",
    score: "77.33%",
    subScore: "Class XII",
    priority: false,
    highlights:
      "Completed 12th (HSC) in the Science stream from Shendurni, Jalgaon under the Maharashtra State Board.",
  },
  {
    id: "ssc",
    level: "10th · SSC",
    degree: "Secondary School Certificate (10th / SSC – Class X)",
    stream: "Secondary Education",
    institute: "K.S. Pawar School, Varsade, Pachora, Jalgaon",
    university:
      "Maharashtra State Board of Secondary and Higher Secondary Education",
    duration: "2019 – 2020",
    score: "85.40%",
    subScore: "Class X",
    priority: false,
    highlights:
      "Completed 10th (SSC) secondary schooling at Varsade, Pachora, Jalgaon under the Maharashtra State Board.",
  },
];

export const CERTIFICATIONS = [
  {
    id: "scaler-lld",
    title: "Low-Level Design of Payment Apps",
    issuer: "Scaler Masterclass",
    date: "17 Dec 2026",
    category: "System Design",
    description:
      "Masterclass covering scalable payment workflow architecture, state transitions, low-level entity modeling, and transaction reliability.",
    verifyUrl: "https://moonshot.scaler.com/s/sl/pw35Bmruzj",
    image: "/optimized/scaler-cert.webp",
  },
  {
    id: "hackerrank-sql",
    title: "SQL (Basic) Skill Certification",
    issuer: "HackerRank",
    date: "01 Dec 2026 · Score 100%",
    category: "Database",
    description:
      "Verified assessment covering SQL queries, relational schemas, joins, filtering, and aggregation functions with a 100% score.",
    verifyUrl: "https://www.hackerrank.com/certificates/f89c370095ea",
    image: null,
  },
];

export const HACKERRANK_PROFILE = {
  username: "rathodnilesh7154",
  url: PROFILE.hackerrankUrl,
  badges: [
    { name: "Java", stars: 5, level: "Gold · Level 3", points: "253 pts", solved: "27 solved" },
    { name: "SQL", stars: 2, level: "Bronze · Level 1", points: "180 pts", solved: "15 solved" },
    { name: "React", stars: 1, level: "Bronze · Level 1", points: "120 pts", solved: "Frontend" },
    { name: "30 Days of Code", stars: 1, level: "Tutorial", points: "3 solved", solved: "Daily Practice" },
  ],
};

export const GITHUB_FALLBACK = {
  username: PROFILE.githubUsername,
  url: PROFILE.githubUrl,
  publicRepos: 19,
  topRepos: [
    {
      name: "medi_connect_backend",
      language: "Java",
      description: "Spring Boot healthcare appointment REST API with Spring Security and JPA.",
      html_url: "https://github.com/nilesh7154/medi_connect_backend",
    },
    {
      name: "Event_Ticket_Booking_System",
      language: "Java",
      description: "EventPulse ticketing platform with JWT, Flyway, pessimistic locking & 97 tests.",
      html_url: "https://github.com/nilesh7154/Event_Ticket_Booking_System",
    },
    {
      name: "EMS",
      language: "Java",
      description: "PeopleDesk Employee Management System in Spring Boot 3, MySQL & React.",
      html_url: "https://github.com/nilesh7154/EMS",
    },
    {
      name: "medi_connect_frontend",
      language: "JavaScript",
      description: "Responsive React.js + Tailwind CSS patient & doctor appointment UI.",
      html_url: "https://github.com/nilesh7154/medi_connect_frontend",
    },
    {
      name: "Java-Full-Stack-interview-preparation-notes",
      language: "Java",
      description: "Structured Core Java, Spring Boot, Hibernate, and SQL revision notes.",
      html_url: "https://github.com/nilesh7154/Java-Full-Stack-interview-preparation-notes",
    },
  ],
};
