import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Payment } from "@/type/payment";
import { formatCurrency } from "@/utils/FormData";
import PaymentStatus from "@/constants/payment-status";

export default function PaymentCard({
  payment,
  setSelectedPayment,
}: {
  payment: Payment;
  setSelectedPayment: (payment: Payment | null) => void;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
        <CardTitle>🧾 Mã giao dịch #{payment.id}</CardTitle>
        <div className="text-sm text-muted-foreground">
          🕒 {new Date(payment.created_at).toLocaleString("vi-VN")}
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="text-sm">
          👤 <strong>{payment.user.name}</strong> ({payment.user.email})
        </div>
        <div className="text-sm">
          💰 <strong>{formatCurrency(payment.amount)}</strong>
        </div>
        <div className="text-sm">
          🏷️ Trạng thái:{" "}
          <span
            className={
              payment.status === "success"
                ? "text-green-600"
                : payment.status === "pending"
                ? "text-yellow-600"
                : payment.status === "cancelled"
                ? "text-indigo-400"
                : "text-red-600"
            }
          >
            {
              PaymentStatus.find((status) => status.value === payment.status)
                ?.label
            }
          </span>
        </div>
        <div className="pt-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setSelectedPayment(payment)}
          >
            👁️ Xem chi tiết
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
