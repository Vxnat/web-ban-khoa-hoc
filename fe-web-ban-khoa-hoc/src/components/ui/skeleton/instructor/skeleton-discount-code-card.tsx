import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonDiscountCodeCard() {
  return (
    <Card>
      <CardHeader className="pb-2">
        {/* Code */}
        <Skeleton className="h-5 w-32" />
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        {/* Giảm */}
        <Skeleton className="h-4 w-24" />
        {/* Lượt dùng */}
        <Skeleton className="h-4 w-28" />
        {/* Hết hạn */}
        <Skeleton className="h-4 w-36" />

        {/* Switch + Label */}
        <div className="flex items-center gap-2 pt-2">
          <Skeleton className="h-5 w-10 rounded-full" />
          <Skeleton className="h-4 w-24" />
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-8 w-24 rounded-md" />
          <Skeleton className="h-8 w-24 rounded-md" />
        </div>
      </CardContent>
    </Card>
  );
}
