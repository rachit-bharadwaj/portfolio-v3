import { SectionTitleProps } from "@/types/common";

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <div>
      <p className="text-3xl font-bold">{title}</p>
      <div className="bg-purplish w-14 h-1 rounded-full" />
    </div>
  );
}
