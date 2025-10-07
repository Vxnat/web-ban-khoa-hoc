import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonBannerCard() {
  return (
    <Card>
      <CardHeader className="flex justify-between items-center">
        <Skeleton className="h-5 w-32" /> {/* giả title */}
        <Skeleton className="h-5 w-10 rounded-md" /> {/* giả switch */}
      </CardHeader>
      <CardContent className="space-y-2">
        <Skeleton className="w-full h-[250px] rounded-md" /> {/* giả ảnh */}
        <div className="flex gap-2">
          <Skeleton className="h-8 w-16 rounded-md" /> {/* nút sửa */}
          <Skeleton className="h-8 w-16 rounded-md" /> {/* nút xoá */}
        </div>
      </CardContent>
    </Card>
  );
}
