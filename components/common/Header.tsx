"use client";

// next
import Link from "next/link";
import { usePathname } from "next/navigation";

// locals
import { navItems } from "@/constants/navbar";
import { cn } from "@/lib/utils";

export default function Header() {
  const path = usePathname();

  return (
    <header className="hidden lg:flex items-center gap-5 justify-between">
      {navItems.map(({ href, name }) => (
        <h2
          key={name}
          className={cn(
            "text-5xl font-bold text-gray-400",
            path === href ? "opacity-100" : "opacity-0"
          )}
        >
          {name}
        </h2>
      ))}

      <nav className="flex gap-5 items-center bg-glass bg-primary/70 p-3 rounded-xl fixed right-5 border border-gray-700 justify-evenly">
        {navItems.map(({ href, name }) => (
          <Link
            key={name}
            href={href}
            className={cn("text-sm", path === href && "hidden")}
          >
            <p>{name}</p>
          </Link>
        ))}
      </nav>
    </header>
  );
}
