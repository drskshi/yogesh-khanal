import type { YearMonth } from "@/lib/duration";

export type Experience = {
  id: string;
  company: string;
  role: string;
  location?: string;
  start: YearMonth;
  end?: YearMonth;
  current?: boolean;
  summary: string;
  responsibilities?: string[];
  focus?: string[];
};

export const experiences: Experience[] = [
  {
    id: "asl",
    company: "ASL Management Services Company",
    role: "Business Development Manager",
    location: "Hounslow, United Kingdom",
    start: { year: 2025, month: 11 },
    current: true,
    summary:
      "Responsible for business development at ASL Management Services, with a brief covering client relationships, planning, market analysis, proposals and how the business is represented.",
    focus: [
      "Building and managing relationships",
      "Strategy and planning",
      "Market and competitive analysis",
      "Proposal and deal management",
      "Brand and business representation",
    ],
  },
  {
    id: "victory",
    company: "Victory Services Club",
    role: "Front of House",
    location: "Greater London, England, United Kingdom",
    start: { year: 2024, month: 4 },
    end: { year: 2025, month: 9 },
    summary:
      "Front of House at Victory Services Club, a private members' club in Greater London.",
  },
  {
    id: "intercontinental",
    company: "InterContinental Hotels & Resorts",
    role: "Team Leader, Meetings and Events",
    start: { year: 2024, month: 2 },
    end: { year: 2025, month: 3 },
    summary:
      "Led the meetings and events team, coordinating preparation and delivery so events ran smoothly and met client expectations.",
    responsibilities: [
      "Oversaw the coordination and execution of events.",
      "Led the event team, assigned responsibilities and checked that preparations met client expectations.",
      "Communicated with clients, vendors and internal departments on setup, catering and equipment.",
      "Monitored event timelines and dealt with on-site issues as they came up.",
      "Briefed staff, upheld safety protocols and maintained service standards through to guest satisfaction.",
    ],
  },
  {
    id: "sheraton",
    company: "Sheraton Hotels & Resorts",
    role: "Supervisor",
    location: "Bath Road, Harlington, Hayes, UB3 5BP, United Kingdom",
    start: { year: 2023, month: 2 },
    end: { year: 2024, month: 1 },
    summary:
      "Supervised daily food and beverage operations, balancing service standards, staffing and the practical running of the department.",
    responsibilities: [
      "Oversaw daily food and beverage operations so service ran smoothly.",
      "Managed staff schedules and maintained standards of food quality and hygiene.",
      "Trained and motivated the team, and handled guest complaints promptly.",
      "Coordinated with the kitchen and other departments for timely service.",
      "Monitored inventory and supplies, enforced safety regulations and assisted with event planning.",
      "Maintained sales and expense records.",
    ],
  },
  {
    id: "hilton",
    company: "Hilton Garden Inn",
    role: "Customer Service Team Lead",
    location: "Hatton, England, United Kingdom",
    start: { year: 2022, month: 4 },
    end: { year: 2023, month: 1 },
    summary:
      "Led the customer service team, coordinating the shift and stepping in when guests needed an issue resolved.",
    responsibilities: [
      "Guided and supervised service staff so guest service stayed efficient and consistent.",
      "Coordinated daily operations, assigned tasks and monitored performance against service standards.",
      "Trained new employees and resolved guest issues.",
      "Kept communication clear between the kitchen and the service team.",
      "Ensured compliance with hygiene and safety regulations and assisted with inventory control.",
    ],
  },
  {
    id: "landmark",
    company: "The Landmark London",
    role: "Head Banquet Waiter",
    start: { year: 2021, month: 2 },
    end: { year: 2022, month: 3 },
    summary:
      "Headed banquet service during events, coordinating the team so food and beverage service stayed orderly and attentive.",
    responsibilities: [
      "Oversaw the service team during events.",
      "Coordinated staff duties, managed table setups and made sure guest needs were met promptly.",
      "Communicated with the kitchen and event planners so service was timely.",
      "Handled guest requests and complaints.",
      "Helped train new staff.",
    ],
  },
];
