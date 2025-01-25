import { ReactNode } from "react";

// components
import { BottomNavbar, Infobar } from "@/components/common";

export default function MainLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div>
      <main className="flex p-3 flex-col gap-10 lg:h-screen lg:overflow-hidden lg:flex-row">
        <Infobar />
        {children}
      </main>
      <BottomNavbar />
    </div>
  );
}
