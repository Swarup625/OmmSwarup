export interface EducationItem {
  institution: string;
  shortName: string;
  degree: string;
  period: string;
  grade: string;
  rollNo?: string;
  mode?: string;
  highlights?: string[];
}

export interface ProfileData {
  name: string;
  role: string;
  headline: string;
  location: string;
  email: string;
  summary: string;
  shortBio: string;
  links: {
    github: string;
    linkedin: string;
    scholar: string;
    orcid: string;
    resume: string;
    contactForm: string;
    collaborateForm: string;
    googleSite: string;
  };
  researchInterests: string[];
  education: EducationItem[];
  languages: { name: string; level: string }[];
  testScores: { exam: string; score: string; rank: string; date: string }[];
  clubs: { role: string; org: string; period: string; note?: string }[];
}

export const profile: ProfileData = {
  name: "Omm Swarup",
  role: "Student Researcher & Systems Developer",
  headline: "AI/ML for Communication Systems • Semantic Communications • Edge AI • Quantum Tech",
  location: "Rourkela, Odisha, India",
  email: "ommswarup2005@gmail.com",
  shortBio:
    "Dual-degree undergraduate pursuing B.Tech. in Electronics & Instrumentation Engineering at NIT Rourkela and B.S. in Data Science & Applications at IIT Madras — building cyber-physical systems where embedded hardware meets intelligent algorithms.",
  summary:
    "I am simultaneously pursuing a B.Tech. in Electronics and Instrumentation Engineering at NIT Rourkela and a B.S. in Data Science and Applications at IIT Madras. My work sits at the boundary where physical sensors, wireless protocols (LoRa, 5G MEC), and machine learning converge — building instruments that sense the real world and semantic AI pipelines that reason over them efficiently.",
  links: {
    github: "https://github.com/Swarup625",
    linkedin: "https://www.linkedin.com/in/omm-swarup-211987201/",
    scholar: "https://scholar.google.com/citations?user=nwXRHEMAAAAJ&hl=en&oi=sra",
    orcid: "https://orcid.org/0009-0004-1753-5017",
    resume: "/resume.pdf",
    contactForm:
      "https://docs.google.com/forms/d/e/1FAIpQLSemooktdF3s1Rh3n1GdWES63_YFQwHc_Mx78EviOdhncKITZQ/viewform?usp=dialog",
    collaborateForm:
      "https://docs.google.com/forms/d/e/1FAIpQLSdpXhqYi46U3ZfjyZqPqqqlvtosX9BLKfHrLTgXQq326kIZ4w/viewform?usp=dialog",
    googleSite: "https://sites.google.com/view/omm-swarup-iitm/",
  },
  researchInterests: [
    "Semantic Communication",
    "Quantum Machine Learning",
    "Deep Learning",
    "IoT & Embedded Systems",
    "Edge AI",
    "Wireless & Signal Processing",
  ],
  education: [
    {
      institution: "National Institute of Technology Rourkela",
      shortName: "NIT Rourkela",
      degree: "B.Tech. in Electronics and Instrumentation Engineering",
      period: "2025 – 2029",
      grade: "CGPA: 9.35 / 10",
      rollNo: "125EI0038",
      mode: "On-campus",
      highlights: [
        "Undergraduate Student Researcher — 5G Use Case Lab & Embedded AI",
        "Represented NIT Rourkela's 5G Use Case Lab at IMC 2026 (Top 10 of 100 Indian Labs)",
      ],
    },
    {
      institution: "Indian Institute of Technology Madras",
      shortName: "IIT Madras",
      degree: "B.S. in Data Science and Applications",
      period: "2024 – 2029",
      grade: "CGPA: 8.35 / 10",
      rollNo: "DS24f2000745",
      mode: "Hybrid",
      highlights: [
        "Top 1% in IITM BS Degree Qualifier Test",
        "Assistant Administrator — Shah Maat (IITM BS Chess Club)",
      ],
    },
    {
      institution: "Kendriya Vidyalaya",
      shortName: "KV (CBSE)",
      degree: "AISSCE (Higher Secondary Certificate)",
      period: "2013 – 2025",
      grade: "91.6% (458/500)",
      highlights: [
        "Regional Mathematical Olympiad (RMO) 2023 Qualifier",
        "SGFI U-15 Chess Representative (KVS)",
      ],
    },
  ],
  languages: [
    { name: "English", level: "Full Professional" },
    { name: "Hindi", level: "Native / Bilingual" },
    { name: "Bhojpuri", level: "Native / Bilingual" },
    { name: "Gujarati", level: "Elementary" },
    { name: "Marathi", level: "Elementary" },
  ],
  testScores: [
    {
      exam: "JEE Advanced 2025",
      score: "132 / 360",
      rank: "AIR 7231",
      date: "May 2025",
    },
    {
      exam: "JEE Main 2025",
      score: "99.16 %ile",
      rank: "AIR 9306",
      date: "Jan 2025",
    },
    {
      exam: "IITM BS Qualifier",
      score: "Top 1%",
      rank: "Merit Qualifier",
      date: "Jul 2023",
    },
  ],
  clubs: [
    {
      role: "Member",
      org: "The Knights Club — NIT Rourkela",
      period: "Sep 2025 – Aug 2026",
    },
    {
      role: "Member",
      org: "AWS Cloud Club — IIT Madras",
      period: "Sep 2024 – Sep 2025",
    },
    {
      role: "Member",
      org: "Google Developer Group — IIT Madras",
      period: "Aug 2024 – Sep 2025",
    },
    {
      role: "Assistant Administrator",
      org: "Shah Maat: IITM BS Chess Club",
      period: "Dec 2024 – Jan 2025",
      note: "Organising Team for Chess Mania in Margazhi'25",
    },
  ],
};
