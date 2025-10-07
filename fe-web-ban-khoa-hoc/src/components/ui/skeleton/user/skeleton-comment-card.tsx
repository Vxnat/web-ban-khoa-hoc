import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonCommentCard() {
  return (
    <div className="flex gap-3 border border-gray-100 shadow rounded-lg p-2 w-full">
      {/* Avatar */}
      <Skeleton className="h-8 w-8 rounded-full" />

      {/* Nội dung */}
      <div className="flex-1 space-y-2">
        {/* Tên user */}
        <Skeleton className="h-4 w-24" />

        {/* Nội dung comment */}
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-3/4" />

        {/* Actions */}
        <div className="flex gap-3 mt-2">
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
    </div>
  );
}
