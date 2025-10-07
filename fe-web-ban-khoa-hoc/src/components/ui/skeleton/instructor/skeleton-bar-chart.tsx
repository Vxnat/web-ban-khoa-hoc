import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonBarChart() {
  return (
    <Card className="w-full">
      <CardContent className="p-4">
        <div className="h-full w-full flex items-end justify-around gap-2">
          {/* Thanh giả lập doanh thu */}
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton
              key={i}
              className="w-8 rounded-md"
              style={{
                height: `${40 + Math.random() * 180}px`, // cao thấp ngẫu nhiên cho tự nhiên
              }}
            />
          ))}
        </div>
        <div className="flex justify-around mt-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-3 w-10" />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
