import { WithdrawRequest } from "@/type/withdraw-request";
import { formatCurrency } from "@/utils/FormData";

export default function WithdrawCard({ item }: { item: WithdrawRequest }) {
  return (
    <div className="p-4 border rounded-lg shadow-sm space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium">Ngày tạo:</span>
        <span>{item.created_at}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="font-medium">Số tiền:</span>
        <span>{formatCurrency(item.amount)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="font-medium">Trạng thái:</span>
        {item.status === "pending" ? (
          <span className="text-yellow-500">Đang xử lý</span>
        ) : item.status === "rejected" ? (
          <span className="text-red-600">Bị từ chối</span>
        ) : (
          <span className="text-green-600">Hoàn tất</span>
        )}
      </div>
      <div className="flex justify-between text-sm">
        <span className="font-medium">Ngân hàng:</span>
        <span>{item.bank_name}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="font-medium">Số tài khoản:</span>
        <span>{item.account_number}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="font-medium">Chủ tài khoản:</span>
        <span>{item.account_holder_name}</span>
      </div>
      {item.note && (
        <div className="flex justify-between text-sm">
          <span className="font-medium">Thông báo:</span>
          <span>{item.note}</span>
        </div>
      )}
    </div>
  );
}
