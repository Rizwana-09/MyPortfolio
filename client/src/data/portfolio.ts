export const portfolioData = {
  name: "Mohammad Rizwana",
  title: "Full Stack Java Developer & Web Developer",
  email: "rizwanarizzu1516@gmail.com",
  phone: "+91 9963628866",
  location: "Visakhapatnam, Andhra Pradesh, India",
  bio: "I am a passionate and goal-driven fresher with strong skills in Full Stack Java Development and Web Development. I have successfully completed internships that allowed me to apply my technical knowledge in real-world scenarios and strengthen my problem-solving abilities. I enjoy building dynamic and responsive web applications, and I'm always eager to learn and grow in a collaborative tech environment.",
  
  skills: {
    programming: [
      { name: "Java", level: 85 },
      { name: "C", level: 80 },
      { name: "JavaScript", level: 75 }
    ],
    frameworks: [
      { name: "React.js", level: 85 },
      { name: "Spring Boot", level: 80 },
      { name: "Node.js", level: 75 }
    ],
    databases: [
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 75 }
    ],
    core: [
      { name: "Operating Systems", level: 80 },
      { name: "Computer Networks", level: 75 }
    ]
  },

  projects: [
    {
      title: "Anime Tracker",
      description: "Developed a responsive web application to manage and track anime and TV series progress with category filters. Features user authentication, personalized watchlists, and interactive community features.",
      features: [
        "Search functionality and detailed anime info display",
        "JWT authentication and secure login",
        "Theme toggle (dark/light) and mobile responsive",
        "Episode reminders, reviews, and polls"
      ],
      technologies: ["React.js", "Node.js", "MySQL", "JWT"],
      github: "",
      demo: ""
    },
    {
      title: "PG Life",
      description: "Dynamic web application to help students and working professionals find PGs and hostels based on city, budget, and amenities. Includes admin panel for management and Google Maps integration.",
      features: [
        "User registration, login, and PG listings",
        "Admin panel for CRUD operations",
        "Google Maps embedding and location filtering",
        "Real-time search and gender-based filtering"
      ],
      technologies: ["HTML/CSS", "JavaScript", "PHP", "Bootstrap"],
      github: "",
      demo: ""
    },
    {
      title: "Video Library Management",
      description: "Web-based application to manage a collection of videos with full CRUD operations. Built with modular architecture focusing on code reusability and performance optimization.",
      features: [
        "CRUD operations for video metadata",
        "Responsive UI with validation features",
        "Spring Data JPA for database interaction",
        "Performance optimization techniques"
      ],
      technologies: ["Spring Boot", "Thymeleaf", "MySQL", "JPA"],
      github: "",
      demo: ""
    },
    {
      title: "Student Attendance Management",
      description: "Web-based application to efficiently manage and track student attendance records. Features secure admin access and real-time data entry with comprehensive reporting.",
      features: [
        "Student management and daily attendance marking",
        "Attendance reports and record updates",
        "Secure admin login system",
        "Form validations and data consistency"
      ],
      technologies: ["JSP", "MySQL", "JDBC", "HTML/CSS"],
      github: "",
      demo: ""
    }
  ],

  experience: [
    {
      position: "Web Development Intern",
      company: "Launched Global",
      location: "Bangalore (Online)",
      period: "2024",
      description: "Worked on real-world web development projects, applying modern frameworks and technologies. Gained experience in full-stack development and collaborated with experienced developers to deliver quality solutions."
    },
    {
      position: "Web Development Intern",
      company: "Internshala",
      location: "Online",
      period: "2023",
      description: "Completed comprehensive web development training program covering HTML, CSS, JavaScript, and modern frameworks. Built multiple projects and gained hands-on experience in responsive web design and development best practices."
    }
  ],

  education: {
    degree: "Bachelor of Technology",
    field: "Computer Science Engineering",
    institution: "Anil Neerukonda Institute of Technology and Sciences",
    location: "Visakhapatnam, Andhra Pradesh, India",
    period: "2022-2026",
    status: "Pursuing",
    subjects: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering"
    ]
  }
};
