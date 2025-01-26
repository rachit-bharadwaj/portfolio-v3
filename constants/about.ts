import { OverviewCardProps } from "@/types/about";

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
