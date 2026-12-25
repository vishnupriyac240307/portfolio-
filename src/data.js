import aiStudyPlannerShot from "./assets/projects/ai-study-planner.webp";
import careerIqShot from "./assets/projects/career-iq.webp";
import csdaCalculatorShot from "./assets/projects/csda-cgpa-calculator.webp";
import miniEcommerceCartShot from "./assets/projects/mini-ecommerce-cart.webp";
import resumeIqShot from "./assets/projects/resume-iq.webp";
import skillverseShot from "./assets/projects/skillverse.webp";

export const profile = {
  name: "Vishnu Priya Chinnasamy",
  firstName: "VISHNU PRIYA",
  lastName: "CHINNASAMY",
  shortName: "VISHNU PRIYA",
  role: "Software Developer & Data Analyst",
  dynamicTitles: [
    "Software Developer",
    "Data Analyst",
    "AI & ML Builder",
    "Creative Technologist"
  ],
  tagline:
    "Final-year B.Sc. Computer Science with Data Analytics student building responsive web applications, AI-driven projects, and practical data solutions.",
  editorialStatement:
    "Engineering software with clarity, and uncovering meaning in data.",
  location: "Coimbatore, Tamil Nadu, India",
  email: "vishnupriya.c.240307@gmail.com",
  linkedin: "https://www.linkedin.com/in/vishnupriyachinnasamy",
  github: "https://github.com/vishnupriyac240307",
  resumeUrl: "/Vishnu_Priya_Chinnasamy_Resume.pdf",
  availability: "Open to internships and entry-level roles",
  formspreeId: "mzdnkndn"
};

export const doors = [
  {
    id: "developer",
    number: "01",
    label: "DEVELOPER",
    subtitle: "Full-Stack Web & Systems Engineering",
    targetSection: "development",
    tone: "navy",
    accent: "#2E6BFF",
    roomTagline: "FROM INTERFACE ARCHITECTURE TO PYTHON & FLASK BACKENDS",
    highlights: [
      "Responsive single-page web applications in React, Vite & JavaScript",
      "RESTful APIs and ML-serving backends with Flask & Node.js",
      "Real-time computer vision pipelines using Python, OpenCV & dlib",
      "Relational & document databases across MySQL, SQLite & MongoDB",
      "Clean component architecture, Local Storage & Git/GitHub workflows"
    ],
    featuredIds: ["ai-career-readiness", "skillverse", "resume-iq", "ai-study-planner"]
  },
  {
    id: "data-analyst",
    number: "02",
    label: "DATA ANALYST",
    subtitle: "Analytics, BI & Machine Learning",
    targetSection: "analytics",
    tone: "lavender",
    accent: "#8B7AE8",
    roomTagline: "TURNING RAW TELEMETRY & DATASETS INTO DECISIONS",
    highlights: [
      "Interactive BI reporting and data modeling in Power BI & MS Excel",
      "Structured querying, inventory tracking & reporting with SQL",
      "Predictive modeling & feature analysis with Pandas, NumPy & scikit-learn",
      "Sensor anomaly detection for industrial IoT operational telemetry",
      "Deloitte Data Analytics & Business Analytics certified foundations"
    ],
    featuredIds: ["industrial-monitoring", "production-inventory", "ai-career-readiness", "resume-iq"]
  },
  {
    id: "creative-projects",
    number: "03",
    label: "CREATIVE PROJECTS",
    subtitle: "AI, Computer Vision & Interactive Builds",
    targetSection: "projects",
    tone: "charcoal",
    accent: "#A8B0C2",
    roomTagline: "NINE GENUINE BUILDS ACROSS AI, DATA, VISION & WEB",
    highlights: [
      "Department-wide CSDA SGPA & CGPA Calculator built for B.Sc. CSDA students",
      "SkillVerse learning & skill passport platform with role-based auth",
      "ResumeIQ & CareerIQ with ML & NLP scoring",
      "AI Study Planner (Netlify) & Mini E-Commerce Cart (Vercel) deployed live",
      "Driver Drowsiness Detection & Garment Manufacturing SQL capstone"
    ],
    featuredIds: [
      "ai-career-readiness",
      "skillverse",
      "csda-cgpa-calculator",
      "resume-iq"
    ]
  },
  {
    id: "about-me",
    number: "04",
    label: "ABOUT ME",
    subtitle: "Story, Academics, Research & Credentials",
    targetSection: "about",
    tone: "beige",
    accent: "#C4B8A5",
    roomTagline: "COIMBATORE · KPR COLLEGE · IEEE STUDENT MEMBER",
    highlights: [
      "90.5% aggregate in B.Sc. Computer Science with Data Analytics",
      "React App Development Intern at Naan Mudhalvan (2026)",
      "4 Scholarly Publications including 2026 IARJSET Paper & Ch. 15 Book Chapter",
      "IEEE Student Member (#102580888) & ICSI Commerce Olympiad South Zone Rank 1",
      "14 Verified Certifications across Cloud, AI, Data Analytics & MERN"
    ],
    featuredIds: []
  }
];

export const journeyChapters = [
  {
    year: "2026",
    period: "2026",
    badge: "Internship",
    title: "React App Development Intern",
    institution: "Naan Mudhalvan",
    metric: "Verified",
    description:
      "Completed hands-on front-end software development training, building modular React applications with state management and responsive CSS.",
    highlights: [
      "Developed modular and responsive front-end web applications using React.js, JavaScript, and modern CSS.",
      "Implemented state management, component hierarchies, and interactive UI features.",
      "Collaborated on practical coding assignments, code reviews, and modern front-end best practices.",
      "Earned verified Naan Mudhalvan internship credential."
    ],
    tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Vite", "Git"]
  },
  {
    year: "2026",
    period: "2024 – Present",
    badge: "Practical Experience",
    title: "Web Application & Data Project Development",
    institution: "Academic and Independent Projects",
    metric: "9 Builds",
    description:
      "Built responsive web applications using React.js, JavaScript, HTML, CSS, and Vite; developed computer-vision and monitoring solutions in Python & OpenCV; designed modules for inventory, production tracking, analytics, and automated reporting.",
    highlights: [
      "Built responsive web applications using React.js, JavaScript, HTML, CSS, and Vite.",
      "Developed computer-vision and monitoring solutions using Python, OpenCV, and real-time data.",
      "Designed project modules for inventory, production tracking, analytics, and reporting.",
      "Used GitHub for version control, project documentation, and deployment workflows."
    ],
    tech: ["React.js", "Python", "JavaScript", "SQL", "OpenCV", "GitHub"]
  },
  {
    year: "2025",
    period: "2024 – Present",
    badge: "Undergraduate Degree",
    title: "B.Sc. Computer Science with Data Analytics",
    institution: "KPR College of Arts, Science and Research, Coimbatore",
    metric: "90.5%",
    description:
      "Focused on programming, database fundamentals, analytics, software development, and data visualization. Awarded Certificate of Proficiency as Highest Academic Performer in B.Sc. CSDA.",
    tech: ["Python", "SQL", "Power BI", "DBMS", "Data Structures"]
  },
  {
    year: "2024",
    period: "2024",
    badge: "Higher Secondary & Research",
    title: "Class XII (CBSE) & Research Publications",
    institution: "The NGP School · ICBAIC'24 · Blue Ava Ford Publications",
    metric: "90.2%",
    description:
      "Built a strong foundation in commerce, analytical thinking, mathematics, and technology while authoring research on Generative AI in analytics and Cybersecurity in the quantum era.",
    tech: ["Analytics", "Generative AI", "Cybersecurity", "Mathematics"]
  },
  {
    year: "2022",
    period: "2022",
    badge: "Secondary Foundation",
    title: "Class X (CBSE)",
    institution: "The NGP School",
    metric: "91.2%",
    description:
      "Developed strong academic discipline, structured reasoning, and early problem-solving foundations.",
    tech: ["Problem Solving", "Academic Excellence"]
  }
];

export const education = [
  {
    period: "2024 – Present",
    title: "B.Sc. Computer Science with Data Analytics",
    institution: "KPR College of Arts, Science and Research, Coimbatore",
    score: "90.5%",
    description:
      "Focused on programming, database fundamentals, analytics, software development, and data visualization."
  },
  {
    period: "2024",
    title: "Class XII (CBSE)",
    institution: "The NGP School",
    score: "90.2%",
    description:
      "Built a strong foundation in commerce, analytical thinking, mathematics, and technology."
  },
  {
    period: "2022",
    title: "Class X (CBSE)",
    institution: "The NGP School",
    score: "91.2%",
    description:
      "Developed strong academic discipline and problem-solving skills."
  }
];

export const experience = [
  {
    badge: "Internship",
    title: "React App Development Intern",
    company: "Naan Mudhalvan",
    period: "2026",
    bullets: [
      "Developed modular and responsive front-end web applications using React.js, JavaScript, and modern CSS.",
      "Implemented state management, component hierarchies, and interactive UI features.",
      "Collaborated on practical coding assignments, code reviews, and modern front-end best practices.",
      "Completed hands-on software development training and earned verified internship credential."
    ],
    tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Vite", "Git"]
  },
  {
    badge: "Practical Experience",
    title: "Web Application & Data Project Development",
    company: "Academic and Independent Projects",
    period: "2024 – Present",
    bullets: [
      "Built responsive web applications using React.js, JavaScript, HTML, CSS, and Vite.",
      "Developed computer-vision and monitoring solutions using Python, OpenCV, and real-time data.",
      "Designed project modules for inventory, production tracking, analytics, and reporting.",
      "Used GitHub for version control, project documentation, and deployment workflows."
    ],
    tech: ["React.js", "Python", "JavaScript", "SQL", "OpenCV", "GitHub"]
  }
];

export const projects = [
  {
    id: "ai-career-readiness",
    category: "AI & MACHINE LEARNING",
    domain: "fullstack-ml",
    title: "CareerIQ",
    subtitle: "AI Career Readiness & Skill Gap Platform",
    year: "2026",
    layout: "lead",
    visualType: "screenshot",
    screenshot: careerIqShot,
    screenshotAlt:
      "Live CareerIQ dashboard preview from ai-career-readiness-analyzer.vercel.app",
    description:
      "A full-stack AI and machine-learning application that analyses a student's technical skills, academic profile, projects, internships, certifications, communication ability, problem-solving skills, and career interests. It predicts suitable technology roles, calculates career-readiness scores, identifies missing skills, and generates a personalised learning roadmap.",
    features: [
      "Machine-learning-based career role prediction",
      "Top three matching technology roles",
      "Placement readiness score calculation",
      "Technical, academic, project and profile sub-scores",
      "Personalised skill-gap identification",
      "Learning roadmap and project recommendations",
      "Strength and improvement analysis",
      "Downloadable career readiness report",
      "Interactive responsive results dashboard",
      "Demo profiles and input validation"
    ],
    tech: [
      "React",
      "Vite",
      "JavaScript",
      "Python",
      "Flask",
      "REST API",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Random Forest"
    ],
    github: "https://github.com/vishnupriyac240307/ai-career-readiness-analyzer",
    demo: "https://ai-career-readiness-analyzer.vercel.app/",
    caseStudy: {
      problem:
        "Students often lack a structured way to measure placement readiness across academics, skills, projects, and internships against target tech roles.",
      architecture:
        "React + Vite dashboard paired with a Python/Flask REST API running Pandas, NumPy, and a scikit-learn Random Forest classifier.",
      outcome:
        "Predicts top 3 matching roles, computes sub-score readiness metrics, pinpoints missing skills, and generates an exportable learning roadmap."
    }
  },
  {
    id: "ai-study-planner",
    category: "AI PRODUCTIVITY",
    domain: "frontend",
    title: "AI Study Planner",
    subtitle: "Smart Personalized Study Scheduling Platform",
    year: "2026",
    layout: "magazine",
    visualType: "screenshot",
    screenshot: aiStudyPlannerShot,
    screenshotAlt: "Live interface of Vishnu Priya's AI Study Planner web application",
    description:
      "An intelligent study planning web application that generates personalized daily study schedules based on subjects, syllabus topics, exam dates, priorities, difficulty levels, and available study hours. It automatically creates balanced study, revision, and practice sessions to help students prepare efficiently.",
    features: [
      "Personalized study schedule generation",
      "Subject and syllabus management",
      "Priority and difficulty-based scheduling",
      "Automatic revision and practice sessions",
      "Progress tracking dashboard",
      "CSV export and print-ready plans",
      "Dark mode support",
      "Local Storage persistence"
    ],
    tech: [
      "React",
      "Vite",
      "JavaScript",
      "date-fns",
      "React Icons",
      "CSS3",
      "Local Storage"
    ],
    github: "https://github.com/vishnupriyac240307/ai-study-planner",
    demo: "https://ai-int-study-planner.netlify.app/",
    caseStudy: {
      problem:
        "Manual exam timetables rarely balance subject difficulty, priorities, and revision intervals when deadlines overlap.",
      architecture:
        "Client-side React + Vite scheduler built with date-fns date calculations, priority weighting, dark/light themes, and Local Storage persistence.",
      outcome:
        "Generates daily study, revision, and practice blocks automatically with CSV export and print-ready study plans."
    }
  },
  {
    id: "mini-ecommerce-cart",
    category: "REACT APPLICATION",
    domain: "frontend",
    title: "Mini E-Commerce Cart System",
    subtitle: "LUMINA Atelier · Curated Objects & Apparel Storefront",
    year: "2025",
    layout: "magazine",
    visualType: "screenshot",
    screenshot: miniEcommerceCartShot,
    screenshotAlt:
      "Live LUMINA Atelier storefront preview from mini-ecommerce-cart-three.vercel.app",
    description:
      "A responsive React shopping application (LUMINA Atelier) with curated collection browsing, category tabs, search & sort controls, wishlist saving, dynamic bag/cart state, promo code support, order tracking, dark mode, and Local Storage persistence.",
    features: [
      "Category filters, search & price sorting across curated items",
      "Dynamic shopping bag, wishlist state & order summary",
      "Light & dark storefront theme toggle with Local Storage state",
      "Deployed live on Vercel at mini-ecommerce-cart-three.vercel.app"
    ],
    tech: ["React.js", "Vite", "JavaScript", "CSS3", "React Router"],
    github:
      "https://github.com/vishnupriyac240307/mini-ecommerce-cart",
    demo: "https://mini-ecommerce-cart-three.vercel.app/",
    caseStudy: {
      problem:
        "Single-page storefronts need snappy filter, wishlist, and cart state transitions without page reloads or lost selections.",
      architecture:
        "React + React Router SPA structuring catalog search, category sorting, promo code validation, and Local Storage cart hydration.",
      outcome:
        "Delivers a full browse-to-checkout storefront experience deployed live on Vercel with persistent bag and wishlist state."
    }
  },
  {
    id: "csda-cgpa-calculator",
    category: "DEPARTMENT CONTRIBUTION · FULL-STACK",
    domain: "frontend",
    title: "CSDA SGPA & CGPA Calculator",
    subtitle: "Department Academic Portal for B.Sc. CSDA",
    year: "2026",
    layout: "gallery",
    visualType: "screenshot",
    screenshot: csdaCalculatorShot,
    screenshotAlt: "Live interface of Vishnu Priya's CSDA SGPA & CGPA Calculator department portal",
    description:
      "A full-stack academic web application built as a contribution to the B.Sc. Computer Science with Data Analytics (CSDA) department—enabling credit-weighted SGPA & CGPA tracking, 6-semester coursework management, What-If simulation, and printable A4 transcripts.",
    features: [
      "Credit-weighted SGPA & cumulative CGPA engine",
      "Configurable 6-semester CSDA curriculum & marks entry",
      "What-If CGPA simulator separated from saved records",
      "Student authentication & isolated records in MongoDB Atlas",
      "Debounced auto-save with sync status indicators",
      "Printable A4 academic transcript export"
    ],
    tech: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "JWT Auth"
    ],
    github: "https://github.com/vishnupriyac240307/csda-sgpa-cgpa-calculator",
    caseStudy: {
      problem:
        "B.Sc. CSDA students needed an accurate department-specific tool for credit-weighted SGPA/CGPA calculations and what-if planning.",
      architecture:
        "React 18 + TypeScript + Tailwind frontend backed by Node.js/Express REST endpoints, JWT authentication, and MongoDB Atlas.",
      outcome:
        "Isolates saved student academic histories across 6 semesters while keeping What-If GPA simulation and printable A4 transcripts separate."
    }
  },
  {
    id: "resume-iq",
    category: "AI & MACHINE LEARNING",
    domain: "fullstack-ml",
    title: "ResumeIQ",
    subtitle: "Intelligent Resume Analysis & Job Matching Platform",
    year: "2026",
    layout: "gallery",
    visualType: "screenshot",
    screenshot: resumeIqShot,
    screenshotAlt:
      "Live ResumeIQ Career Workspace interface from ai-resume-analyser-green-seven.vercel.app",
    description:
      "A web-based resume analysis application that evaluates uploaded resumes, extracts relevant information, identifies skills and keywords, scores job-description fit, and surfaces actionable feedback.",
    features: [
      "Resume upload and parsing",
      "Automated resume analysis",
      "Resume scoring and feedback",
      "Skills and keyword identification",
      "Job description matching",
      "Interactive analysis results"
    ],
    tech: ["Python", "Flask", "Machine Learning", "NLP", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/vishnupriyac240307/AI-Resume-Analyzer",
    demo: "https://ai-resume-analyser-green-seven.vercel.app/",
    caseStudy: {
      problem:
        "Applicants struggle to see which skills and keywords are missing before submitting resumes to specific job descriptions.",
      architecture:
        "Python & Flask backend performing NLP text extraction, skill matching, and scoring paired with a web workspace UI.",
      outcome:
        "Outputs role alignment scores, extracted keywords, and actionable improvement feedback in an interactive analysis dashboard."
    }
  },
  {
    id: "skillverse",
    category: "WEB DEVELOPMENT · LEARNING PLATFORM",
    domain: "frontend",
    title: "SkillVerse",
    subtitle: "Interactive Skill Development & Learning Platform",
    year: "2026",
    layout: "magazine",
    visualType: "screenshot",
    screenshot: skillverseShot,
    screenshotAlt:
      "Live SkillVerse interactive skill development platform preview from skillverse-chi-pied.vercel.app",
    description:
      "A modern learning platform designed to help users explore, develop, and strengthen their skills through an engaging digital experience. SkillVerse provides a centralized platform for learners to access learning opportunities, enhance their knowledge, and support their personal and professional growth.",
    features: [
      "Role-based authentication & learner login flow",
      "Centralized skill passport & categorized progress tracking",
      "Verification updates, certifications & project showcase",
      "Responsive UI built for personal and professional growth"
    ],
    tech: [
      "Web Development",
      "JavaScript",
      "Responsive UI",
      "Learning Platform",
      "Authentication"
    ],
    github: "https://github.com/vishnupriyac240307/skillverse",
    demo: "https://skillverse-chi-pied.vercel.app/login",
    caseStudy: {
      problem:
        "Learners and departments need a centralized workspace to organize skills, verification milestones, and learning growth.",
      architecture:
        "Responsive JavaScript web application implementing role-based authentication views, digital skill passport records, and categorized tracking.",
      outcome:
        "Connects learners with verified skill records, certificates, and project portfolios in a clean multi-role interface."
    }
  },
  {
    id: "driver-drowsiness",
    category: "COMPUTER VISION",
    domain: "vision",
    title: "Driver Drowsiness Detection System",
    subtitle: "Real-Time Safety Monitoring",
    year: "2025",
    layout: "gallery",
    visualType: "vision-schematic",
    description:
      "A computer-vision system that monitors eye closure and facial landmarks in real time to detect driver fatigue and trigger timely safety alerts, helping reduce accident risks.",
    features: [
      "Real-time eye and face monitoring",
      "Facial landmark detection",
      "Fatigue alert mechanism",
      "Live image processing"
    ],
    tech: ["Python", "OpenCV", "dlib"],
    caseStudy: {
      problem:
        "Driver fatigue can escalate within seconds, requiring low-latency visual monitoring without external cloud round-trips.",
      architecture:
        "Local Python pipeline capturing live webcam frames via OpenCV and computing eye-closure ratios from dlib facial landmarks.",
      outcome:
        "Detects prolonged eye closure in real time and triggers immediate fatigue safety alerts."
    }
  },
  {
    id: "industrial-monitoring",
    category: "INDUSTRIAL ANALYTICS",
    domain: "analytics",
    title: "Industrial Monitoring System",
    subtitle: "IoT-Based Anomaly Detection",
    year: "2025",
    layout: "gallery",
    visualType: "iot-schematic",
    description:
      "An IoT-based industrial monitoring solution that collects and analyzes sensor data in real time, applies anomaly detection to surface abnormal patterns, and supports early operational warnings.",
    features: [
      "Sensor-data collection",
      "Real-time parameter monitoring",
      "Anomaly detection",
      "Early warning support"
    ],
    tech: ["IoT", "Python", "Data Monitoring"],
    caseStudy: {
      problem:
        "Continuous industrial equipment telemetry hides early fault signals inside noisy sensor readings until breakdowns occur.",
      architecture:
        "Python telemetry ingestion and monitoring script evaluating incoming sensor parameters for threshold and pattern anomalies.",
      outcome:
        "Flags abnormal operating spikes early to support proactive operational warnings."
    }
  },
  {
    id: "production-inventory",
    category: "ONGOING CAPSTONE",
    domain: "database",
    title: "Real-Time Production & Inventory Management",
    subtitle: "Garment Manufacturing System",
    year: "2026",
    layout: "gallery",
    visualType: "inventory-schematic",
    description:
      "An ongoing database-driven system for garment manufacturing that unifies production monitoring, raw-material tracking, stock control, production analytics, and automated reporting.",
    features: [
      "Production tracking",
      "Raw-material management",
      "Inventory analytics",
      "Automated reporting"
    ],
    tech: ["Python", "SQL", "HTML", "CSS", "JavaScript"],
    caseStudy: {
      problem:
        "Garment manufacturing floors lose visibility when raw-material stock, work-in-progress production, and reporting sit in separate sheets.",
      architecture:
        "Relational SQL inventory and production schema connected to Python reporting logic and a web HTML/CSS/JS operational interface.",
      outcome:
        "Unifies raw-material tracking, stage-by-stage production monitoring, and automated operational summaries."
    }
  }
];

export const developmentPillars = [
  {
    id: "languages",
    label: "Programming Languages",
    summary: "Core algorithmic, scripting, and object-oriented programming foundations.",
    items: [
      { name: "Python", usedIn: ["CareerIQ", "Driver Drowsiness Detection", "Industrial Monitoring", "Production & Inventory"] },
      { name: "JavaScript", usedIn: ["SkillVerse", "AI Study Planner", "Mini E-Commerce Cart", "CareerIQ"] },
      { name: "Java", usedIn: ["OOP & Core CS"] },
      { name: "C", usedIn: ["Core CS & Foundations"] },
      { name: "C++", usedIn: ["Data Structures & Algorithms"] }
    ]
  },
  {
    id: "frontend",
    label: "Frontend Engineering",
    summary: "Component-driven interfaces, client-side routing, responsive CSS architecture, and fast Vite tooling.",
    items: [
      { name: "React", usedIn: ["AI Study Planner", "CareerIQ", "Mini E-Commerce Cart"] },
      { name: "HTML5", usedIn: ["Production & Inventory", "Web Applications"] },
      { name: "CSS3", usedIn: ["AI Study Planner", "Mini E-Commerce Cart", "Production & Inventory"] },
      { name: "Tailwind CSS", usedIn: ["Responsive UI Systems"] },
      { name: "Bootstrap", usedIn: ["Rapid Layout Prototyping"] },
      { name: "Vite", usedIn: ["AI Study Planner", "CareerIQ", "Mini E-Commerce Cart"] },
      { name: "React Router", usedIn: ["Mini E-Commerce Cart"] }
    ]
  },
  {
    id: "backend",
    label: "Backend & Vision APIs",
    summary: "REST API design, machine learning model serving, and real-time computer vision pipelines.",
    items: [
      { name: "Flask", usedIn: ["CareerIQ"] },
      { name: "Node.js", usedIn: ["Backend Runtime & Tooling"] },
      { name: "Express.js", usedIn: ["REST API Routing"] },
      { name: "REST APIs", usedIn: ["CareerIQ"] },
      { name: "OpenCV", usedIn: ["Driver Drowsiness Detection"] },
      { name: "dlib", usedIn: ["Driver Drowsiness Detection"] }
    ]
  },
  {
    id: "databases",
    label: "Databases & CS Tools",
    summary: "Relational schema design, operational reporting queries, version control, and CS fundamentals.",
    items: [
      { name: "MySQL", usedIn: ["Database Engineering"] },
      { name: "SQLite", usedIn: ["Lightweight Persistence"] },
      { name: "MongoDB", usedIn: ["Document Data Modeling"] },
      { name: "SQL", usedIn: ["Production & Inventory"] },
      { name: "DBMS", usedIn: ["B.Sc. CSDA Core"] },
      { name: "Data Structures & Algorithms", usedIn: ["Core CS"] },
      { name: "OOP Concepts", usedIn: ["Java / Python / C++"] },
      { name: "Git / GitHub", usedIn: ["All Repositories"] }
    ]
  }
];

export const analyticsStack = [
  { name: "Python", role: "Data Processing & Modeling" },
  { name: "SQL", role: "Relational Querying & Inventory Analytics" },
  { name: "Power BI", role: "Interactive BI Dashboards" },
  { name: "MS Excel", role: "Business Analytics & Reporting" },
  { name: "Pandas", role: "Tabular Data Manipulation" },
  { name: "NumPy", role: "Numerical Vector Computation" },
  { name: "scikit-learn", role: "Random Forest Role Prediction" },
  { name: "Data Analysis", role: "Exploratory Pattern Discovery" },
  { name: "Data Visualization", role: "Clear Decision Storytelling" },
  { name: "Data Interpretation", role: "Actionable Operational Insights" }
];

export const skillCategories = [
  {
    id: "programming",
    title: "Programming",
    description: "Multi-paradigm problem solving across scripting, OOP, and systems code.",
    skills: ["Python", "Java", "JavaScript", "C", "C++"]
  },
  {
    id: "analytics",
    title: "Data Analytics",
    description: "From spreadsheet diagnostics and SQL queries to BI dashboards and ML scoring.",
    skills: [
      "Power BI",
      "MS Excel",
      "Data Analysis",
      "Data Visualization",
      "Data Interpretation",
      "Pandas",
      "NumPy",
      "scikit-learn"
    ]
  },
  {
    id: "web",
    title: "Web Development",
    description: "End-to-end web interfaces, state management, and RESTful backend APIs.",
    skills: [
      "React",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Node.js",
      "Express.js",
      "Flask",
      "REST APIs"
    ]
  },
  {
    id: "databases",
    title: "Databases",
    description: "Structured and document storage systems backed by core DBMS principles.",
    skills: ["MySQL", "SQLite", "MongoDB", "SQL Fundamentals", "DBMS"]
  },
  {
    id: "tools",
    title: "Tools and Platforms",
    description: "Computer vision libraries, build tooling, version control, and CS foundations.",
    skills: [
      "Git / GitHub",
      "Vite",
      "OpenCV",
      "Data Structures & Algorithms",
      "OOP Concepts",
      "Local Storage"
    ]
  }
];

export const publications = [
  {
    type: "Research Publication",
    featured: true,
    title: "Geospatial Machine Learning for Urban Heat Island Detection and Forecasting",
    organization: "IARJSET · Vol. 13, Issue 11",
    year: "2026",
    publishedDate: "November 2026",
    doi: "10.17148/IARJSET.2026.131131",
    paperFile: "/certificates/geospatial-ml-uhi-paper-iarjset.pdf",
    paperExternalUrl: "https://iarjset.com/wp-content/uploads/2026/11/IARJSET131131-GEOSPATIAL.pdf",
    issn: "Online 2393-8021 · Print 2394-1588",
    impactFactor: "8.311",
    file: "/certificates/geospatial-ml-uhi-iarjset.pdf",
    description:
      "Peer-reviewed research paper applying geospatial machine learning models to detect, map, and forecast Urban Heat Island (UHI) intensity, published in the International Advanced Research Journal in Science, Engineering and Technology.",
    areas: [
      "Geospatial ML",
      "Urban Heat Island",
      "Predictive Forecasting",
      "Spatial Analytics"
    ]
  },
  {
    type: "Published Book Chapter",
    chapterFeatured: true,
    chapterNumber: "15",
    title: "Quantum Computing and Future Data Centres",
    bookTitle:
      "Hyper Scale AI Data Centres: Intelligent Infrastructure, Sustainable Computing, and the Future of Agentic AI",
    author: "Vishnu Priya Chinnasamy",
    institution: "KPR College of Arts Science and Research, Coimbatore",
    organization: "Shinemax International Publications",
    edition: "First Edition",
    year: "2026",
    isbn: "978-81-69041-64-5",
    hasDetailsModal: true,
    description:
      "Exploring the integration of quantum computing and hybrid quantum-classical architectures in future intelligent, energy-efficient data centres.",
    areas: [
      "Quantum Computing",
      "Hybrid Architectures",
      "Intelligent Data Centres",
      "Sustainable Computing"
    ]
  },
  {
    type: "Conference Paper",
    title: "Generative AI in Analytical Era",
    organization: "Presented at ICBAIC'24",
    year: "2024",
    description:
      "A research presentation examining the growing role of generative AI in modern analytical workflows."
  },
  {
    type: "Book Chapter",
    title: "Cybersecurity in the Age of Quantum Computing",
    organization: "Blue Ava Ford Publications",
    year: "2024",
    description:
      "A scholarly contribution focused on cybersecurity risks, opportunities, and preparedness in the quantum-computing era."
  }
];

export const certificationCategories = [
  "All",
  "Professional Certifications",
  "Technical Training",
  "Additional Learning"
];

export const certifications = [
  // Category 01 — Professional Certifications
  {
    id: "oracle-ai-db",
    provider: "Oracle University",
    title: "Oracle AI Database Certified Foundations Associate",
    category: "Professional Certifications",
    type: "Professional Certification",
    year: "2026",
    issueDate: "Sep 2026",
    credentialId: "325898600OCI26DCFA",
    priority: true,
    skills: ["Oracle AI Database", "Vector Search", "SQL & AI", "Database Foundations"],
    file: "/certificates/oracle-ai-database-certified-foundations-associate.pdf"
  },
  {
    id: "oracle-oci-ai",
    provider: "Oracle University",
    title: "Oracle Cloud Infrastructure 2025 AI Foundations Associate",
    category: "Professional Certifications",
    type: "Professional Certification",
    year: "2026",
    issueDate: "Feb 2026",
    credentialId: "325898600OCI25AICFA",
    priority: true,
    skills: ["OCI AI Services", "Generative AI", "Machine Learning", "Deep Learning"],
    file: "/certificates/oracle-oci-2025-ai-foundations-associate.pdf"
  },
  {
    id: "oracle-oci-foundations",
    provider: "Oracle University",
    title: "Oracle Cloud Infrastructure 2025 Foundations Associate",
    category: "Professional Certifications",
    type: "Professional Certification",
    year: "2026",
    issueDate: "Mar 2026",
    credentialId: "325898600OCI25FNDCFA",
    priority: true,
    skills: ["Oracle Cloud", "Cloud Architecture", "Networking", "Cloud Security"],
    file: "/certificates/oracle-oci-2025-foundations-associate.pdf"
  },
  {
    id: "insiderone-daa",
    provider: "insiderOne University",
    title: "Data Analytics Associate",
    category: "Professional Certifications",
    type: "Professional Certification",
    year: "2026",
    issueDate: "Nov 2026",
    credentialId: "IO-DAA-DCCF3ZQK",
    verifyUrl: "https://insiderone.in/c/IO-DAA-DCCF3ZQK",
    priority: true,
    skills: ["Data Analysis", "SQL", "Statistics", "Data Visualization"],
    file: "/certificates/data-analytics-associate-insiderone.pdf"
  },

  // Category 02 — Technical Training
  {
    id: "deloitte-data-analytics",
    provider: "Deloitte · Forage",
    title: "Deloitte Data Analytics Job Simulation",
    category: "Technical Training",
    type: "Job Simulation",
    year: "2026",
    issueDate: "Mar 2026",
    credentialId: "pRh76dr4u3Ny9mJQ3",
    skills: ["Data Analysis", "Forensic Technology", "Business Insights"],
    file: "/certificates/deloitte-data-analytics.pdf"
  },
  {
    id: "ibm-genai-agent",
    provider: "IBM SkillsBuild",
    title: "IBM Generative AI and AI Agent",
    category: "Technical Training",
    type: "Technical Training",
    year: "2026",
    issueDate: "Jun 2026",
    credentialId: "PLAN-BA198C182B22",
    skills: ["Generative AI", "AI Agents", "AI Workflows"],
    file: "/certificates/ibm-generative-ai.pdf"
  },
  {
    id: "mern-thingqbator",
    provider: "thingQbator · Cisco CSR",
    title: "Full Stack Development with MERN",
    category: "Technical Training",
    type: "Technical Training",
    year: "2026",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js"],
    file: "/certificates/mern-fullstack-thingqbator.pdf"
  },
  {
    id: "naan-mudhalvan-oracle-frontend",
    provider: "Oracle · Naan Mudhalvan",
    title: "Naan Mudhalvan Front-End Development",
    category: "Technical Training",
    type: "Technical Training",
    year: "2026",
    issueDate: "Jul 2026",
    credentialId: "NME2526ABRU38498843784",
    skills: ["HTML5 & CSS3", "JavaScript", "Responsive UI", "Frontend Architecture"],
    file: "/certificates/naan-mudhalvan-frontend-oracle.pdf"
  },
  {
    id: "react-internship-bru",
    provider: "AdroIT EduVate · Oracle Partner",
    title: "React App Development Internship",
    category: "Technical Training",
    type: "Internship Certificate",
    year: "2026",
    issueDate: "Jun 2026",
    skills: ["React.js", "Component Design", "State Management"],
    file: "/certificates/react-app-development-internship.pdf"
  },
  {
    id: "aws-solutions-architecture",
    provider: "AWS · Forage",
    title: "AWS Solutions Architecture Job Simulation",
    category: "Technical Training",
    type: "Job Simulation",
    year: "2025",
    issueDate: "Mar 2025",
    credentialId: "eAcoPRwyud2Phef4r",
    skills: ["Cloud Architecture", "Scalable Hosting", "Solution Design"],
    file: "/certificates/aws-solutions-architecture.pdf"
  },

  // Category 03 — Additional Learning
  {
    id: "unesco-ethics-ai",
    provider: "UNESCO · Coursera",
    title: "Global MOOC on the Ethics of AI",
    category: "Additional Learning",
    type: "Additional Learning",
    year: "2026",
    issueDate: "Nov 2026",
    credentialId: "WX18CGKHKWIQ",
    verifyUrl: "https://coursera.org/verify/WX18CGKHKWIQ",
    skills: ["AI Ethics", "Responsible AI", "AI Governance"],
    file: "/certificates/unesco-ethics-of-ai-coursera.pdf"
  },
  {
    id: "hp-life-ai-business",
    provider: "HP LIFE · HP Foundation",
    title: "AI for Business Professionals",
    category: "Additional Learning",
    type: "Additional Learning",
    year: "2026",
    issueDate: "Nov 2026",
    credentialId: "4cc49530-281a-449c-9c28-361cf9a88717",
    skills: ["AI Strategy", "Prompt Craft", "Ethical AI Use"],
    file: "/certificates/ai-for-business-professionals-hp-life.pdf"
  },
  {
    id: "hp-life-critical-thinking",
    provider: "HP LIFE · HP Foundation",
    title: "Critical Thinking in the AI Era",
    category: "Additional Learning",
    type: "Additional Learning",
    year: "2026",
    issueDate: "Nov 2026",
    credentialId: "07112354-a97c-4080-aeb3-8c3b3a912e3c",
    skills: ["Critical Thinking", "Bias Mitigation", "Fact-Checking"],
    file: "/certificates/critical-thinking-ai-era-hp-life.pdf"
  },
  {
    id: "adobe-accessible-designs",
    provider: "Adobe Digital Academy · Ladli Foundation",
    title: "Adobe Making Accessible Designs",
    category: "Additional Learning",
    type: "Additional Learning",
    year: "2026",
    issueDate: "Nov 2026",
    credentialId: "UDIN 451390966756",
    skills: ["Accessible Design", "Inclusive UX", "WCAG Principles"],
    file: "/certificates/adobe-making-accessible-designs.pdf"
  }
];

export const membership = {
  organization: "IEEE",
  title: "IEEE Student Member",
  subsection: "Podhigai Subsection",
  memberNumber: "102580888",
  year: "2026",
  validity: "Valid through 31 December 2026",
  description:
    "Student member of IEEE with access to professional communities, technical resources, events, publications, and networking opportunities.",
  card: "/certificates/ieee-membership-card.pdf",
  certificate: "/certificates/ieee-membership-certificate.pdf"
};

export const achievements = [
  {
    metric: "Top 500",
    context: "15,000+ Participants · CodeSprint 2026",
    title: "CodeSprint 2026 – National Coding Achievement",
    provider: "Elite Coders · UPES ACM & ACM-W",
    year: "2026",
    featured: true,
    description:
      "Secured a Top 500 rank among 15,000+ participants nationwide in CodeSprint 2026, recognized by Elite Coders in partnership with UPES ACM and ACM-W.",
    file: "/certificates/codesprint-2026-top-500.pdf"
  },
  {
    metric: "90.5%",
    context: "B.Sc. CS with Data Analytics",
    title: "Highest Academic Performer",
    provider: "Bharathiar University · Academic Distinction",
    year: "2026",
    description:
      "Received a Certificate of Proficiency as the highest academic performer in B.Sc. Computer Science with Data Analytics."
  },
  {
    metric: "Rank 1",
    context: "South Zone · ICSI",
    title: "Commerce Olympiad – South Zone",
    provider: "The Institute of Company Secretaries of India",
    year: "2023",
    description:
      "Secured Zonal Rank 1 in the South Zone in the ICSI Commerce Olympiad.",
    file: "/certificates/commerce-olympiad.pdf"
  },
  {
    metric: "2023",
    context: "Consistent Excellence",
    title: "Academic Excellence Award",
    provider: "The NGP School",
    year: "2023",
    description:
      "Recognised by The NGP School for consistently pursuing academic excellence."
  }
];
