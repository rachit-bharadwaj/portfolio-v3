import { NavItem } from "@/types/navbar";

// icons
import { Dock, File, MessageCircle, Podcast } from "lucide-react";

export const navItems: NavItem[] = [
  {
    name: "Resume",
    href: "/resume",
    Icon: File,
  },
  {
    name: "Portfolio",
    href: "/projects",
    Icon: Dock,
  },
  {
    name: "Blog",
    href: "/blog",
    Icon: Podcast,
  },
  {
    name: "Contact",
    href: "/contact",
    Icon: MessageCircle,
  },
];
