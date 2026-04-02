"use client";

import { contactInfo, socialInfo } from "@/constants/infobar";
import { cn } from "@/lib/utils";
import { images } from "@/public/images";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";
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

  // Handle auto-collapse logic on navigation
  useEffect(() => {
    if (!isMounted) return;

    const isMobile = window.innerWidth < 1024;
    const prevPathname = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    // Only auto-collapse/expand when navigating between different pages
    if (prevPathname !== null && prevPathname !== pathname) {
      if (isMobile) {
        // On mobile, default to collapsed unless on home screen
        setIsCollapsed(pathname !== "/");
      } else if (isDsaPage && prevPathname !== "/dsa") {
        // Desktop auto-collapse for DSA
        setIsCollapsed(true);
      }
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
      {isMounted && (
        <button
          onClick={toggleCollapse}
          className={cn(
            "absolute z-20 bg-purplish hover:bg-purplish/80 p-1.5 rounded-full border border-gray-700 transition-all duration-300 flex items-center justify-center",
            "right-4 top-[50%] -translate-y-[50%]", // Center vertically on mobile header
            "lg:-right-3 lg:top-5 lg:translate-y-0", // Position on right edge for desktop sidebar
          )}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {/* Desktop Icons */}
          <div className="hidden lg:block">
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4 text-white" />
            ) : (
              <ChevronLeft className="h-4 w-4 text-white" />
            )}
          </div>
          {/* Mobile Icons */}
          <div className="lg:hidden block">
            {isCollapsed ? (
              <ChevronDown className="h-4 w-4 text-white" />
            ) : (
              <ChevronUp className="h-4 w-4 text-white" />
            )}
          </div>
        </button>
      )}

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

      {/* Main Info Box (Mobile ALWAYS, Desktop when !isCollapsed) */}
      <div className={cn("flex flex-col gap-7", isCollapsed && "lg:hidden")}>
        {/* upper row of objects (Avatar, Name, Role) - Always visible when box is visible */}
        <div className="flex items-center gap-5 lg:flex-col lg:items-start">
          <Link
            href="/"
            className="bg-dark-100 rounded-xl w-24 md:w-36 aspect-square p-2 flex-shrink-0"
          >
            <Image
              src={images.me3}
              alt="avatar"
              width={500}
              height={500}
              className="h-full w-full object-cover rounded-xl"
            />
          </Link>

          <div className="flex flex-col gap-1 md:gap-2">
            <div className="text-2xl font-bold md:text-4xl lg:text-5xl">
              Rachit <span className="text-purplish">Bharadwaj</span>
            </div>
            <span className="badge w-fit text-xs md:text-sm">
              Software Engineer
            </span>
          </div>
        </div>

        {/* Collapsible Content - Hidden on mobile if isCollapsed is true */}
        <div
          className={cn(
            "flex flex-col gap-7",
            isCollapsed && "hidden lg:flex transition-all duration-300",
          )}
        >
          <hr className="hr" />

          {/* middle row of objects */}
          <div className="flex flex-col gap-3 lg:gap-7">
            {contactInfo.map(({ label, value, Icon, href }) => (
              <div key={label} className="flex gap-5 items-center">
                <div className="bg-purplish/10 p-2 rounded-xl">
                  {Icon && <Icon className="text-purplish" />}
                </div>

                <div>
                  <p className="uppercase text-xs md:text-sm text-gray-500">
                    {label}
                  </p>
                  <Link
                    target="_blank"
                    href={href}
                    className="hover:text-purplish transition-all text-sm md:text-base"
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
                {Icon && <Icon className="h-6 w-6 md:h-7 md:w-7" />}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
