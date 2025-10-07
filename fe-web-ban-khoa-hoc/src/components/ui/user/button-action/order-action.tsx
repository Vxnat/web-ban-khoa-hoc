import { BanknoteX, CreditCard } from "lucide-react";
import { Button } from "../../button";
import useOrder from "@/hooks/order/useOrder";
import { Payment } from "@/type/payment";
import Spinner from "../../spinner";

export default function OrderAction({ order }: { order: Payment }) {
  const { handleCheckout, handleCancel, isCancelPending } = useOrder();
  return (
    <div className="flex items-center gap-2 mt-2">
      <Button
        variant="default"
        className="bg-linear-to-r from-[#50C9C3] to-[#96DEDA] hover:opacity-80"
        onClick={() => handleCheckout(order)}
      >
        <CreditCard size={16} /> Thanh toán
      </Button>
      <Button
        variant="destructive"
        className="bg-linear-to-r from-[#DE6262] to-[#FFB88C] hover:opacity-80"
        onClick={() => handleCancel(order.id)}
        disabled={isCancelPending}
      >
        {isCancelPending && <Spinner />}
        <BanknoteX size={16} /> Từ chối
      </Button>
    </div>
  );
}
