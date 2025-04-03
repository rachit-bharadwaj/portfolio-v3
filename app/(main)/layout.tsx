import { ReactNode } from "react";

// components
import { BottomNavbar, Header, Infobar } from "@/components/common";
import { ProjectProvider } from "@/contexts/ProjectContext";
import { ExperienceProvider } from "@/contexts/ExperienceContext";

export default function MainLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div>
      <main className="flex py-3 flex-col gap-10 lg:h-screen lg:overflow-hidden lg:flex-row">
        <Infobar />
        <section className="border border-gray-700 rounded-xl bg-primary p-5 mb-24 lg:mb-0 overflow-auto w-full">
          <Header />
          <ProjectProvider>
            <ExperienceProvider>
              {children}
            </ExperienceProvider>
          </ProjectProvider>
        </section>
      </main>
      <BottomNavbar />
    </div>
  );
}
