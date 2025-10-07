import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonTop() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div key={idx} className="flex items-center gap-2 text-sm py-1">
          <Skeleton className="h-4 w-4 rounded" /> {/* icon 📘 */}
          <Skeleton className="h-4 w-40" /> {/* title */}
          <Skeleton className="h-4 w-20 ml-auto" /> {/* doanh thu */}
        </div>
      ))}
    </div>
  );
}
