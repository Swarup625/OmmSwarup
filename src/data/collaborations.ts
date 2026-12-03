export interface CollaborationProject {
  title: string;
  description: string;
  status: "Open" | "Closed";
  domain: string;
  skills: string[];
  deliverables: string[];
}

export const collaborations: CollaborationProject[] = [
  {
    title: "Distributed OS for LoRaWAN & D2D Networks",
    description:
      "Building a lightweight distributed operating and scheduling layer for cooperative multi-hop LoRa device-to-device communication and resilient OTA updates.",
    status: "Open",
    domain: "Wireless Systems",
    skills: ["Python", "LoRa SX1262", "Networking", "Raspberry Pi", "Linux", "Git"],
    deliverables: [
      "Cooperative routing & duty-cycle aware packet scheduler",
      "Rateless-coded OTA firmware dissemination tests",
    ],
  },
  {
    title: "Water Quality Management System with Semantic Digital Twin",
    description:
      "Extending AquaTwin-Secure with real-time edge sensor nodes, anomaly resilience against FDI attacks, and interactive digital twin telemetry.",
    status: "Open",
    domain: "Cyber-Physical AI",
    skills: ["ESP32", "IoT", "Machine Learning", "PyTorch", "Raspberry Pi"],
    deliverables: [
      "Low-power field telemetry & edge inference pipeline",
      "Real-time anomaly visualization & forecasting benchmarks",
    ],
  },
  {
    title: "Quantum Kernels & Semantic RF Classification Benchmarks",
    description:
      "Exploring hybrid quantum-classical fidelity kernels and compact semantic embeddings for task-oriented RF signal classification under low SNR.",
    status: "Open",
    domain: "Quantum & Semantic AI",
    skills: ["Python", "PyTorch", "Quantum ML", "Signal Processing", "RF Systems"],
    deliverables: [
      "Reproducible SNR ablation & compression-accuracy Pareto curves",
      "Lightweight semantic encoder-decoder modules",
    ],
  },
];
