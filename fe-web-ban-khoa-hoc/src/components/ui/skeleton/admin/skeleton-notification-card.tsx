import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "../../button";

export default function SkeletonNotificationCard() {
  return (
    <div className="border p-4 rounded-md shadow-sm bg-background">
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <h2 className="font-semibold flex items-center gap-2">
            <Skeleton className="h-5 w-40" /> {/* title */}
            <Skeleton className="h-5 w-5 rounded-full" /> {/* icon ⚠️ */}
          </h2>
          <Skeleton className="h-4 w-60" /> {/* content */}
          <div className="flex gap-2">
            <Skeleton className="h-3 w-20" /> {/* role */}
            <Skeleton className="h-3 w-24" /> {/* date */}
          </div>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" disabled>
            <Skeleton className="h-4 w-4" /> {/* nút edit */}
          </Button>
          <Button size="sm" variant="ghost" disabled>
            <Skeleton className="h-4 w-4" /> {/* nút delete */}
          </Button>
        </div>
      </div>
    </div>
  );
}
