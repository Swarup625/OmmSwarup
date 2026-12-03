export type ProjectDomain =
  | "Semantic & Wireless"
  | "Edge AI & Vision"
  | "IoT & Cyber-Physical"
  | "Web & Data";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  domain: ProjectDomain;
  period: string;
  affiliation: string;
  featured?: boolean;
  status?: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  paperUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "aquatwin-secure",
    title: "AquaTwin-Secure: Secure Semantic Digital Twin for Water Quality",
    subtitle: "Forecast-Driven Semantic Telemetry & FDI Anomaly Resilience",
    domain: "IoT & Cyber-Physical",
    period: "Feb 2026 – Aug 2026",
    affiliation: "NIT Rourkela",
    featured: true,
    status: "IEEE TII Under Review · IMC 2026 Showcase",
    description:
      "A secure semantic digital twin framework for predictive river water-quality monitoring combining GRU-based multi-horizon dissolved oxygen forecasting, semantic feature reduction, and false-data-injection (FDI) detection.",
    highlights: [
      "Reduced redundant sensor telemetry via task-relevant semantic feature compression while preserving prediction fidelity.",
      "Integrated temporal GRU forecasting and Isolation Forest anomaly detection to defend against false-data-injection attacks.",
      "Showcased live to industry stakeholders at India Mobile Congress (IMC) 2026.",
    ],
    tech: ["Python", "GRU", "Isolation Forest", "Digital Twin", "IoT", "Semantic Comm"],
    githubUrl: "https://github.com/Swarup625/AquaTwin-Secure",
  },
  {
    id: "prism",
    title: "PRISM: Prediction Reliability & Intelligent Self-Correction",
    subtitle: "Evidence-Guided Post-Prediction Verification & Selective Abstention",
    domain: "Edge AI & Vision",
    period: "Sep 2026 – Present",
    affiliation: "NIT Rourkela",
    featured: true,
    status: "arXiv Preprint · CVPR 2027 Under Review",
    description:
      "A model-agnostic post-prediction reliability framework that flags potentially wrong predictions, retrieves corroborating evidence, verifies candidate corrections, and selectively abstains under uncertainty.",
    highlights: [
      "Achieved 82.4% selective accuracy at 88.5% coverage (ECE 0.019, Brier 0.126) on out-of-time sequential benchmarks.",
      "Evaluated on CIFAR-100 visual recognition using ResNet-50 as primary predictor and ViT-Small as independent evidence model.",
      "Implemented candidate verification gates to prevent harmful interventions while boosting reliability.",
    ],
    tech: ["Python", "PyTorch", "ResNet-50", "ViT-Small", "Reliability", "Calibration"],
    githubUrl: "https://github.com/Swarup625/prism_v1",
    paperUrl: "https://arxiv.org/abs/2611.18127",
  },
  {
    id: "smart-safety-helmet",
    title: "GuardNet: 5G-Enabled Smart Safety Helmet",
    subtitle: "IoT-Based Real-Time Worker Hazard Monitoring & Voice Alerts",
    domain: "IoT & Cyber-Physical",
    period: "May 2026 – Sep 2026",
    affiliation: "NIT Rourkela",
    featured: true,
    status: "1st Runner-Up · DoT 5G Hackathon · Patent Draft In Prep",
    description:
      "An IoT-enabled industrial safety helmet powered by Raspberry Pi 5 that integrates multi-sensor telemetry, USB camera hazard detection, a live monitoring dashboard, and real-time voice-based worker safety alerts.",
    highlights: [
      "Won 1st Runner-Up at the DoT 5G Innovation Hackathon at India Mobile Congress (IMC) 2026 with Team GuardNet.",
      "Integrated multi-sensor telemetry and USB camera hazard detection over 5G MEC with a live web dashboard.",
      "Implemented real-time voice safety alerts; patent draft currently under preparation.",
    ],
    tech: ["Python", "Raspberry Pi 5", "5G MEC", "IoT", "Sensor Integration", "Edge Computing"],
    githubUrl: "https://github.com/Swarup625/safety_helmet",
  },
  {
    id: "lora-d2d",
    title: "LoRa-Based Device-to-Device (D2D) Communication Framework",
    subtitle: "Multi-Hop Cooperative Long-Range Wireless Delivery",
    domain: "Semantic & Wireless",
    period: "May 2026 – Jul 2026",
    affiliation: "IIT Bhubaneswar",
    featured: true,
    status: "Manuscript Under Review",
    description:
      "A distributed multi-node LoRa D2D communication framework featuring transmitter, receiver, and helper nodes with rateless coding for reliable infrastructure-free file and image delivery.",
    highlights: [
      "Built on Raspberry Pi and LoRa SX1262 transceivers over UART with cooperative multi-hop forwarding.",
      "Analyzed packet recovery, latency, and computational overhead under strict LoRa duty-cycle constraints.",
      "Extended to evaluate Over-the-Air (OTA) firmware updates in LoRaWAN via D2D cooperation.",
    ],
    tech: ["Python", "LoRa SX1262", "Raspberry Pi", "Rateless Coding", "UART", "D2D"],
    githubUrl: "https://github.com/Swarup625/LoRa-D2D-Communication",
  },
  {
    id: "semantic-wildlife",
    title: "Semantic Communication Framework for Wildlife Detection",
    subtitle: "Task-Relevant Metadata Extraction with YOLO & MobileSAM",
    domain: "Semantic & Wireless",
    period: "May 2026 – Jul 2026",
    affiliation: "IIT Bhubaneswar",
    status: "Manuscript Under Preparation",
    description:
      "An experimental semantic communication pipeline that extracts task-relevant wildlife semantics instead of transmitting full raw images across bandwidth-constrained IoT links.",
    highlights: [
      "Combined YOLO object detection and MobileSAM segmentation to extract class, confidence, bounding boxes, and RoI masks.",
      "Prioritized semantic metadata before wireless transmission for resource-constrained edge environments.",
    ],
    tech: ["Python", "YOLO", "MobileSAM", "Semantic Comm", "Computer Vision"],
    githubUrl:
      "https://github.com/Swarup625/Semantic-Communication-Framework-for-Wildlife-Detection",
  },
  {
    id: "amc-qml",
    title: "Semantic & Quantum ML for RF Automatic Modulation Classification",
    subtitle: "Compact Semantic RF Representations & Quantum Fidelity Kernels",
    domain: "Semantic & Wireless",
    period: "Aug 2026 – Present",
    affiliation: "NIT Rourkela",
    status: "arXiv Preprint · NCC 2027 Under Review",
    description:
      "Investigates compact semantic RF representations and quantum-enhanced fidelity kernels to classify wireless modulations efficiently compared to high-dimensional raw IQ samples.",
    highlights: [
      "Achieved 128× dimensionality compression (99.22% reduction at 16-dim vs. 2048-dim IQ) in Beyond Raw IQ.",
      "Benchmarked quantum fidelity kernel methods for empirical RF automatic modulation classification.",
    ],
    tech: ["Python", "Quantum ML", "Semantic Comm", "RF Systems", "Signal Processing"],
    paperUrl: "https://arxiv.org/abs/2611.28813",
  },
  {
    id: "adaptive-elephant-mec",
    title: "Adaptive Multi-Model AI Inference for Elephant Detection on 5G MEC",
    subtitle: "Low-Latency Edge Orchestration for Human-Wildlife Safety",
    domain: "Edge AI & Vision",
    period: "Jul 2026 – Sep 2026",
    affiliation: "NIT Rourkela",
    status: "IEEE JHICON-2027 Under Review",
    description:
      "An adaptive multi-model vision inference pipeline running on 5G Multi-access Edge Computing infrastructure for real-time wildlife intrusion detection.",
    highlights: [
      "Balances accuracy and inference latency across 5G edge nodes dynamically.",
      "Targets real-time early warning in bandwidth-sensitive field deployments.",
    ],
    tech: ["PyTorch", "5G MEC", "Edge AI", "Computer Vision"],
  },
  {
    id: "vahaan-kavach",
    title: "Vahaan Kavach — Integrated Vehicle Management & Safety",
    subtitle: "Embedded Vehicle Safety & Telemetry Platform",
    domain: "IoT & Cyber-Physical",
    period: "Mar 2026 – Jun 2026",
    affiliation: "NIT Rourkela",
    status: "Patent Draft Submitted",
    description:
      "An integrated embedded hardware-software environment for proactive vehicle monitoring, management, and rider safety using Raspberry Pi and Python.",
    highlights: [
      "Designed end-to-end embedded sensing and automated safety logic.",
      "Patent draft prepared and submitted for the proposed system architecture.",
    ],
    tech: ["Python", "Raspberry Pi", "PyTorch", "IoT", "Safety Systems"],
  },
  {
    id: "fire-smoke-yolo",
    title: "AI-Based Fire & Smoke Detection Camera",
    subtitle: "Real-Time YOLOv8 Hazard & Person Surveillance",
    domain: "Edge AI & Vision",
    period: "Jan 2026 – Feb 2026",
    affiliation: "NIT Rourkela",
    description:
      "A real-time YOLOv8-powered computer vision pipeline for simultaneous fire, smoke, and human detection optimized for edge deployment.",
    highlights: [
      "Trained and tuned YOLOv8 inference for early fire/smoke hazard alerting.",
      "Optimized frame processing pipeline with OpenCV for edge hardware.",
    ],
    tech: ["Python", "YOLOv8", "OpenCV", "Edge AI"],
    githubUrl: "https://github.com/Swarup625/Fire-and-Smoke-Detection-YOLO",
  },
  {
    id: "aqms-wqms-5g",
    title: "AQMS & WQMS Integrated with 5G MEC",
    subtitle: "Air & Water Quality Telemetry over Private 5G Edge",
    domain: "IoT & Cyber-Physical",
    period: "Dec 2025 – Jan 2026",
    affiliation: "NIT Rourkela",
    description:
      "Environmental air and water quality monitoring nodes built with ESP8266, Raspberry Pi, and gas/water sensors integrated into a 5G Multi-access Edge Computing testbed.",
    highlights: [
      "Configured end-to-end edge-to-MEC telemetry workflows during Winter Internship at NIT Rourkela.",
      "Formed the hardware foundation for later Digital Twin and AquaTwin-Secure research.",
    ],
    tech: ["ESP8266", "Raspberry Pi", "5G MEC", "IoT", "Sensors"],
    githubUrl: "https://github.com/Swarup625/AQMS",
  },
  {
    id: "delhi-airshed",
    title: "Delhi NCR Airshed Land-Use Classification",
    subtitle: "Satellite Earth Observation & Environmental ML",
    domain: "Web & Data",
    period: "Feb 2026 – Mar 2026",
    affiliation: "IIT Madras",
    description:
      "A geospatial machine learning pipeline analyzing land-use patterns across the Delhi NCR airshed from satellite imagery and land-cover datasets.",
    highlights: [
      "Processed geospatial rasters and land-cover polygons using GeoPandas, PyTorch, and Matplotlib.",
    ],
    tech: ["Python", "PyTorch", "GeoPandas", "Matplotlib", "Remote Sensing"],
    githubUrl: "https://github.com/Swarup625/delhi_airshed_landuse_classification",
  },
  {
    id: "exam-portal",
    title: "Exam Management Portal",
    subtitle: "Role-Based Scheduling, Examiner Slots & Result Publishing",
    domain: "Web & Data",
    period: "Sep 2026 – Present",
    affiliation: "IIT Madras",
    description:
      "Full-stack role-based academic examination platform serving Administrators, Examiners, and Students with automated slot booking, evaluation rubrics, and result publication.",
    highlights: [
      "Built with Flask backend, Vue.js frontend, Redis caching, and relational SQL storage.",
    ],
    tech: ["Flask", "Vue.js", "Redis", "SQL", "HTML"],
  },
  {
    id: "placement-portal",
    title: "Campus Placement Management Portal",
    subtitle: "Authentication, Drives & Recruiter-Student Dashboards",
    domain: "Web & Data",
    period: "Feb 2026 – Apr 2026",
    affiliation: "IIT Madras",
    description:
      "Web portal streamlining campus placement workflows using Flask and SQLAlchemy with role-based authentication and interactive dashboards.",
    highlights: [
      "Implemented student profiles, drive tracking, and administrative oversight.",
    ],
    tech: ["Flask", "SQLAlchemy", "Python", "SQL", "JavaScript"],
    githubUrl: "https://github.com/Swarup625/Placement-Portal",
  },
];
