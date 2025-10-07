import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonCategories() {
  return (
    <div className="flex flex-col md:items-center gap-2">
      {Array.from({ length: 3 }).map((_, i) => (
        <Skeleton className="h-8 w-full rounded-md" key={i} />
      ))}
    </div>
  );
}
