export interface CollaborationProject {
  title: string;
  description: string;
  status: "Open" | "Closed";
  skills: string[];
}

export const collaborations: CollaborationProject[] = [
  {
    title: "An OS for LoRa WAN ",
    description: "A distributed operating system for LoRa communication.",
    status: "Open",
    skills: [
      "Python",
      "LoRa",
      "Networking",
      "Raspberry Pi",
      "Git",
    ],
  },

  {
    title: "Water Quality Management System with Digital Twin ",
    description: "IoT + AI/ML based water monitoring.",
    status: "Open",
    skills: [
      "ESP32",
      "IoT",
      "Machine Learning",
      "Raspberry Pi"
    ],
  },
];