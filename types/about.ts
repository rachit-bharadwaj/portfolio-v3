import { ElementType } from "react";

export type OverviewCardProps = {
  title: string;
  value: string;
  Icon: ElementType;
  href: string;
};

export type EducationCardProps = {
  title: string;
  school: string;
  startDate: string;
  endDate: string;
  grade: string;
};

export type SkillCardProps = {
  title: string;
  icons: SkillIcon[];
};

export type SkillIcon = {
  icon: string;
  name: string;
};
