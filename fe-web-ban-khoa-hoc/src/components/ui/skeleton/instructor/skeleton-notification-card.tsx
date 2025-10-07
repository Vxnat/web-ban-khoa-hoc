import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonNotificationCard() {
  return (
    <Card>
      <CardHeader className="space-y-2">
        <CardTitle className="flex items-center justify-between text-base">
          {/* Tiêu đề */}
          <Skeleton className="h-5 w-40" />
          {/* Chấm trạng thái */}
          <Skeleton className="h-2 w-2 rounded-full" />
        </CardTitle>
        {/* Ngày tạo */}
        <Skeleton className="h-3 w-24" />
      </CardHeader>
      <CardContent className="space-y-2">
        {/* Nội dung thông báo */}
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-2/3" />
      </CardContent>
    </Card>
  );
}
