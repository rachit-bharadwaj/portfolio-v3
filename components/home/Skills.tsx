import { skills } from "@/constants/about";
import { SectionTitle, SkillsCard } from "@/partials";

export default function Skills() {
  return (
    <div>
      <SectionTitle title="Skills" />

      <div className="flex flex-wrap gap-5 my-5">
        {skills.map(({ title, icons }) => (
          <SkillsCard key={title} title={title} icons={icons} />
        ))}
      </div>
    </div>
  );
}
