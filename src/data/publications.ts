export type PublicationStatus = "Accepted" | "Preprint" | "Under Review";

export interface Publication {
  id: string;
  title: string;
  venue: string;
  status: PublicationStatus;
  year: string;
  tags: string[];
  summary: string;
  metrics?: string;
  pdfUrl?: string;
  arxivUrl?: string;
  codeUrl?: string;
}

export const publications: Publication[] = [
  {
    id: "nice-teas-2026",
    title:
      "A Digital Twin Framework for River Water Quality Monitoring, Forecasting and Anomaly Detection",
    venue: "4th IEEE NICE-TEAS 2026",
    status: "Accepted",
    year: "2026",
    tags: ["Digital Twin", "LSTM", "Random Forest", "Water Quality"],
    summary:
      "Proposes a data-driven digital twin architecture combining sensor telemetry, multi-model forecasting, and anomaly detection for river water quality monitoring.",
    codeUrl: "https://github.com/Swarup625/WQMS_Digital_Twin",
  },
  {
    id: "arxiv-beyond-raw-iq",
    title:
      "Beyond Raw IQ: Compact Semantic Representations for Task Oriented Automatic Modulation Classification",
    venue: "arXiv Preprint (arXiv:2611.28813)",
    status: "Preprint",
    year: "2026",
    tags: ["Semantic Communication", "RF Signals", "AMC", "Compression"],
    summary:
      "Evaluates learned semantic representations (dims 4–64) versus 2048-dim raw IQ samples for Automatic Modulation Classification across SNR regimes.",
    metrics: "128× compression (99.22% reduction at 16-dim) · 49.22 ± 0.52% accuracy",
    arxivUrl: "https://arxiv.org/abs/2611.28813",
    pdfUrl: "https://arxiv.org/pdf/2611.28813",
  },
  {
    id: "arxiv-prism",
    title:
      "PRISM: A Post-Prediction Reliability Framework for Evidence-Guided Correction and Selective Abstention",
    venue: "arXiv Preprint (arXiv:2611.18127)",
    status: "Preprint",
    year: "2026",
    tags: ["Reliability", "Selective Abstention", "Calibration", "ML"],
    summary:
      "Introduces a model-agnostic post-prediction reliability pipeline that estimates error risk, retrieves corroborating historical evidence, verifies corrections, or abstains.",
    metrics: "82.4% selective accuracy @ 88.5% coverage · ECE 0.019 · Brier 0.126",
    arxivUrl: "https://arxiv.org/abs/2611.18127",
    pdfUrl: "https://arxiv.org/pdf/2611.18127",
    codeUrl: "https://github.com/Swarup625/prism_v1",
  },
  {
    id: "ieee-comm-letters-semantic-amc",
    title:
      "Task-Oriented Semantic Compression of Raw Radio-Frequency I/Q Streams for Automatic Modulation Classification",
    venue: "IEEE Communications Letters",
    status: "Under Review",
    year: "2026",
    tags: ["Semantic Compression", "RF I/Q Streams", "AMC", "Wireless AI"],
    summary:
      "Investigates task-oriented semantic compression of raw radio-frequency I/Q waveforms for bandwidth-efficient Automatic Modulation Classification.",
  },
  {
    id: "ieee-tii-aquatwin",
    title:
      "AquaTwin-Secure: A Forecast-Driven Secure Semantic Digital Twin for Communication-Efficient and FDI-Resilient River Water Quality Monitoring",
    venue: "IEEE Transactions on Industrial Informatics",
    status: "Under Review",
    year: "2026",
    tags: ["Semantic Digital Twin", "GRU", "Isolation Forest", "FDI Security"],
    summary:
      "Integrates multi-horizon dissolved oxygen forecasting, semantic feature reduction, and false-data-injection (FDI) resilience for trustworthy cyber-physical monitoring.",
    codeUrl: "https://github.com/Swarup625/AquaTwin-Secure",
  },
  {
    id: "lorawan-ota-d2d",
    title:
      "Experimental Evaluation of Over-the-Air Firmware Update in LoRaWAN with Device-to-Device Cooperation",
    venue: "Submitted — Under Review",
    status: "Under Review",
    year: "2026",
    tags: ["LoRaWAN", "D2D Cooperation", "OTA Firmware", "Rateless Coding"],
    summary:
      "Evaluates cooperative multi-hop LoRa device-to-device firmware dissemination under practical duty-cycle and bandwidth constraints using Raspberry Pi and SX1262 hardware.",
    codeUrl: "https://github.com/Swarup625/LoRa-D2D-Communication",
  },
  {
    id: "ieee-jhicon-elephant",
    title:
      "Adaptive Multi-Model AI Inference for Real-Time Elephant Detection Using 5G Multi-access Edge Computing",
    venue: "IEEE JHICON-2027",
    status: "Under Review",
    year: "2026",
    tags: ["5G MEC", "Edge AI", "Computer Vision", "Wildlife Safety"],
    summary:
      "Designs an adaptive multi-model inference architecture deployed on 5G MEC nodes for low-latency real-time elephant detection and human-wildlife conflict mitigation.",
  },
  {
    id: "ncc-quantum-amc",
    title:
      "Quantum Fidelity Kernels for Automatic Modulation Classification: An Empirical Evaluation",
    venue: "NCC 2027",
    status: "Under Review",
    year: "2026",
    tags: ["Quantum ML", "Quantum Kernels", "RF Signals", "AMC"],
    summary:
      "Empirically benchmarks quantum fidelity kernel methods for classifying wireless RF modulation schemes in compact feature spaces.",
  },
  {
    id: "cvpr-prism",
    title:
      "PRISM: Evidence-Guided Prediction Reliability and Self-Correction for Visual Recognition",
    venue: "CVPR 2027",
    status: "Under Review",
    year: "2026",
    tags: ["Computer Vision", "ResNet-50", "ViT-Small", "Self-Correction"],
    summary:
      "Extends PRISM to visual recognition on CIFAR-100 using ResNet-50 as primary predictor and ViT-Small as an independent complementary evidence verifier.",
    codeUrl: "https://github.com/Swarup625/prism_v1",
  },
];
