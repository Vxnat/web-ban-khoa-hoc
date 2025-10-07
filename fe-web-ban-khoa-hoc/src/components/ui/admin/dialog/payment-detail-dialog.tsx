import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Payment } from "@/type/payment";
import { formatCurrency } from "@/utils/FormData";
import Image from "next/image";
import courseImg from "@/public/img/course.webp";
import Link from "next/link";
import { Button } from "../../button";

export default function PaymentDetailDialog({
  selectedPayment,
  setSelectedPayment,
}: {
  selectedPayment: Payment | null;
  setSelectedPayment: (payment: Payment | null) => void;
}) {
  return (
    <Dialog
      open={!!selectedPayment}
      onOpenChange={() => setSelectedPayment(null)}
    >
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>
            Chi tiết thanh toán #{selectedPayment?.id} -{" "}
            {selectedPayment?.transaction_id}
          </DialogTitle>
        </DialogHeader>
        {selectedPayment && (
          <div className="space-y-3">
            <div>
              👤 <strong>{selectedPayment.user.name}</strong> (
              {selectedPayment.user.email})
            </div>
            <div>
              🧾 Tổng tiền:{" "}
              <strong>{formatCurrency(selectedPayment.amount)}</strong>
            </div>
            <div>
              📅 Thời gian:{" "}
              {new Date(selectedPayment.created_at).toLocaleString("vi-VN")}
            </div>
            <div className="pt-2 space-y-2">
              <div className="font-semibold">📦 Khoá học :</div>
              {selectedPayment.payment_items.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className="flex items-center text-sm border-b pb-1 space-x-1"
                >
                  <Link href={`/courses/${item.course.slug}`} target="_blank">
                    <div className="relative w-15 h-15">
                      <Image
                        src={item.course.thumbnail || courseImg}
                        alt={item.course.title}
                        fill
                        className="rounded-md object-cover"
                      />
                    </div>
                  </Link>
                  <span>{item.course.title}</span>
                  <span>: {formatCurrency(item.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <DialogFooter>
          <Button onClick={() => setSelectedPayment(null)}>Đóng</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
