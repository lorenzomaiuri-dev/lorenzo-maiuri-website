import type { ProfileData } from "@/lib/types";

export const profile: ProfileData = {
  meta: {
    name: "Lorenzo Maiuri",
    location: "Brescia, Italy",
    remote: "EU",
    languages: "Italian, English",
    availability: "2027",
    social: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/maiurilorenzo/" },
      { label: "GitHub", url: "https://github.com/lorenzomaiuri-dev" },
      { label: "Hugging Face", url: "https://huggingface.co/maiurilorenzo" },
      { label: "Kaggle", url: "https://www.kaggle.com/lorenzomaiuri" },
    ],
  },

  contact: {
    email: "maiurilorenzo@gmail.com",
    calUrl: "https://cal.com/lorenzo-maiuri-dev",
  },

  timeline: [
    {
      dateRange: "2025 to now",
      role: "AI & Platform Engineer",
      org: "Freelance",
      description:
        "A digital newspaper platform that runs in each customer's cloud, a news chatbot, a multi-tenant RAG platform and a document AI service.",
    },
    {
      dateRange: "2025 to 2026",
      role: "Technical trainer",
      org: "Freelance, alongside the projects",
      description:
        "A course on React and Claude for a team that had written most of its code with AI, and one on AWS development.",
    },
    {
      dateRange: "2022 to 2025",
      role: "Software Engineer & ICT Analyst",
      org: "Pharmaidea",
      description:
        "Moved the data warehouse from Oracle to PostgreSQL, trained a model that finds personal data in order notes, brought in CI/CD and automated tests, and moved the mobile app to .NET MAUI.",
    },
  ],

  education: [
    {
      dateRange: "2026 to now",
      role: "Master's degree in Artificial Intelligence",
      org: "Università degli Studi di Verona",
      description: "",
    },
    {
      dateRange: "2023 to 2026",
      role: "Bachelor's degree in Mathematics and Computer Science",
      org: "Università Cattolica del Sacro Cuore, Brescia",
      description: "",
    },
    {
      dateRange: "2016 to 2021",
      role: "Technical diploma in Computer Science, 100/100",
      org: "IIS Marzoli, Palazzolo sull'Oglio",
      description:
        "First system I ever shipped: a cloud-controlled alarm clock, first prize in a Brescia Chamber of Commerce contest.",
    },
  ],

  principles: [
    {
      title: "Start simple",
      description:
        "I look for the plainest design that solves the problem, and I'll say so when a piece of technology isn't worth its cost.",
    },
    {
      title: "Write it down",
      description:
        "Decisions, trade-offs and weekly progress go in writing, so nobody has to chase me to know where things are.",
    },
    {
      title: "Leave it usable",
      description:
        "Someone else will work on this code. Tests, documentation and automated releases are part of the job.",
    },
  ],

  credentials: [
    { title: "AWS Certified AI Practitioner", org: "Score 1000/1000, Early Adopter", year: "2025" },
    { title: "Hugging Face Agents Course", org: "Certificate of Excellence", year: "2025" },
    { title: "Machine Learning Scientist with Python", org: "DataCamp", year: "2024" },
  ],
};
