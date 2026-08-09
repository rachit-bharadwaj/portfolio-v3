"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// locals
import { navItems } from "@/constants/navbar";
import { cn } from "@/lib/utils";

export default function BottomNavbar() {
  const path = usePathname();

  return (
    <nav className="fixed bottom-0 w-full p-1 lg:hidden z-50">
      <div className="bg-glass bg-primary/70 p-3 rounded-xl border border-gray-700 flex items-center justify-evenly gap-3">
        {navItems.map(({ Icon, href, name }) => (
          <Link key={name} href={href}>
            <div
              className={cn(
                "flex flex-col items-center gap-1",
                path === href ? "bg-purplish/10 p-2 rounded-xl" : ""
              )}
            >
              <Icon className={cn(path === href && "h-7 w-7 text-purplish")} />
              <p
                className={cn(
                  "text-xs font-semibold",
                  path === href && "hidden"
                )}
              >
                {name}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </nav>
  );
}
