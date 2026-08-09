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
    <Link href={href} className="card-container min-w-44">
      <Icon className="text-gray-400" />

      <p className="text-3xl font-bold">{value}</p>

      <p className="text-gray-400 uppercase">{title}</p>
    </Link>
  );
}


