import { EducationCardProps, OverviewCardProps } from "@/types/about";

// icons
import { BriefcaseBusiness, Code2 } from "lucide-react";

export const overviewCards: OverviewCardProps[] = [
  {
    title: "Experience",
    value: "1 year+",
    Icon: BriefcaseBusiness,
    href: "/experience",
  },
  {
    title: "Projects",
    value: "10+",
    Icon: Code2,
    href: "/projects",
  },
];

export const educationCards: EducationCardProps[] = [
  {
    title: "B.Tech. Information Technology",
    school: "Veer Bahadur Singh Purvanchal University, Jaunpur",
    startDate: "DEC 2020",
    endDate: "MAY 2024",
    grade: "7.13 CGPA",
  },
  {
    title: "Class 12",
    school: "Harmilap Mission School, Kanpur",
    startDate: "APR 2019",
    endDate: "MAR 2020",
    grade: "7.26 CGPA",
  },
  {
    title: "Class 10",
    school: "Harmilap Mission School, Kanpur",
    startDate: "APR 2017",
    endDate: "MAR 2018",
    grade: "9.57 CGPA",
  },
];
