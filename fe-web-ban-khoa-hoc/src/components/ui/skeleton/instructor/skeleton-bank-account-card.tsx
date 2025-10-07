import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonBankAccountCard() {
  return (
    <div className="relative space-y-3 border p-4 rounded-xl shadow">
      {/* Icon pin (nếu có) */}
      <div className="absolute top-2 right-2">
        <Skeleton className="h-4 w-4 rounded-full" />
      </div>

      {/* Ngân hàng */}
      <div className="flex items-center gap-2">
        <strong>
          <Skeleton className="h-4 w-20" />
        </strong>
        <Skeleton className="h-4 w-32" />
      </div>

      {/* Chủ tài khoản */}
      <div className="flex items-center gap-2">
        <strong>
          <Skeleton className="h-4 w-20" />
        </strong>
        <Skeleton className="h-4 w-40" />
      </div>

      {/* Số tài khoản */}
      <div className="flex items-center gap-2">
        <strong>
          <Skeleton className="h-4 w-20" />
        </strong>
        <Skeleton className="h-4 w-28" />
      </div>

      {/* Nút hành động */}
      <div className="flex gap-2 pt-2">
        <Skeleton className="h-8 w-20 rounded-md" />
        <Skeleton className="h-8 w-16 rounded-md" />
      </div>
    </div>
  );
}
