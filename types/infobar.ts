import { ElementType } from "react";

export type ContactInfo = {
  label: string;
  value: string;
  href: string;
  Icon: ElementType;
};

export type SocialInfo = {
  label?: string;
  href: string;
  Icon: ElementType;
};
