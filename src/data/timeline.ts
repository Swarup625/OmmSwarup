export interface TimelineItem {
  year: string;
  phase: string;
  title: string;
  description: string;
  highlights?: string[];
}

export const timelineData: TimelineItem[] = [
  {
    year: "2006 – 2021",
    phase: "PHASE 01 // FOUNDATIONS",
    title: "17 States, Homeschooling & Competitive Chess",
    description:
      "Born in Jharkhand and raised in constant motion across 17 Indian states due to my father's transferable job, with my mother serving as my first and primary teacher through Class 10. Competitive chess taught me foresight and composure — culminating in representing KVS at the SGFI National Chess Championship (after placing 7th out of 137 at KVS Nationals) and my state at the All India Open U-17.",
    highlights: [
      "Lived across 17 Indian states",
      "SGFI U-15 Chess National Representative",
      "VOLT AIR 2 & Technothlon City Topper (2021)",
    ],
  },
  {
    year: "2021 – 2023",
    phase: "PHASE 02 // OLYMPIADS & ATL LABS",
    title: "Science Olympiads & First Hardware Builds",
    description:
      "Prepared for national mathematics and science olympiads — qualifying for the Regional Mathematical Olympiad (RMO 2023), earning IOQM Merit certificates, topping IAPT NSEA/NSEC centres, ranking AIR 5 in IIT Roorkee's GambitoR'23, and placing #139 globally (#7 solo in Category C) in Physics Brawl Online. At the KV ATL Lab, I built my first Arduino UNO smart dustbin.",
    highlights: [
      "RMO 2023 Qualifier (HBCSE–TIFR)",
      "GambitoR'23 AIR 5 · Physics Brawl Global #139",
      "First Arduino & ATL Tinkerpreneur builds",
    ],
  },
  {
    year: "2023 – 2025",
    phase: "PHASE 03 // JEE & IIT MADRAS",
    title: "Online JEE Preparation & Dual-Degree Beginning",
    description:
      "Supported by a scholarship, I prepared for JEE completely online for two years while starting IIT Madras's B.S. in Data Science (Top 1% Qualifier). Scored 99.16 %ile (AIR 9306) in JEE Main 2025 and AIR 7231 in JEE Advanced 2025. Choosing 'Branch over Brand', I joined Electronics & Instrumentation Engineering at NIT Rourkela so I could build directly at the intersection of circuits and AI.",
    highlights: [
      "JEE Main 99.16 %ile · JEE Advanced AIR 7231",
      "IIT Madras B.S. Data Science (2024–2029)",
      "Branch over Brand: EIE at NIT Rourkela",
    ],
  },
  {
    year: "2025 – Jul 2026",
    phase: "PHASE 04 // HARDWARE & WIRELESS LABS",
    title: "5G MEC at NIT Rourkela & LoRa D2D at IIT Bhubaneswar",
    description:
      "Completed my Winter Research Internship at NIT Rourkela's ECE Dept. integrating AQMS & WQMS IoT nodes with a 5G MEC platform, then served as an IoT Developer and Summer Research Intern at IIT Bhubaneswar's Wireless Communication Lab (SECS), building multi-hop LoRa SX1262 D2D networks with rateless coding and semantic wildlife transmission.",
    highlights: [
      "Winter Research Intern — NIT Rourkela (5G MEC)",
      "Summer Research Intern — IIT Bhubaneswar (LoRa D2D)",
      "Vahaan Kavach patent draft submitted",
    ],
  },
  {
    year: "Aug 2026 – Present",
    phase: "PHASE 05 // SEMANTIC AI, QML & IMC 2026",
    title: "National Podiums, IEEE Acceptance & arXiv Preprints",
    description:
      "As an Undergraduate Student Researcher at NIT Rourkela, I represented our 5G Use Case Lab at India Mobile Congress (IMC) 2026 (Top 10 of 100 labs) and won 1st Runner-Up in the DoT 5G Innovation Hackathon with Team GuardNet. Published two arXiv preprints (PRISM & Beyond Raw IQ), had my first IEEE paper accepted at 4th IEEE NICE-TEAS 2026, and am actively submitting research to IEEE TII, CVPR 2027, and NCC 2027.",
    highlights: [
      "1st Runner-Up — DoT 5G Innovation Hackathon (IMC 2026)",
      "Accepted at 4th IEEE NICE-TEAS 2026",
      "2 arXiv Preprints · 5 Manuscripts Under Review",
    ],
  },
];
