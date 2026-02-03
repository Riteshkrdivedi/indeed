import "dotenv/config";
import mongoose from "mongoose";
import Profile from "./models/Profile.js";

const data = {
  name: "Ritesh Kumar Divedi",
  email: "riteshkd2k20@gmail.com",
  education: [
    {
      degree: "Bachelor of Technology in Electronics and Communication Engineering",
      school: "University School of Information, Communication and Technology (USICT), GGSIPU, Delhi",
      year: "2022 – 2026"
    }
  ],
  skills: [
    "JavaScript",
    "TypeScript",
    "Python",
    "C++",
    "HTML",
    "CSS",
    "SQL",
    "Data Structures and Algorithms",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "Tailwind CSS",
    "REST APIs",
    "MongoDB",
    "MySQL",
    "Firebase",
    "Docker",
    "Git",
    "AWS",
    "CI/CD",
    "Cloud Deployment"
  ],
  projects: [
    {
      title: "Code Canvas",
      description:
        "Online multi-language code editor with real-time execution, snippet management, authentication, and cloud deployment.",
      links: ["https://github.com/Riteshkrdivedi"],
      skills: ["Next.js", "TypeScript", "Monaco Editor", "Convex", "Clerk", "Cloud Deployment"]
    },
    {
      title: "Projekto",
      description:
        "Real-time collaboration platform for teams with live updates, task tracking dashboards, and authentication.",
      links: ["https://github.com/Riteshkrdivedi"],
      skills: ["Next.js", "Node.js", "Firebase", "MongoDB"]
    },
    {
      title: "Resume Analyzer",
      description:
        "ATS optimization tool that evaluates resumes against job descriptions using NLP to generate ATS scores and keyword insights.",
      links: ["https://github.com/Riteshkrdivedi"],
      skills: ["Python", "NLP", "REST APIs"]
    },
    {
      title: "ChemFuse",
      description:
        "Interactive periodic table web app with responsive UI and optimized data loading.",
      links: ["https://github.com/Riteshkrdivedi"],
      skills: ["React.js", "HTML", "CSS"]
    }
  ],
  work: [
    {
      role: "Full Stack Developer Intern",
      company: "Asynq.AI",
      start: "Sep 2024",
      end: "Nov 2024",
      highlights: [
        "Built AI-powered chatbots and REST APIs",
        "Created analytics dashboards",
        "Improved UI performance and mentored interns"
      ]
    },
    {
      role: "Frontend Developer Intern",
      company: "IBM SkillsBuild",
      start: "Jun 2024",
      end: "Aug 2024",
      highlights: [
        "Developed ChemFuse",
        "Implemented search and filters",
        "Led frontend deployment and improved performance"
      ]
    },
    {
      role: "Web Developer",
      company: "ACM USICT Chapter",
      start: "Dec 2022",
      end: "Jan 2024",
      highlights: [
        "Maintained chapter website",
        "Built event systems and leaderboards",
        "Improved SEO and engagement"
      ]
    }
  ],
  links: {
    github: "https://github.com/Riteshkrdivedi",
    linkedin: "https://www.linkedin.com/in/ritesh-kumar-divedi",
    portfolio: "https://riteshkrdivedi.com",
    resume: "https://drive.google.com/file/d/1GxChVmYMiC0-TCa9Bwefjv6vbkb_XBZ0/view"
  }
};

const run = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required");
  }

  await mongoose.connect(process.env.MONGODB_URI);
  await Profile.deleteMany({});
  await Profile.create(data);
  await mongoose.disconnect();
  console.log("Seed complete");
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});