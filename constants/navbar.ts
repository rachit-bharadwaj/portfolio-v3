import { BottomNavItem } from "@/types/navbar";

// icons
import { Dock, File, MessageCircle, Podcast, User2 } from "lucide-react";

export const bottomNavItems: BottomNavItem[] = [
  {
    name: "About",
    href: "/about",
    Icon: User2,
  },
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
