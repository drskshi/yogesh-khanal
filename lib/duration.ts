export type YearMonth = {
  year: number;
  month: number;
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatMonth({ year, month }: YearMonth) {
  return `${MONTHS[month - 1]} ${year}`;
}

export function formatRange(start: YearMonth, end?: YearMonth) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"}`;
}

/** Inclusive calendar months, matching the durations previously published for these roles. */
export function inclusiveMonths(start: YearMonth, end: YearMonth) {
  return (end.year - start.year) * 12 + (end.month - start.month) + 1;
}

export function formatMonthSpan(totalMonths: number) {
  const safe = Math.max(1, totalMonths);
  const years = Math.floor(safe / 12);
  const months = safe % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} year${years === 1 ? "" : "s"}`);
  if (months) parts.push(`${months} month${months === 1 ? "" : "s"}`);
  return parts.join(" ");
}

export function currentYearMonth(date = new Date()): YearMonth {
  return { year: date.getFullYear(), month: date.getMonth() + 1 };
}
