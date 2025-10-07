import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonWithdrawCard() {
  return (
    <div className="p-4 border rounded-lg shadow-sm space-y-3 block md:hidden">
      {/* Ngày tạo */}
      <div className="flex justify-between text-sm">
        <span className="font-medium">
          <Skeleton className="h-4 w-10" />
        </span>
        <Skeleton className="h-4 w-28" />
      </div>

      {/* Số tiền */}
      <div className="flex justify-between text-sm">
        <span className="font-medium">
          <Skeleton className="h-4 w-10" />
        </span>
        <Skeleton className="h-4 w-24" />
      </div>

      {/* Trạng thái */}
      <div className="flex justify-between text-sm">
        <span className="font-medium">
          <Skeleton className="h-4 w-10" />
        </span>
        <Skeleton className="h-4 w-20" />
      </div>

      {/* Ngân hàng */}
      <div className="flex justify-between text-sm">
        <span className="font-medium">
          <Skeleton className="h-4 w-10" />
        </span>
        <Skeleton className="h-4 w-28" />
      </div>

      {/* Số tài khoản */}
      <div className="flex justify-between text-sm">
        <span className="font-medium">
          <Skeleton className="h-4 w-10" />
        </span>
        <Skeleton className="h-4 w-32" />
      </div>

      {/* Chủ tài khoản */}
      <div className="flex justify-between text-sm">
        <span className="font-medium">
          <Skeleton className="h-4 w-10" />
        </span>
        <Skeleton className="h-4 w-40" />
      </div>

      {/* Thông báo (optional) */}
      <div className="flex justify-between text-sm">
        <span className="font-medium">
          <Skeleton className="h-4 w-10" />
        </span>
        <Skeleton className="h-4 w-48" />
      </div>
    </div>
  );
}
