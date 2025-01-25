import { ReactNode } from "react";

// components
import { BottomNavbar } from "@/components/common";

export default function MainLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <>
      <BottomNavbar />
      {children}
    </>
  );
}
