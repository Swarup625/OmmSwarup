export interface ResearchRole {
  id: string;
  role: string;
  lab: string;
  institution: string;
  location: string;
  period: string;
  type: "Internship" | "Ongoing Research" | "Engineering";
  focusTitle: string;
  bullets: string[];
  tech: string[];
}

export const researchExperience: ResearchRole[] = [
  {
    id: "nitr-undergrad-researcher",
    role: "Undergraduate Student Researcher",
    lab: "5G Use Case Lab & Intelligent Systems",
    institution: "National Institute of Technology Rourkela",
    location: "Rourkela, Odisha, India",
    period: "Aug 2026 – Present",
    type: "Ongoing Research",
    focusTitle:
      "Semantic Communication, Quantum ML for RF Signals, Secure Digital Twins & Reliability",
    bullets: [
      "Researching compact semantic representations and quantum fidelity kernels for RF Automatic Modulation Classification.",
      "Co-authored AquaTwin-Secure (semantic digital twin with FDI resilience) and PRISM (evidence-guided prediction reliability).",
      "Represented NIT Rourkela's 5G Use Case Lab at India Mobile Congress (IMC) 2026 — selected among Top 10 of 100 Indian labs.",
    ],
    tech: [
      "Semantic Communication",
      "Edge AI",
      "Digital Twins",
      "Quantum ML",
      "5G MEC",
      "PyTorch",
    ],
  },
  {
    id: "iitbbs-summer-intern",
    role: "Summer Research Intern",
    lab: "Wireless Communication Laboratory, SECS",
    institution: "Indian Institute of Technology Bhubaneswar",
    location: "Bhubaneswar, Odisha, India",
    period: "May 2026 – Jul 2026",
    type: "Internship",
    focusTitle:
      "LoRa-based D2D Communication & Semantic Communication for Efficient Image Transmission",
    bullets: [
      "Researched LoRa-based Device-to-Device (D2D) communication for reliable long-range file and image delivery without centralized infrastructure.",
      "Designed and implemented a distributed framework using Raspberry Pi and LoRa SX1262 transceivers with rateless coding.",
      "Evaluated multi-hop communication under LoRa duty-cycle constraints, analyzing packet recovery, latency, and compute overhead.",
      "Investigated semantic communication for wildlife detection by prioritizing task-relevant metadata over raw image payloads.",
    ],
    tech: [
      "Python",
      "Raspberry Pi",
      "LoRa SX1262",
      "Linux",
      "UART",
      "Rateless Coding",
      "D2D Multi-Hop",
    ],
  },
  {
    id: "nitr-iot-dev",
    role: "IoT Developer",
    lab: "5G Use Case Lab / Embedded Prototyping",
    institution: "National Institute of Technology Rourkela",
    location: "Rourkela, Odisha, India",
    period: "Jan 2026 – Jul 2026",
    type: "Engineering",
    focusTitle: "Edge Hardware Integration, Smart Safety Helmet & Cyber-Physical Testbeds",
    bullets: [
      "Engineered GuardNet — an IoT-enabled Smart Safety Helmet with Raspberry Pi 5, multi-sensor fusion, live camera streaming, and voice alerts (1st Runner-Up at DoT 5G Hackathon, IMC 2026).",
      "Developed embedded microcontroller pipelines across ESP32, ESP8266, Arduino, and Raspberry Pi connected to 5G MEC.",
    ],
    tech: ["Raspberry Pi 5", "ESP32", "Arduino", "5G MEC", "Microcontrollers", "IoT"],
  },
  {
    id: "nitr-winter-intern",
    role: "Winter Research Intern",
    lab: "Department of Electronics and Communication Engineering",
    institution: "National Institute of Technology Rourkela",
    location: "Rourkela, Odisha, India",
    period: "Dec 2025 – Jan 2026",
    type: "Internship",
    focusTitle: "Application Integration with 5G Multi-access Edge Computing (MEC)",
    bullets: [
      "Integrated environmental IoT applications (AQMS & WQMS) with a 5G MEC platform for low-latency deployment, processing, and telemetry.",
      "Configured communication workflows between edge nodes and MEC infrastructure using ESP8266 and Raspberry Pi.",
      "Evaluated end-to-end data acquisition, processing, and application communication across the 5G-enabled edge testbed.",
    ],
    tech: ["ESP8266", "Raspberry Pi", "Python", "Linux", "IoT", "5G MEC"],
  },
];
