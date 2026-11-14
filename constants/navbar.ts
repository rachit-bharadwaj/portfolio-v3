import { NavItem } from "@/types/navbar";

// icons
import { BriefcaseBusiness, Dock, Podcast, Code } from "lucide-react";

export const navItems: NavItem[] = [
  {
    name: "Portfolio",
    href: "/portfolio",
    Icon: Dock,
  },
  {
    name: "Experience",
    href: "/experience",
    Icon: BriefcaseBusiness,
  },
  {
    name: "Blogs",
    href: "/blogs",
    Icon: Podcast,
  },
  // {
  //   name: "DSA",
  //   href: "/dsa",
  //   Icon: Code,
  // },
];
