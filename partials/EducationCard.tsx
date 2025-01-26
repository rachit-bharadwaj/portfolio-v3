import { EducationCardProps } from "@/types/about";

export default function EducationCard({
  endDate,
  grade,
  school,
  startDate,
  title,
}: EducationCardProps) {
  return (
    <div className="flex flex-col gap-2 bg-dark-100 p-5 rounded-xl w-full lg:w-auto">
      <p className="text-2xl font-bold">{title}</p>
      <p className="text-lg font-bold">{school}</p>
      <p>
        {startDate} - {endDate}
      </p>
      <p>{grade}</p>
    </div>
  );
}
