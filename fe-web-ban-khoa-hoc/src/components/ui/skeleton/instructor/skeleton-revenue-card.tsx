import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonRevenueCard() {
  return (
    <div className="block md:hidden p-3 border rounded-md space-y-2">
      <div className="text-sm flex gap-2 items-center">
        <b>
          <Skeleton className="h-4 w-10" />
        </b>{" "}
        <Skeleton className="h-4 w-10" />
      </div>
      <div className="text-sm flex gap-2 items-center">
        <b>
          <Skeleton className="h-4 w-10" />
        </b>{" "}
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="text-sm flex gap-2 items-center">
        <b>
          <Skeleton className="h-4 w-10" />
        </b>{" "}
        <Skeleton className="h-4 w-20" />
      </div>
      <div className="text-sm flex gap-2 items-center">
        <b>
          <Skeleton className="h-4 w-10" />
        </b>{" "}
        <Skeleton className="h-4 w-32" />
      </div>
      <div className="text-sm flex gap-2 items-center">
        <b>
          <Skeleton className="h-4 w-10" />
        </b>{" "}
        <Skeleton className="h-5 w-20 rounded-md" />
      </div>
      <div className="text-sm flex gap-2 items-center">
        <b>
          <Skeleton className="h-4 w-10" />
        </b>{" "}
        <Skeleton className="h-4 w-16" />
      </div>
      <div className="text-sm flex gap-2 items-center">
        <b>
          <Skeleton className="h-4 w-10" />
        </b>{" "}
        <Skeleton className="h-4 w-28" />
      </div>
    </div>
  );
}
