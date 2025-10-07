import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonPieChart() {
  return (
    <Card className="w-full h-[300px] flex items-center justify-center">
      <CardContent className="flex flex-col md:flex-row md:items-center md:justify-center gap-5">
        {/* Vòng tròn chart */}
        <Skeleton className="rounded-full w-40 h-40" />
        {/* Legend giả */}
        <div className="flex flex-col gap-4 items-center">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center space-x-2">
              <Skeleton className="w-4 h-4 rounded-full" />
              <Skeleton className="w-16 h-3" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
