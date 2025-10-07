import PaymentStatus from "@/constants/payment-status";
import { MyRevenue } from "@/type/payment";
import { formatCurrency, formatDateTime } from "@/utils/FormData";
import getPaymentStatusColor from "@/utils/PaymentStatusColor";

export default function RevenueCard({ p }: { p: MyRevenue }) {
  return (
    <div className="p-3 border rounded-md space-y-2">
      <div className="text-sm">
        <b>ID:</b> {p.id}
      </div>
      <div className="text-sm">
        <b>Mã giao dịch:</b> {p.transaction_id}
      </div>
      <div className="text-sm">
        <b>Học viên:</b> {p.student_name}
      </div>
      <div className="text-sm">
        <b>Khóa học:</b> {p.course_title}
      </div>
      <div className="text-sm">
        <b>Trạng thái:</b>{" "}
        <span
          className={`${getPaymentStatusColor(
            p.status
          )} p-1 rounded text-white`}
        >
          {PaymentStatus.find((s) => s.value === p.status)?.label}
        </span>
      </div>
      <div className="text-sm">
        <b>Số tiền:</b> {formatCurrency(p.total_revenues)}
      </div>
      <div className="text-sm">
        <b>Thanh toán:</b> {formatDateTime(p.paid_at)}
      </div>
    </div>
  );
}
