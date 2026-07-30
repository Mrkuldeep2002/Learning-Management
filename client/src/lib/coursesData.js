// src/lib/coursesData.js

export const mockCourses = [
  {
    id: 1,
    title: "Information About UI/UX Design Degree",
    subtitle: "Learn Web Development by building 25 websites and mobile apps using HTML, CSS, Javascript, PHP, Python",
    category: "Design",
    instructor: {
      name: "Brenda Slaton",
      avatar: "/user/user-29.jpg",
      title: "Senior UI/UX Designer & Consultant",
      bio: "Brenda Slaton is a professional UI/UX designer with over 8 years of industry experience. She has helped build products for leading companies and loves teaching students how to make designs that convert.",
      rating: 4.9,
      coursesCount: 8,
      lessonsCount: 45,
      duration: "18 hours",
      studentsCount: 14500
    },
    rating: 4.9,
    reviewsCount: 200,
    price: 120,
    originalPrice: 150,
    imageUrl: "/course/course-01.jpg",
    lessonsCount: 15,
    duration: "12hr 30min",
    level: "Beginner",
    enrolledCount: 32,
    description: "This course is geared towards individuals who are interested in pursuing a career in UI/UX Design. You will learn the fundamentals of UI design, user research, wireframing, prototyping, and user testing. By the end of this course, you will have a complete portfolio project to showcase to employers.",
    whatYouWillLearn: [
      "Understand the basics of User Experience (UX) and User Interface (UI)",
      "Conduct user research and create user personas",
      "Design wireframes and high-fidelity mockups in Adobe XD / Figma",
      "Build clickable prototypes and perform usability testing",
      "Add UI/UX designer projects to your resume"
    ],
    requirements: [
      "A copy of Adobe XD or Figma (free versions are fine)",
      "No prior design or technical knowledge required",
      "A computer (Mac or Windows) with internet connection"
    ],
    chapters: [
      {
        id: 101,
        title: "Getting Started",
        lectures: [
          { title: "Introduction to the UI/UX Course", duration: "02:53" },
          { title: "Exercise: Your first design challenge", duration: "05:10" },
          { title: "Understanding User Interface vs User Experience", duration: "08:45" }
        ]
      },
      {
        id: 102,
        title: "User Research & Analysis",
        lectures: [
          { title: "Conducting user interviews", duration: "12:15" },
          { title: "Creating User Personas", duration: "09:30" },
          { title: "Understanding User Flows and Site Maps", duration: "15:20" }
        ]
      },
      {
        id: 103,
        title: "Wireframing & Prototyping",
        lectures: [
          { title: "Low-Fidelity Wireframes", duration: "10:45" },
          { title: "High-Fidelity UI Mockups", duration: "14:10" },
          { title: "Creating interactive prototypes", duration: "11:50" }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Wordpress for Beginners - Master Wordpress Quickly",
    subtitle: "Build responsive websites with Wordpress without coding. Learn theme settings, plugins, and hosting setup.",
    category: "Wordpress",
    instructor: {
      name: "Ana Reyes",
      avatar: "/user/user-30.jpg",
      title: "Full Stack Web Developer & Wordpress Expert",
      bio: "Ana Reyes has built hundreds of WordPress websites. She specializes in customizing themes and creating custom plugins. She teaches building responsive sites for small businesses.",
      rating: 4.4,
      coursesCount: 5,
      lessonsCount: 30,
      duration: "10 hours",
      studentsCount: 8900
    },
    rating: 4.4,
    reviewsCount: 160,
    price: 140,
    originalPrice: 180,
    imageUrl: "/course/course-02.jpg",
    lessonsCount: 12,
    duration: "9hr 30min",
    level: "Beginner",
    enrolledCount: 45,
    description: "WordPress is the most popular Content Management System in the world. In this course, you will learn how to build professional, responsive websites using WordPress without writing code. We cover themes, plugins, page builders (Elementor), SEO, and backup solutions.",
    whatYouWillLearn: [
      "Set up WordPress hosting and configure settings",
      "Customize themes and create custom layouts",
      "Use plugins to add forms, maps, and e-commerce functionalities",
      "Optimize website performance and page speed",
      "Implement basic SEO practices for higher search engine rankings"
    ],
    requirements: [
      "No coding experience needed",
      "A domain name and hosting space (optional, we show local setup too)",
      "Basic computer literacy"
    ],
    chapters: [
      {
        id: 201,
        title: "Setting up WordPress",
        lectures: [
          { title: "WordPress Installation Guide", duration: "06:12" },
          { title: "Dashboard Overview and Settings", duration: "08:40" },
          { title: "Posts vs Pages explained", duration: "10:15" }
        ]
      },
      {
        id: 202,
        title: "Themes and Page Builders",
        lectures: [
          { title: "Installing and Customizing Themes", duration: "11:30" },
          { title: "Introduction to Elementor Page Builder", duration: "18:45" },
          { title: "Building your first landing page", duration: "22:10" }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Sketch from A to Z (2026): Become an app designer",
    subtitle: "Master Sketch for Mobile App Design and Desktop Interfaces. Create interactive prototypes and design systems.",
    category: "Design",
    instructor: {
      name: "Andrew Pirtle",
      avatar: "/user/user-31.jpg",
      title: "Senior Product Designer",
      bio: "Andrew Pirtle is a product designer based in San Francisco. He has a passion for building vector-based interfaces and teaches UI Design systems globally.",
      rating: 4.6,
      coursesCount: 3,
      lessonsCount: 22,
      duration: "7 hours",
      studentsCount: 3200
    },
    rating: 4.6,
    reviewsCount: 160,
    price: 140,
    originalPrice: 200,
    imageUrl: "/course/course-03.jpg",
    lessonsCount: 10,
    duration: "8hr 15min",
    level: "Intermediate",
    enrolledCount: 24,
    description: "Learn how to use Sketch to design beautiful desktop and mobile applications. This course covers everything from vector drawing basics, symbols, design libraries, to exporting assets and creating interactive prototypes for mobile apps.",
    whatYouWillLearn: [
      "Master the Sketch vector drawing tools",
      "Use nested symbols and overrides to build design systems",
      "Design mobile application interfaces for iOS and Android",
      "Create clickable, responsive app flow prototypes",
      "Export assets efficiently for frontend development"
    ],
    requirements: [
      "A macOS computer is required to run Sketch app",
      "Basic understanding of design principles helps, but not mandatory"
    ],
    chapters: [
      {
        id: 301,
        title: "Vector Drawing in Sketch",
        lectures: [
          { title: "Interface walkthrough & shortcuts", duration: "05:40" },
          { title: "Working with vector shapes", duration: "10:15" },
          { title: "Editing paths & vector points", duration: "08:30" }
        ]
      },
      {
        id: 302,
        title: "Reusable Components",
        lectures: [
          { title: "Creating and nesting Symbols", duration: "15:20" },
          { title: "Configuring overrides and smart layouts", duration: "14:10" }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Build Responsive Real World Websites with Crash Course",
    subtitle: "The complete HTML5, CSS3 and responsive design crash course. Build 3 projects from scratch.",
    category: "Web Development",
    instructor: {
      name: "Christy Garner",
      avatar: "/user/user-32.jpg",
      title: "Frontend Engineer & Instructor",
      bio: "Christy Garner is a frontend engineer specializing in responsive designs, CSS layouts, and modern interfaces. She loves helping beginners break into tech.",
      rating: 4.2,
      coursesCount: 6,
      lessonsCount: 50,
      duration: "20 hours",
      studentsCount: 19800
    },
    rating: 4.2,
    reviewsCount: 220,
    price: 200,
    originalPrice: 240,
    imageUrl: "/course/course-04.jpg",
    lessonsCount: 20,
    duration: "15hr 40min",
    level: "Advanced",
    enrolledCount: 78,
    description: "Learn web development from scratch! In this course, you will learn the fundamentals of HTML5, CSS3, and modern CSS Layouts (Flexbox and Grid). We will build 3 responsive websites that look great on desktop, tablet, and mobile devices.",
    whatYouWillLearn: [
      "Write semantic HTML5 code like a professional developer",
      "Style pages using CSS3 selectors, colors, grids, and typography",
      "Implement responsive web layouts using CSS Flexbox and Grid",
      "Deploy your projects to a live server for free using GitHub Pages",
      "Apply transition and animation effects to elements"
    ],
    requirements: [
      "A code editor (VS Code is recommended and shown in lessons)",
      "A computer with any modern operating system (Mac, Windows, or Linux)"
    ],
    chapters: [
      {
        id: 401,
        title: "Introduction to HTML5",
        lectures: [
          { title: "How websites work & setting up VS Code", duration: "08:15" },
          { title: "Semantic tags and page structure", duration: "12:30" },
          { title: "Working with lists, tables, and forms", duration: "14:50" }
        ]
      },
      {
        id: 402,
        title: "Styling with CSS3",
        lectures: [
          { title: "CSS Selectors, Box Model, and Typography", duration: "16:20" },
          { title: "CSS Flexbox layout design", duration: "19:15" },
          { title: "CSS Grid walkthrough and projects", duration: "25:40" }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Learn JavaScript and Express to become an Expert",
    subtitle: "Complete JavaScript Backend course with Node.js and Express. Learn REST APIs, databases, and authentication.",
    category: "Web Development",
    instructor: {
      name: "Nicole Brown",
      avatar: "/user/user-32.jpg",
      title: "Lead Developer & Educator",
      bio: "Nicole Brown is a software architect and instructor. She has built APIs powering millions of requests daily. She teaches JavaScript, Node.js, Express, and Database design.",
      rating: 4.8,
      coursesCount: 5,
      lessonsCount: 40,
      duration: "16 hours",
      studentsCount: 22000
    },
    rating: 4.4,
    reviewsCount: 180,
    price: 130,
    originalPrice: 180,
    imageUrl: "/course/course-05.jpg",
    lessonsCount: 18,
    duration: "11hr 20min",
    level: "Advanced",
    enrolledCount: 92,
    description: "Master modern backend JavaScript development. Learn Node.js and Express from the ground up. This course covers HTTP requests, routing, REST API design, middleware, MongoDB integration, JWT authentication, and deploying apps to AWS/Render.",
    whatYouWillLearn: [
      "Understand the Node.js event loop and asynchronous programming",
      "Build robust REST APIs using Express.js framework",
      "Connect and query relational and non-relational databases (MongoDB)",
      "Secure backend routes using JWT authentication and hashing",
      "Deploy complete web backend projects online"
    ],
    requirements: [
      "Basic understanding of JavaScript (variables, arrays, functions) is required",
      "A code editor (VS Code) and terminal"
    ],
    chapters: [
      {
        id: 501,
        title: "Node.js Basics",
        lectures: [
          { title: "Introduction to Node.js & NPM setup", duration: "10:15" },
          { title: "Understanding modules and HTTP module", duration: "14:40" },
          { title: "File system operations and streams", duration: "12:12" }
        ]
      },
      {
        id: 502,
        title: "Express.js REST APIs",
        lectures: [
          { title: "Express routing and server configurations", duration: "15:30" },
          { title: "Creating REST endpoints for resources", duration: "18:45" },
          { title: "Middlewares: Cors, Body-parser, Logging", duration: "11:55" }
        ]
      }
    ]
  },
  {
    id: 6,
    title: "Introduction to Python Programming",
    subtitle: "Master Python fundamentals, object-oriented programming, data structures, and script automation.",
    category: "IT & Software",
    instructor: {
      name: "Carolyn Hines",
      avatar: "/user/user-33.jpg",
      title: "Data Analyst & Python Dev",
      bio: "Carolyn Hines is a data scientist who uses Python daily for analysis. She has 5+ years of training students and simplifying complex code structures.",
      rating: 4.5,
      coursesCount: 4,
      lessonsCount: 35,
      duration: "14 hours",
      studentsCount: 15300
    },
    rating: 4.4,
    reviewsCount: 180,
    price: 130,
    originalPrice: 190,
    imageUrl: "/course/course-06.jpg",
    lessonsCount: 14,
    duration: "10hr 15min",
    level: "Beginner",
    enrolledCount: 35,
    description: "Learn Python, one of the most in-demand languages in the world. This course takes you from syntax basics, loops, lists, dictionaries, to Object-Oriented Programming (OOP) concepts, reading/writing files, and automating daily scripts.",
    whatYouWillLearn: [
      "Write clear and clean Python scripts",
      "Understand variable scopes, functions, and arguments",
      "Use data structures like lists, tuples, and dictionaries",
      "Build programs using Object-Oriented Programming (classes and objects)",
      "Automate Excel and web scraping tasks"
    ],
    requirements: [
      "No programming background required",
      "A computer to install Python 3 and VS Code"
    ],
    chapters: [
      {
        id: 601,
        title: "Python Syntax & Basics",
        lectures: [
          { title: "Installing Python and running first script", duration: "07:22" },
          { title: "Variables, Math Operators, and Inputs", duration: "12:15" },
          { title: "Conditional structures and loops", duration: "15:40" }
        ]
      },
      {
        id: 602,
        title: "Data Structures & OOP",
        lectures: [
          { title: "Diving into Python Lists and Dictionaries", duration: "14:50" },
          { title: "Functions and custom modules", duration: "16:20" },
          { title: "Classes, Objects, and Inheritances", duration: "20:10" }
        ]
      }
    ]
  },
  {
    id: 7,
    title: "Build Responsive Websites with HTML5 and CSS3",
    subtitle: "Learn modern frontend layouts with CSS grid systems, Flexbox, transitions, and media queries.",
    category: "Web Development",
    instructor: {
      name: "Rafael Miller",
      avatar: "/user/user-34.jpg",
      title: "Senior UI Engineer",
      bio: "Rafael Miller has designed interfaces for mobile apps and web platforms. He focuses on pixel-perfect implementations, animations, and accessible designs.",
      rating: 4.7,
      coursesCount: 2,
      lessonsCount: 18,
      duration: "9 hours",
      studentsCount: 4600
    },
    rating: 4.4,
    reviewsCount: 180,
    price: 170,
    originalPrice: 220,
    imageUrl: "/course/course-07.jpg",
    lessonsCount: 15,
    duration: "9hr 30min",
    level: "Intermediate",
    enrolledCount: 52,
    description: "Master CSS3 layouts! Learn to build modern, pixel-perfect responsive websites that adapt to any screen size. We cover animations, typography setups, web forms, custom layouts, and standard design templates.",
    whatYouWillLearn: [
      "Build real-world responsive website layouts",
      "Apply CSS transitions, keyframes, and transforms",
      "Create flexbox grid systems for navigation elements",
      "Write modern media queries for mobile designs",
      "Structure forms and inputs with user feedback styling"
    ],
    requirements: [
      "Basic HTML knowledge is required"
    ],
    chapters: [
      {
        id: 701,
        title: "HTML5 Refresher & Page Setup",
        lectures: [
          { title: "Writing clean DOM nodes", duration: "05:10" },
          { title: "Resetting styles & Typography settings", duration: "09:30" }
        ]
      },
      {
        id: 702,
        title: "Advanced CSS Layouts",
        lectures: [
          { title: "Grid layout properties", duration: "16:20" },
          { title: "Creating responsive navigation menus", duration: "14:15" },
          { title: "CSS Transforms and transition effects", duration: "18:40" }
        ]
      }
    ]
  },
  {
    id: 8,
    title: "Information About Photoshop Design Degree",
    subtitle: "Complete Guide to Adobe Photoshop. Master photo retouching, graphic design, layout templates, and digital painting.",
    category: "Design",
    instructor: {
      name: "Nancy Duarte",
      avatar: "/user/user-35.jpg",
      title: "Art Director & Photo Editor",
      bio: "Nancy Duarte is an art director and graphic designer with over 10 years of experience. She specializes in brand identities, commercial photo retouching, and digital graphics.",
      rating: 4.9,
      coursesCount: 7,
      lessonsCount: 55,
      duration: "25 hours",
      studentsCount: 28900
    },
    rating: 4.4,
    reviewsCount: 180,
    price: 170,
    originalPrice: 210,
    imageUrl: "/course/course-08.jpg",
    lessonsCount: 22,
    duration: "18hr 20min",
    level: "Expert",
    enrolledCount: 19,
    description: "Unlock the power of Adobe Photoshop! This comprehensive guide walks you through every major tool, layer styles, non-destructive editing workflows, masking, color grading, photo retouching, and layouts.",
    whatYouWillLearn: [
      "Master Photoshop interface, custom panels, and shortcuts",
      "Perform high-end photo retouching and color corrections",
      "Use layer masks, clipping paths, and smart objects",
      "Design banners, posters, and social media graphics",
      "Create mockup templates for app and web previews"
    ],
    requirements: [
      "Adobe Photoshop installed on your machine (free trial is fine)",
      "No design experience required"
    ],
    chapters: [
      {
        id: 801,
        title: "Photoshop Interface and Tools",
        lectures: [
          { title: "Opening file & document setups", duration: "05:12" },
          { title: "Layer hierarchy and selection tools", duration: "11:40" },
          { title: "Understanding masks & blending modes", duration: "14:30" }
        ]
      },
      {
        id: 802,
        title: "Retouching Workflows",
        lectures: [
          { title: "Healing brushes and clone stamp details", duration: "16:15" },
          { title: "Dodge and Burn techniques", duration: "18:25" }
        ]
      }
    ]
  },
  {
    id: 9,
    title: "C# Developers Double Your Coding with Visual Studio",
    subtitle: "Learn advanced features of Visual Studio. Write faster code, utilize shortcuts, debug easily, and master Git integration.",
    category: "IT & Software",
    instructor: {
      name: "James Kagan",
      avatar: "/user/user-36.jpg",
      title: ".NET Solutions Architect",
      bio: "James Kagan designs C# architectures and manages private investments. He teaches developer productivity, coding workflows, debugging skills, and architect patterns.",
      rating: 4.5,
      coursesCount: 3,
      lessonsCount: 16,
      duration: "5 hours",
      studentsCount: 2300
    },
    rating: 4.4,
    reviewsCount: 180,
    price: 180,
    originalPrice: 220,
    imageUrl: "/course/course-09.jpg",
    lessonsCount: 11,
    duration: "5hr 30min",
    level: "Expert",
    enrolledCount: 14,
    description: "Write C# code twice as fast! Master keyboard shortcuts, snippets, live share code, advanced debugging tools, unit testing workflows, NuGet package management, and git version control in Visual Studio.",
    whatYouWillLearn: [
      "Configure Visual Studio panels for maximum efficiency",
      "Use keyboard shortcuts and code snippets daily",
      "Debug multithreaded applications and trace logs",
      "Run unit tests inside Visual Studio and view code coverage",
      "Collaborate in real-time with developers using Live Share"
    ],
    requirements: [
      "Basic understanding of C# programming syntax",
      "Visual Studio (Community version is free)"
    ],
    chapters: [
      {
        id: 901,
        title: "Productivity Shortcuts",
        lectures: [
          { title: "Visual Studio layouts and configurations", duration: "05:10" },
          { title: "Essential shortcuts and code snippets", duration: "09:40" },
          { title: "Refactoring and cleaning up code", duration: "07:30" }
        ]
      },
      {
        id: 902,
        title: "Advanced Debugging",
        lectures: [
          { title: "Setting break points & watch variables", duration: "12:15" },
          { title: "Analyzing stack trace and memory profiling", duration: "18:20" }
        ]
      }
    ]
  },
  {
    id: 10,
    title: "Affiliate Marketing: How to Start Affiliate Marketing?",
    subtitle: "Complete step-by-step affiliate marketing guide. Learn landing page setup, SEO, and paid ad funnels.",
    category: "Digital Marketing",
    instructor: {
      name: "Brenda Slaton",
      avatar: "/user/user-29.jpg",
      title: "Senior UI/UX Designer & Consultant",
      bio: "Brenda Slaton is a professional UI/UX designer with over 8 years of industry experience. She has helped build products for leading companies and loves teaching students how to make designs that convert.",
      rating: 4.9,
      coursesCount: 8,
      lessonsCount: 45,
      duration: "18 hours",
      studentsCount: 14500
    },
    rating: 4.8,
    reviewsCount: 120,
    price: 55,
    originalPrice: 60,
    imageUrl: "/course/course-01.jpg",
    lessonsCount: 8,
    duration: "4hr 45min",
    level: "Beginner",
    enrolledCount: 5,
    description: "Start your affiliate marketing business today! This course covers affiliate program search, niche selection, writing reviews that sell, building traffic, Google Ads/Facebook Ads funnel setup, and tracking sales conversion metrics.",
    whatYouWillLearn: [
      "Find and apply for top high-paying affiliate programs",
      "Research high-traffic, low-competition niche categories",
      "Write high-converting blog reviews and tutorials",
      "Configure Google Ads and Facebook Ads tracking pixels",
      "Monitor sales conversion and scaling profit channels"
    ],
    requirements: [
      "A small budget for domain/hosting and test ads (recommended)",
      "No marketing experience required"
    ],
    chapters: [
      {
        id: 1001,
        title: "Fundamentals of Affiliate Marketing",
        lectures: [
          { title: "Introduction to Affiliate Networks", duration: "08:15" },
          { title: "Niche Selection Framework", duration: "12:30" }
        ]
      },
      {
        id: 1002,
        title: "Traffic Generation & Ads",
        lectures: [
          { title: "Writing SEO review articles", duration: "15:40" },
          { title: "Creating conversion-optimized landing pages", duration: "11:20" },
          { title: "Facebook Ads testing strategy", duration: "19:10" }
        ]
      }
    ]
  },
  {
    id: 11,
    title: "Artificial Intelligence: What's New with AI",
    subtitle: "Get familiar with Generative AI and the effective use of ChatGPT and other tools. Perfect for beginners.",
    category: "IT & Software",
    instructor: {
      name: "Nicole Brown",
      avatar: "/user/user-32.jpg",
      title: "Lead Developer & Educator",
      bio: "Nicole Brown is a software architect and instructor. She has built APIs powering millions of requests daily. She teaches JavaScript, Node.js, Express, and Database design.",
      rating: 4.8,
      coursesCount: 5,
      lessonsCount: 40,
      duration: "16 hours",
      studentsCount: 22000
    },
    rating: 4.6,
    reviewsCount: 38,
    price: 45,
    originalPrice: 50,
    imageUrl: "/course/course-02.jpg",
    lessonsCount: 6,
    duration: "3hr 15min",
    level: "Beginner",
    enrolledCount: 3,
    description: "Embark on a transformative journey into AI. Understand how generative tools work, how to write prompts that produce high-quality results, and how to utilize tools like ChatGPT, Claude, and Midjourney to increase productivity in your daily work.",
    whatYouWillLearn: [
      "Understand the fundamentals of Machine Learning and Generative AI",
      "Write high-quality prompts using engineering frameworks",
      "Create custom instructions and GPT personas",
      "Apply AI to write code, design copy, and generate marketing graphics",
      "Understand AI security, privacy, and future outlook"
    ],
    requirements: [
      "An account on ChatGPT or similar AI interface (free version works)"
    ],
    chapters: [
      {
        id: 1101,
        title: "Generative AI Basics",
        lectures: [
          { title: "AI History & Large Language Models overview", duration: "06:10" },
          { title: "Setting up tools and workspaces", duration: "05:40" }
        ]
      },
      {
        id: 1102,
        title: "Prompt Engineering Frameworks",
        lectures: [
          { title: "Zero-shot and Few-shot prompting patterns", duration: "10:15" },
          { title: "Advanced prompts for complex tasks", duration: "15:20" }
        ]
      }
    ]
  },
  {
    id: 12,
    title: "Stock Market Investment: How to Invest in the Stock Market",
    subtitle: "Complete investing bootcamp. Learn valuation, fundamental analysis, portfolios, and risk management.",
    category: "Business & Finance",
    instructor: {
      name: "James Kagan",
      avatar: "/user/user-36.jpg",
      title: ".NET Solutions Architect",
      bio: "James Kagan designs C# architectures and manages private investments. He teaches fundamental analysis and long-term asset allocations.",
      rating: 4.5,
      coursesCount: 3,
      lessonsCount: 16,
      duration: "5 hours",
      studentsCount: 2300
    },
    rating: 4.0,
    reviewsCount: 12,
    price: 35,
    originalPrice: 70,
    imageUrl: "/course/course-03.jpg",
    lessonsCount: 10,
    duration: "5hr 45min",
    level: "Intermediate",
    enrolledCount: 3,
    description: "Learn how the stock market works, how to value companies using fundamental financial analysis, how to read financial reports, and how to build a diversified portfolio that aligns with your risk tolerance.",
    whatYouWillLearn: [
      "Understand stock exchanges, brokers, and tickers",
      "Read balance sheets, income statements, and cash flows",
      "Calculate valuation multiples like P/E, P/S, and D/E ratios",
      "Build a diversified portfolio of stocks and ETFs",
      "Implement risk management techniques to protect your capital"
    ],
    requirements: [
      "A computer and internet access to look up financial metrics",
      "No background in finance or math required"
    ],
    chapters: [
      {
        id: 1201,
        title: "Introduction to Investing",
        lectures: [
          { title: "Investing vs Trading - Core differences", duration: "07:15" },
          { title: "Brokers, exchanges, and placing orders", duration: "10:30" }
        ]
      },
      {
        id: 1202,
        title: "Fundamental Analysis",
        lectures: [
          { title: "Reading financial statements overview", duration: "15:20" },
          { title: "Calculating corporate value metrics", duration: "12:40" },
          { title: "Building your watchlist spreadsheet", duration: "14:50" }
        ]
      }
    ]
  }
];
