import { PersonalProjects, ProfessionalProjects } from "@/components/portfolio";

export default function PortfolioPage() {
  return (
    <div className="page">
      <ProfessionalProjects />

      <PersonalProjects />
    </div>
  );
}
