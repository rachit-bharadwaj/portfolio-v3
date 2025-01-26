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
