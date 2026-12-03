export interface SkillCategory {
  id: string;
  label: string;
  code: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    code: "LANG // 01",
    items: ["Python", "C++", "C", "SQL", "Java", "HTML", "CSS", "JavaScript"],
  },
  {
    id: "ml-cv",
    label: "ML, Vision & Reliability",
    code: "AI_ML // 02",
    items: [
      "PyTorch",
      "YOLO (YOLOv8)",
      "MobileSAM",
      "OpenCV",
      "ResNet-50 / ViT",
      "GRU / LSTM",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "GeoPandas",
      "Quantum ML",
    ],
  },
  {
    id: "embedded",
    label: "Embedded & IoT Hardware",
    code: "HW_IOT // 03",
    items: [
      "Raspberry Pi 4 / 5",
      "ESP32",
      "ESP8266",
      "Arduino",
      "LoRa SX1262 / SX1276",
      "UART",
      "SPI",
      "I²C",
      "MQTT",
      "Sensor Integration",
    ],
  },
  {
    id: "comm",
    label: "Communication & Edge Systems",
    code: "COMM // 04",
    items: [
      "Semantic Communication",
      "LoRa / LoRaWAN",
      "D2D Multi-Hop",
      "5G MEC",
      "TCP/IP",
      "Rateless Coding",
      "Digital Twins",
      "RF Signal AMC",
    ],
  },
  {
    id: "tools",
    label: "Development & Engineering Tools",
    code: "DEV // 05",
    items: [
      "Flask",
      "Vue.js",
      "Redis",
      "SQLAlchemy",
      "SQLite",
      "Linux",
      "Git",
      "MATLAB",
      "Simulink",
      "ThingsBoard",
    ],
  },
];
