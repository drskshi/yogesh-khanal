import type { YearMonth } from "@/lib/duration";

export type EducationItem = {
  id: string;
  institution: string;
  qualification: string;
  subject: string;
  start: YearMonth;
  end: YearMonth;
  focus: string;
};

export const education: EducationItem[] = [
  {
    id: "beds",
    institution: "University of Bedfordshire",
    qualification: "Bachelor's Degree",
    subject: "Computer Science",
    start: { year: 2021, month: 1 },
    end: { year: 2024, month: 1 },
    focus:
      "A technical degree alongside operational hospitality work. It supports structured problem-solving and a more analytical approach to planning and decisions.",
  },
];
