import { industryExperience } from "@/constants/experience";
import { personalProjects, professionalProjects } from "@/constants/portfolio";
import { ExperienceProps } from "@/types/experience";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Helper function to parse month string to number
const parseMonth = (monthStr: string): number => {
  const months: { [key: string]: number } = {
    // Abbreviated months
    JAN: 0,
    FEB: 1,
    MAR: 2,
    APR: 3,
    MAY: 4,
    JUN: 5,
    JUL: 6,
    AUG: 7,
    SEP: 8,
    OCT: 9,
    NOV: 10,
    DEC: 11,
    // Full month names
    JANUARY: 0,
    FEBRUARY: 1,
    MARCH: 2,
    APRIL: 3,
    JUNE: 5,
    JULY: 6,
    AUGUST: 7,
    SEPTEMBER: 8,
    OCTOBER: 9,
    NOVEMBER: 10,
    DECEMBER: 11,
  };
  return months[monthStr.toUpperCase()] || 0;
};

// Helper function to calculate total months between two dates
const calculateMonths = (startDate: string, endDate: string): number => {
  const [startMonth, startYear] = startDate.split(" ");
  const startMonthNum = parseMonth(startMonth);
  const startYearNum = parseInt(startYear);

  let endMonthNum: number;
  let endYearNum: number;

  if (endDate.toLowerCase() === "present") {
    const now = new Date();
    endMonthNum = now.getMonth();
    endYearNum = now.getFullYear();
  } else {
    const [endMonthStr, endYearStr] = endDate.split(" ");
    endMonthNum = parseMonth(endMonthStr);
    endYearNum = parseInt(endYearStr);
  }

  const totalMonths =
    (endYearNum - startYearNum) * 12 + (endMonthNum - startMonthNum);
  return totalMonths;
};

// Calculate total experience in years (Full-Time only)
export const calculateTotalExperience = (): string => {
  let totalMonths = 0;

  // Add industry experience (only full-time)
  industryExperience.forEach((exp: ExperienceProps) => {
    if (exp.duration && exp.employmentType === "Full-Time") {
      const [start, end] = exp.duration.split(" - ");
      totalMonths += calculateMonths(start, end);
    }
  });

  const years = (totalMonths / 12).toFixed(1);
  return `${years}+ ${parseFloat(years) === 1 ? "year" : "years"}`;
};

// Calculate total projects
export const calculateTotalProjects = (): string => {
  const total = personalProjects.length + professionalProjects.length;
  return `${total}`;
};
