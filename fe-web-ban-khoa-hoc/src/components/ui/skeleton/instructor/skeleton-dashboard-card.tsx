import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonDashboardCard() {
  return (
    <Card className="rounded-2xl shadow-md">
      {/* Header */}
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        {/* Label */}
        <CardTitle className="text-sm font-medium">
          <Skeleton className="h-4 w-24" />
        </CardTitle>

        {/* Icon */}
        <div className="bg-muted rounded-full p-2">
          <Skeleton className="w-5 h-5 rounded-full" />
        </div>
      </CardHeader>

      {/* Content */}
      <CardContent>
        <h2 className="text-2xl font-bold mt-1">
          <Skeleton className="h-6 w-32" />
        </h2>
      </CardContent>
    </Card>
  );
}
