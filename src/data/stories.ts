export interface StoryEssay {
  id: string;
  tag: string;
  title: string;
  summary: string;
  paragraphs: string[];
}

export const lifeStories: StoryEssay[] = [
  {
    id: "branch-over-brand",
    tag: "ESSAY // PHILOSOPHY",
    title: "Branch over Brand: Why I Chose NIT Rourkela EIE",
    summary:
      "Choosing Electronics & Instrumentation Engineering at NIT Rourkela alongside IIT Madras Data Science over non-circuital seats.",
    paragraphs: [
      "After JEE counseling presents the classic crossroads between institution brand and engineering discipline, I anchored on one principle: Branch over Brand. An institution is the platform, but your branch defines the circuits, math, labs, and projects you live inside for four years.",
      "My curiosity lives where physical instruments meet intelligent algorithms — sensors, embedded systems, wireless protocols, and machine learning. Pursuing B.Tech. in EIE at NIT Rourkela in parallel with B.S. in Data Science at IIT Madras lets me own both ends of the stack: the hardware that captures reality and the models that reason over it.",
    ],
  },
  {
    id: "jee-final-day",
    tag: "STORY // ENDURANCE",
    title: "JEE Advanced Final Day: Strategy Under Pressure",
    summary:
      "A test of composure across vanishing exam timers, a broken car between papers, and last-minute seat switches.",
    paragraphs: [
      "Paper 1 demanded tactical pacing — leaning on advanced calculus speed in Maths, catching a subtle Hall-effect assumption in Physics, and banking extra review minutes from Chemistry. Then the midday break turned chaotic: scribble-pad disputes, a car breakdown in the heat while grabbing pizza, and sudden Paper 2 seat changes.",
      "Paper 2 became pure endurance — flagging tough Maths early, protecting accuracy in Physics, and using a fast Chemistry pass to unlock a decisive 15-minute final sweep. Walking out exhausted, the day taught me that composure under unexpected failure matters as much as preparation.",
    ],
  },
  {
    id: "seventeen-states",
    tag: "ORIGINS // ADAPTABILITY",
    title: "17 States, Self-Driven Study & Chess Discipline",
    summary:
      "Growing up across India, homeschooling through Class 10, and learning strategic patience at national chess boards.",
    paragraphs: [
      "Born in Jharkhand and moving across 17 Indian states with my family, stability came from curiosity rather than staying in one place. My mother guided my education until Class 10, after which a scholarship enabled two years of completely online JEE preparation using MIT OpenCourseWare (8.01SC, 8.02, 18.01SC, 18.02SC) and deep reading.",
      "Competing in chess up to the KVS Nationals (7th out of 137) and the SGFI National Championship instilled the same mindset I now bring to systems research: think several hops ahead, manage constraints, and stay calm when the board turns sharp.",
    ],
  },
];
