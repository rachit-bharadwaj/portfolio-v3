"use client";

import { contactInfo, socialInfo } from "@/constants/infobar";
import { cn } from "@/lib/utils";
import { images } from "@/public/images";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function Infobar() {
  const pathname = usePathname();
  const isDsaPage = pathname === "/dsa";
  const prevPathnameRef = useRef<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  // Initialize state - start with a consistent default (false) to avoid hydration mismatch
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Load from localStorage and set initial state after mount
  useEffect(() => {
    setIsMounted(true);
    const savedState = localStorage.getItem("infobar-collapsed");
    if (savedState !== null) {
      setIsCollapsed(JSON.parse(savedState));
    } else if (isDsaPage) {
      // Default to collapsed on DSA page if no saved state
      setIsCollapsed(true);
    }
  }, [isDsaPage]);

  // Auto-collapse when navigating TO DSA page (not when already on it)
  useEffect(() => {
    if (!isMounted) return;

    const prevPathname = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    // Only auto-collapse if we're navigating TO DSA page from another page
    if (isDsaPage && prevPathname !== null && prevPathname !== "/dsa") {
      setIsCollapsed(true);
    }
  }, [pathname, isDsaPage, isMounted]);

  // Save state to localStorage when it changes (only after mount)
  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("infobar-collapsed", JSON.stringify(isCollapsed));
  }, [isCollapsed, isMounted]);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <section
      className={cn(
        "bg-primary rounded-xl border-gray-700 border flex flex-col gap-7 lg:h-full overflow-y-auto overflow-x-hidden transition-all duration-300 relative",
        "p-5 w-full lg:w-fit",
        isCollapsed && "lg:p-3 lg:w-fit",
      )}
    >
      {/* Toggle Button */}
      <button
        onClick={toggleCollapse}
        className="absolute -right-3 top-5 z-10 bg-purplish hover:bg-purplish/80 p-1.5 rounded-full border border-gray-700 transition-all duration-300 hidden lg:flex items-center justify-center"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isCollapsed ? (
          <ChevronRight className="h-4 w-4 text-white" />
        ) : (
          <ChevronLeft className="h-4 w-4 text-white" />
        )}
      </button>

      {/* Collapsed View (Desktop only) */}
      <div
        className={cn(
          "hidden lg:flex flex-col gap-5 items-center",
          !isCollapsed && "lg:hidden",
        )}
      >
        {/* Avatar */}
        <Link
          href="/"
          className="bg-dark-100 rounded-xl w-16 aspect-square p-2"
        >
          <Image
            src={images.me3}
            alt="avatar"
            width={500}
            height={500}
            className="h-fit w-full rounded-xl"
          />
        </Link>

        {/* Contact Icons */}
        <div className="flex flex-col gap-3">
          {contactInfo.map(({ Icon, href, label }) => (
            <Link
              key={href}
              href={href}
              target="_blank"
              className="bg-purplish/10 p-2 rounded-xl hover:bg-purplish/20 transition-all duration-300"
              title={label}
            >
              {Icon && <Icon className="text-purplish h-5 w-5" />}
            </Link>
          ))}
        </div>

        <hr className="hr w-full" />

        {/* Social Icons */}
        <div className="flex flex-col gap-3">
          {socialInfo.map(({ Icon, href, label }) => (
            <Link
              key={href}
              href={href}
              target="_blank"
              className="bg-dark-100 p-2 rounded-xl hover:scale-110 transition-all duration-300"
              title={label}
            >
              {Icon && <Icon className="h-5 w-5" />}
            </Link>
          ))}
        </div>
      </div>

      {/* Expanded View (Mobile always, Desktop when expanded) */}
      <div className={cn("flex flex-col gap-7", isCollapsed && "lg:hidden")}>
        {/* upper row of objects */}
        <div className="flex items-center gap-5 lg:flex-col lg:items-start">
          <Link
            href="/"
            className="bg-dark-100 rounded-xl w-36 aspect-square p-2 flex-shrink-0"
          >
            <Image
              src={images.me3}
              alt="avatar"
              width={500}
              height={500}
              className="h-full w-full object-cover rounded-xl"
            />
          </Link>

          <div className="flex flex-col gap-2">
            <div className="text-3xl font-bold md:text-4xl lg:text-5xl">
              Rachit <span className="text-purplish">Bharadwaj</span>
            </div>
            <span className="badge w-fit">Software Engineer</span>
          </div>
        </div>

        <hr className="hr" />

        {/* middle row of objects */}
        <div className="flex flex-col gap-3 lg:gap-7">
          {contactInfo.map(({ label, value, Icon, href }) => (
            <div key={label} className="flex gap-5 items-center">
              <div className="bg-purplish/10 p-2 rounded-xl">
                {Icon && <Icon className="text-purplish" />}
              </div>

              <div>
                <p className="uppercase text-sm text-gray-500">{label}</p>
                <Link
                  target="_blank"
                  href={href}
                  className="hover:text-purplish transition-all"
                >
                  {value}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <hr className="hr" />

        {/* social icons row */}
        <div className="flex gap-3">
          {socialInfo.map(({ Icon, href }) => (
            <Link
              key={href}
              href={href}
              target="_blank"
              className="bg-dark-100 p-2 rounded-xl hover:scale-110 transition-all duration-300"
            >
              {Icon && <Icon className="h-7 w-7" />}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
