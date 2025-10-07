import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonSectionCard() {
  return (
    <div className="flex items-center justify-between w-full py-2">
      {/* Tiêu đề section */}
      <div className="flex-1">
        <Skeleton className="h-5 w-40" />
      </div>

      {/* Buttons */}
      <div className="flex gap-2 ml-4">
        <Skeleton className="h-8 w-12 rounded-md" />
        <Skeleton className="h-8 w-12 rounded-md" />
      </div>
    </div>
  );
}
