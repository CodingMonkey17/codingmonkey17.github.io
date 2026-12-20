/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: false, // Change this to false if you don't want Splash screen.
};

//Home Page
const greeting = {
  title: "Rachel Hau",
  logo_name: "Rachel Hau",
  // nickname: "Chin Man Hau",
  subTitle:
    "I build AI models with the latest techniques and explore how to integrate them into everyday systems to solve real-world problems.",
  resumeLink:
    "https://drive.google.com/file/d/17jq4oTVoaPrTHtFeDUyFWk8NerjVf6X5/view?usp=sharing",

  githubProfile: "https://github.com/CodingMonkey17",
};

const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/CodingMonkey17",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/rachel-hau17",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },
  {
    name: "Gmail",
    link: "mailto:rachelhau.work@gmail.com",
    fontAwesomeIcon: "fa-google", // Reference https://fontawesome.com/icons/google?style=brands
    backgroundColor: "#D14836", // Reference https://simpleicons.org/?q=gmail
  },
];

const skills = {
  data: [
    {
      title: "Artificial Intelligence",
      imagePath: "AI.05f8b139.svg",
      skills: [
        "⚡ Built scalable AI systems using supervised, unsupervised, and reinforcement learning techniques",
        "⚡ Designed time series models for forecasting and anomaly detection in real-world datasets",
        "⚡ Fine-tuned Large Language Models (LLMs) for natural language understanding and generation tasks",
      ],
      softwareSkills: [
        {
          skillName: "Tensorflow",
          fontAwesomeClassname: "logos-tensorflow",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Keras",
          fontAwesomeClassname: "simple-icons:keras",
          style: {
            backgroundColor: "white",
            color: "#D00000",
          },
        },
        {
          skillName: "PyTorch",
          fontAwesomeClassname: "logos-pytorch",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "ion-logo-python",
          style: {
            backgroundColor: "transparent",
            color: "#3776AB",
          },
        },
        {
          skillName: "Deeplearning",
          imageSrc: "deeplearning_ai_logo.png",
        },
      ],
    },
    {
      title: "Machine Learning for Societal Benefit",
      // imagePath: "Technology.svg",
      imagePath: "society.6cbf6006.svg",
      // fileName: "FullStackImg",
      skills: [
        "⚡ Developed and deployed machine learning models for real-world applications, including air quality forecasting and language understanding",
        "⚡ Focused on projects with societal impact, leveraging AI to support public health, education, and accessibility",
      ],
      softwareSkills: [
        {
          skillName: "Tensorflow",
          fontAwesomeClassname: "logos-tensorflow",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Keras",
          fontAwesomeClassname: "simple-icons:keras",
          style: {
            backgroundColor: "white",
            color: "#D00000",
          },
        },
        {
          skillName: "PyTorch",
          fontAwesomeClassname: "logos-pytorch",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "ion-logo-python",
          style: {
            backgroundColor: "transparent",
            color: "#3776AB",
          },
        },
        {
          skillName: "Deeplearning",
          imageSrc: "deeplearning_ai_logo.png",
        },

        //
      ],
    },

    {
      title: "End-to-End AI Engineering",
      // fileName: "DesignImg",
      imagePath: "AIhuman.svg", // either use imagePath or fileName, and change in SkillSection.js in containers folder

      skills: [
        "⚡ Designed modular and reproducible pipelines for data preprocessing, training, and inference",
        "⚡ Built and deployed APIs and microservices using Flask, FastAPI, and containerized with Docker",
        "⚡ Integrated machine learning models into full-stack systems",
      ],
      softwareSkills: [
        // {
        //   skillName: "Adobe XD",
        //   fontAwesomeClassname: "simple-icons:adobexd",
        //   style: {
        //     color: "#FF2BC2",
        //   },
        // },
        // {
        //   skillName: "Figma",
        //   fontAwesomeClassname: "simple-icons:figma",
        //   style: {
        //     color: "#F24E1E",
        //   },
        // },
        // {
        //   skillName: "Adobe Illustrator",
        //   fontAwesomeClassname: "simple-icons:adobeillustrator",
        //   style: {
        //     color: "#FF7C00",
        //   },
        // },
        // {
        //   skillName: "Inkscape",
        //   fontAwesomeClassname: "simple-icons:inkscape",
        //   style: {
        //     color: "#000000",
        //   },
        // },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: {
            color: "#2496ED",
          },
        },
        {
          skillName: "Flask",
          fontAwesomeClassname: "simple-icons:flask",
          style: {
            color: "#000000",
          },
        },
        {
          skillName: "FastAPI",
          fontAwesomeClassname: "simple-icons:fastapi",
          style: {
            color: "#009688",
          },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: {
            color: "#336791",
          },
        },
      ],
    },
  ],
};

// Education Page
const competitiveSites = { competitiveSites: [] };

const degrees = {
  degrees: [
    {
      title: "Leiden University",
      subtitle:
        "MSc in Computer Science (Artificial Intelligence specialisation)",
      logo_path: "LU.png",
      alt_name: "Leiden University",
      duration: "2025-2027",
      descriptions: [
        "Explored advanced AI topics in Brain-Inspired Computing, Urban Computing and Deep Learning.",
        "Studied entrepreneurship and enterprise architecture to understand how organisations can put AI to work.",
        "Invited on the strength of academic performance to serve as a teaching assistant for two courses, Urban Computing (UC) and Social Network Analysis for Computer Scientists (SNACS).",
        "Developing an AI readiness assessment for the master’s thesis, drawing on enterprise architecture to help organisations evaluate their capabilities and plan their next steps towards AI adoption.",
      ],
      website_link:
        "https://www.universiteitleiden.nl/en/education/study-programmes/master/computer-science/artificial-intelligence",
    },
    {
      title: "University of Groningen",
      publication: "/projects#publications",
      subtitle: "BSc in Artificial Intelligence · Cum Laude",
      logo_path: "rug.png",
      alt_name: "RUG",
      duration: "2022-2025",
      descriptions: [
        "Studied signals and systems, algorithms, data structures, neural networks, object-oriented programming and industrial applications of machine learning.",
        "Built a mathematical foundation in linear algebra and multivariable calculus.",
        "My academic performance led to a teaching assistant role in Cognitive Psychology.",
        "My bachelor’s research on physics-informed machine learning for air pollution forecasting earned a 9/10 and grew into a published paper.",
      ],
      website_link:
        "https://www.rug.nl/bachelors/artificial-intelligence/?lang=en",
    },
  ],
};

const certifications = { certifications: [] };

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Work, Internship and Volunteership",
  quote: "Opportunities are given to the prepared",
  description:
    "I’ve always looked for new ways to apply my AI skills and adapt new knowledge from every project.",
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "Machine Learning Engineer",
          company: "LTGame Limited",
          company_url: "https://www.ltgame.com/",
          logo_path: "ltgame.jpeg",
          duration: "September 2024 – Present",
          location: "Remote",
          description: [
            "Led development of an online card game platform and deployed reinforcement learning agents for international tournaments.",
            "Collaborated with the team to build DeltaMind, a large language model that cross-checks answers against fact-checked sources.",
            "Compared classifiers, neural networks and graph neural networks to predict suspicious activity in an anti-money laundering study.",
          ],
        },

        {
          title: "Teaching Assistant",
          company:
            "Leiden University, Leiden Institute of Advanced Computer Science (LIACS)",
          company_url: "https://liacs.leidenuniv.nl/",
          logo_path: "LU.png",
          location: "Leiden, Netherlands",
          description: [
            "Led weekly tutorials for two courses with over 60 students each, Urban Computing (UC) and Social Network Analysis for Computer Scientists (SNACS).",
            "Explained lecture concepts, answered questions and graded assignments with individual feedback.",
            "Contributed to practice questions to help students prepare for exams.",
          ],
        },
        {
          title: "Teaching Assistant",
          company:
            "University of Groningen, Faculty of Science and Engineering",
          company_url: "https://www.rug.nl/fse/",
          logo_path: "rug.png",
          duration: "February 2024 – April 2024",
          location: "Groningen, Netherlands",
          description: [
            "Led weekly Cognitive Psychology tutorials for around 20 students.",
            "Relayed student feedback to lecturers and helped grade assignments and exams.",
          ],
        },
      ],
    },
    {
      title: "Internships",
      experiences: [
        {
          title: "AI Intern",
          company: "LTGame Limited",
          company_url: "https://www.ltgame.com/",
          logo_path: "ltgame.jpeg",
          duration: "July 2024 – August 2024",
          location: "Macao SAR",
          description: [
            "Built in-game chatbots that used large language models to respond to players in context.",
            "Joined the team as a remote Machine Learning Engineer after the internship.",
          ],
        },
      ],
    },
    {
      title: "Volunteerships",
      experiences: [
        {
          title: "Software Department Engineer",
          company: "Makercie (GEARS)",
          company_url:
            "https://www.linkedin.com/company/makercie-rug/?originalSubdomain=nl", // Add URL if available
          logo_path: "makercie.jpeg", // Replace with actual logo path or placeholder
          duration: "June 2023 – August 2024",
          location: "Groningen, Netherlands",
          description: [
            "Connected ROS nodes and motor controllers to support real-time autonomous robot control.",
            "Wrote tutorials on ROS configuration, messaging and launch files for new contributors.",
          ],
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  quote: "The sea of learning has no shore.",
  description:
    "I’m always working on side projects to sharpen my skills and learn new ones by collaborating with others.",
};

const projectSections = [
  {
    title: "Publications",
    id: "publications",
    items: [
      {
        name:
          "Physics-Informed Graph Neural Networks for Air Pollution Forecasting in the Netherlands",
        points: [
          "Presented at the 2025 ECAI workshop on machine learning and differential equations and published in Proceedings of Machine Learning Research.",
          "Combined physical constraints with patterns across time and location to forecast urban nitrogen dioxide levels in the Netherlands.",
          "The model outperformed purely data-driven networks, and its advantage grew as training data became scarcer.",
        ],
        url: "https://proceedings.mlr.press/v277/assiotis25a.html",
      },
    ],
  },
  {
    title: "More Projects",
    id: "more-projects",
    items: [
      {
        name: "Financial Time Series Prediction",
        points: [
          "Trained neural networks, including multilayer perceptrons, to forecast multiple financial time series from the M3 dataset.",
          "Achieved a best symmetric mean absolute percentage error (sMAPE) of 6.69%.",
        ],
      },
      {
        name: "Efficient Vision-Language Models",
        points: [
          "Tested INT8 and INT4 quantisation on SmolVLM2-500M to explore how smaller models could save energy on devices with limited resources.",
          "INT8 reduced memory use and cut latency by 33% while preserving near-baseline accuracy on the MME benchmark.",
          "INT4 increased inference speed by 46% but lost more accuracy on complex reasoning tasks.",
        ],
      },
      {
        name: "Air Quality Forecast App",
        points: [
          "Built and deployed an app that forecasts pollutant levels from historical air quality readings.",
          "Used lightweight decision trees to balance prediction speed and accuracy.",
        ],
      },
    ],
  },
];

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    welcome: "Thank you for visiting my portfolio!",
    description:
      "If you have any questions, collaboration ideas, or just want to connect, feel free to reach out via email or connect with me on LinkedIn. I look forward to hearing from you!",
  },
  engineering: {
    title: "Driven by passion, defined by efficiency",
    subtitle:
      "Born and raised in Hong Kong, I approach software engineering with precision, speed, and genuine passion. I focus on building technology that empowers people to do more, but never to replace them.",
  },
  ai: {
    title: "Intelligence is artificial and amplified.",
    subtitle:
      "I believe in AI where people stay in control and technology serves as a force multiplier, always with clarity, always with intent.",
  },
};

export {
  settings,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  projectSections,
  contactPageData,
};
