import { StarIcon as StarOutline } from "@heroicons/react/24/outline";
import { StarIcon as StarSolid } from "@heroicons/react/24/solid";

export function StarIcon({
  size,
  filled,
  className,
}: {
  size: number;
  filled: boolean;
  className?: string;
}) {
  const Icon = filled ? StarSolid : StarOutline;
  return <Icon width={size} height={size} className={className} />;
}
