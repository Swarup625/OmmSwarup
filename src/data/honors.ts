export type HonorCategory =
  | "Hackathons & National Showcases"
  | "Olympiads & STEM Competitions"
  | "Sports & Leadership";

export interface HonorItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: HonorCategory;
  highlight?: string;
  credentialUrl?: string;
}

export const honors: HonorItem[] = [
  {
    id: "imc-5g-hackathon",
    title: "1st Runner-Up — 5G Innovation Hackathon (Team GuardNet)",
    issuer: "Department of Telecommunication (DoT), Govt. of India · IMC 2026",
    date: "2026",
    category: "Hackathons & National Showcases",
    highlight: "National Podium",
  },
  {
    id: "imc-lab-showcase",
    title: "IMC 2026 Showcase — Top 10 of 100 Indian 5G Labs",
    issuer: "India Mobile Congress (IMC) 2026 · NIT Rourkela 5G Use Case Lab",
    date: "2026",
    category: "Hackathons & National Showcases",
    highlight: "Gold Delegate",
  },
  {
    id: "aquatwin-imc",
    title: "AquaTwin-Secure Industry Showcase at IMC 2026",
    issuer: "India Mobile Congress (IMC) 2026",
    date: "2026",
    category: "Hackathons & National Showcases",
  },
  {
    id: "rmo-2023",
    title: "Regional Mathematical Olympiad (RMO) Qualifier",
    issuer: "HBCSE – TIFR",
    date: "Oct 2023",
    category: "Olympiads & STEM Competitions",
    highlight: "National Olympiad",
  },
  {
    id: "gambitor-23",
    title: "GambitoR'23 — All India Rank 5 (Athenox Inception Round)",
    issuer: "IIT Roorkee",
    date: "Nov 2023",
    category: "Olympiads & STEM Competitions",
    highlight: "AIR 5",
    credentialUrl:
      "https://drive.google.com/file/d/1eUlKZDpf8_aA24f3U4eSh8Avbch9-kn5/view?usp=sharing",
  },
  {
    id: "physics-brawl-2023",
    title: "Physics Brawl Online 2023 — Global Rank 139 (#7 Solo Category C)",
    issuer: "FYKOS",
    date: "Dec 2023",
    category: "Olympiads & STEM Competitions",
    highlight: "Global #139 · Solo #7",
  },
  {
    id: "iitm-qualifier",
    title: "Top 1% in IITM B.S. Degree Qualifier Test",
    issuer: "IIT Madras",
    date: "Jul 2023",
    category: "Olympiads & STEM Competitions",
    highlight: "Top 1%",
    credentialUrl:
      "https://drive.google.com/file/d/1ThI2lG7z_HYZtjSCEtMkfS1pyj26tR7z/view?usp=sharing",
  },
  {
    id: "iapt-nsec-2023",
    title: "IAPT NSEC 2023 Centre Topper",
    issuer: "Indian Association of Physics Teachers (IAPT)",
    date: "Feb 2024",
    category: "Olympiads & STEM Competitions",
    credentialUrl:
      "https://drive.google.com/file/d/102grHTdnt5F5xSPAUV8BD5qq0MLDqFzz/view?usp=sharing",
  },
  {
    id: "iapt-nsea-2023",
    title: "IAPT NSEA 2023 & 2022 Centre Topper",
    issuer: "Indian Association of Physics Teachers (IAPT)",
    date: "Feb 2024",
    category: "Olympiads & STEM Competitions",
    credentialUrl:
      "https://drive.google.com/file/d/1figNJClz80rpTFgK-FSK78rEbFVZnlzE/view?usp=sharing",
  },
  {
    id: "tosc-2023",
    title: "Top 100 (Pool C) in Techkriti Open School Championship (TOSC'23)",
    issuer: "IIT Kanpur",
    date: "Dec 2023",
    category: "Olympiads & STEM Competitions",
    credentialUrl:
      "https://drive.google.com/file/d/1j6_nZ2_YQ4NWHP7byYZf-h3JQykXmGRT/view?usp=sharing",
  },
  {
    id: "ioqm-merit",
    title: "IOQM Merit Certificate (2021 & 2023)",
    issuer: "HBCSE – TIFR",
    date: "Dec 2023",
    category: "Olympiads & STEM Competitions",
    credentialUrl:
      "https://drive.google.com/file/d/1o96Oh3tFXysD1b932KprfPT7oHYxy-zk",
  },
  {
    id: "vvm-state-rank-4",
    title: "Vidyarthi Vigyan Manthan (VVM) — State Rank 4 & District Topper",
    issuer: "VVM",
    date: "Dec 2022",
    category: "Olympiads & STEM Competitions",
    credentialUrl:
      "https://drive.google.com/file/d/1_G-zB0jnMaFAqJVVQGnreYLPRu4J77J4/view?usp=sharing",
  },
  {
    id: "technothlon-2021",
    title: "Technothlon City Topper",
    issuer: "IIT Guwahati",
    date: "Aug 2021",
    category: "Olympiads & STEM Competitions",
    credentialUrl:
      "https://drive.google.com/file/d/1HPrTgNuPHAXaqzyY2Yl2A4nb7aeGQtJI/view?usp=sharing",
  },
  {
    id: "atl-tinkerpreneur",
    title: "ATL Tinkerpreneur Participant",
    issuer: "Cisco & Atal Innovation Mission",
    date: "Oct 2021",
    category: "Olympiads & STEM Competitions",
    credentialUrl:
      "https://hyperstack.id/credential/074459ec-dc16-424f-8cdc-edae4e7ccb04",
  },
  {
    id: "volt-air-2",
    title: "VOLT All India Rank 2 (Class 10)",
    issuer: "Vedantu",
    date: "Mar 2021",
    category: "Olympiads & STEM Competitions",
    credentialUrl:
      "https://drive.google.com/file/d/11vGAlWu3kFk28UZ2caYnL1RyYojbMUOQ/view?usp=sharing",
  },
  {
    id: "sgfi-chess",
    title: "SGFI National Chess Championship Representative (U-15)",
    issuer: "School Games Federation of India / Kendriya Vidyalaya Sangathan",
    date: "2019",
    category: "Sports & Leadership",
    highlight: "National Level",
  },
  {
    id: "kvs-nationals-chess",
    title: "7th / 137 at KVS National Chess Championship (Ernakulam Region)",
    issuer: "Kendriya Vidyalaya Sangathan",
    date: "2019",
    category: "Sports & Leadership",
  },
  {
    id: "all-india-open-chess",
    title: "State Representative — All India Open Chess Tournament (U-17)",
    issuer: "All India Open Chess",
    date: "2019",
    category: "Sports & Leadership",
  },
];
