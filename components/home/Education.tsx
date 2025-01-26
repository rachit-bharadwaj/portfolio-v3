import { educationCards } from "@/constants/about";
import { EducationCard, SectionTitle } from "@/partials";

export default function Education() {
  return (
    <section>
      <SectionTitle title="Education" />

      <div className="my-5 flex flex-wrap gap-5">
        {educationCards.map(({ title, school, startDate, endDate, grade }) => (
          <EducationCard
            key={title}
            title={title}
            school={school}
            startDate={startDate}
            endDate={endDate}
            grade={grade}
          />
        ))}
      </div>
    </section>
  );
}
