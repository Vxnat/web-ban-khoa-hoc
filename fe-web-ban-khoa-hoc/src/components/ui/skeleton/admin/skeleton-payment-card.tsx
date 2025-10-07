import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export default function SkeletonPaymentCard() {
  return (
    <Card>
      <CardHeader className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
        <CardTitle>
          <Skeleton className="h-5 w-40" /> {/* Mã giao dịch */}
        </CardTitle>
        <Skeleton className="h-4 w-32" /> {/* Thời gian */}
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="text-sm flex items-center gap-2">
          <Skeleton className="h-4 w-6 rounded-full" /> {/* icon 👤 */}
          <Skeleton className="h-4 w-40" /> {/* tên + email */}
        </div>
        <div className="text-sm flex items-center gap-2">
          <Skeleton className="h-4 w-6 rounded-full" /> {/* icon 💰 */}
          <Skeleton className="h-4 w-24" /> {/* số tiền */}
        </div>
        <div className="text-sm flex items-center gap-2">
          <Skeleton className="h-4 w-6 rounded-full" /> {/* icon 🏷️ */}
          <Skeleton className="h-4 w-28" /> {/* trạng thái */}
        </div>
        <div className="pt-2">
          <Button size="sm" variant="outline" disabled>
            <Skeleton className="h-4 w-20" /> {/* nút Xem chi tiết */}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
