import Link from "next/link";

// locals
import { OverviewCardProps } from "@/types/about";

export default function OverviewCard({
  Icon,
  title,
  value,
  href,
}: OverviewCardProps) {
  return (
    <Link
      href={href}
      className="bg-dark-100 p-5 rounded-xl flex flex-col gap-1 w-44 items-center border-l-purplish border-l hover:border-t-purplish hover:border-t"
    >
      <Icon className="text-gray-400" />

      <p className="text-3xl font-bold">{value}</p>

      <p className="text-gray-400 uppercase">{title}</p>
    </Link>
  );
}
