import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonTotalRevenueCard() {
  return (
    <Card className="w-full md:max-w-xs">
      <CardContent className="p-4 space-y-3">
        {/* Label */}
        <Skeleton className="h-4 w-24" />
        {/* Số thu nhập */}
        <Skeleton className="h-7 w-32" />
      </CardContent>
    </Card>
  );
}
