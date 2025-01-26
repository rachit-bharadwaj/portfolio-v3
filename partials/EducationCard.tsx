import { EducationCardProps } from "@/types/about";

export default function EducationCard({
  endDate,
  grade,
  school,
  startDate,
  title,
}: EducationCardProps) {
  return (
    <div className="flex flex-col gap-3 bg-dark-100 p-5 rounded-xl w-full lg:w-auto border-l-purplish border-l hover:border-t-purplish hover:border-t">
      <p className="text-2xl font-bold">{title}</p>
      <p className="text-lg font-semibold">{school}</p>
      <p className="uppercase text-gray-400">
        {startDate} - {endDate}
      </p>
      <p>{grade}</p>
    </div>
  );
}
