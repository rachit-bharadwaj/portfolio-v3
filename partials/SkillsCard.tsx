import { SkillCardProps } from "@/types/about";
import Image from "next/image";

export default function SkillsCard({ icons, title }: SkillCardProps) {
  return (
    <div className="bg-dark-100 p-5 flex flex-col gap-5 rounded-xl w-full lg:w-auto border-l-purplish border-l hover:border-t-purplish hover:border-t">
      <p className="text-xl font-semibold">{title}</p>

      <div className="flex flex-wrap gap-5 items-center justify-evenly">
        {icons.map(({ icon, name }) => (
          <div
            key={name}
            title={name}
            className="bg-primary/20 p-5 rounded-xl group"
          >
            <Image
              src={icon}
              alt={name}
              width={500}
              height={500}
              className="h-16 w-fit filter grayscale group-hover:grayscale-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
