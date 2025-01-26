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
    <header className="hidden lg:flex items-center gap-5 justify-between sticky top-0">
      {navItems.map(({ href, name }) => (
        <h2
          key={name}
          className={cn(
            "text-2xl font-bold",
            path === href ? "opacity-100" : "opacity-0"
          )}
        >
          {name}
        </h2>
      ))}

      <nav className="flex gap-5 items-center">
        {navItems.map(({ href, name }) => (
          <Link key={name} href={href}>
            <p className={cn("text-sm", path === href && "hidden")}>{name}</p>
          </Link>
        ))}
      </nav>
    </header>
  );
}
