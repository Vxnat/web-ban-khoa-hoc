"use client";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import CheckoutItemCard from "@/components/ui/user/card/checkout-item-card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Label } from "@radix-ui/react-label";
import Image from "next/image";
import momoImg from "@/public/img/momo.png";
import zalopayImg from "@/public/img/zalopay.jpeg";
import Spinner from "@/components/ui/spinner";
import { withAuth } from "@/components/hoc/withAuth";
import useCheckoutPage from "@/hooks/checkout/useCheckoutPage";
import { formatCurrency } from "@/utils/FormData";
import { Toaster } from "sonner";

function CheckoutPage() {
  const {
    paymentMethod,
    setPaymentMethod,
    checkoutItems,
    handleCreatePayment,
    isPending,
    totalPrice,
  } = useCheckoutPage();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Toaster position="top-right" />
      <h2 className="text-xl font-bold mb-4">Thông tin sản phẩm</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT: Course List */}
        <div className="lg:col-span-2 space-y-4">
          <ScrollArea className="border rounded-md ">
            <div className="max-h-[400px] space-y-4 p-4">
              {checkoutItems.map((item) => (
                <CheckoutItemCard key={item.id} item={item} />
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* RIGHT: Payment + Summary */}
        <div className="space-y-6 bg-white p-6 border rounded-md shadow-sm h-fit">
          <div>
            <h3 className="text-lg font-semibold mb-2">
              Phương thức thanh toán
            </h3>
            <RadioGroup
              value={paymentMethod}
              onValueChange={setPaymentMethod}
              className="space-y-3"
            >
              {["momo", "zalopay"].map((method) => (
                <div key={method} className="flex items-center gap-2">
                  <RadioGroupItem value={method} id={method} />
                  <Label
                    htmlFor={method}
                    className="flex items-center text-sm cursor-pointer"
                  >
                    <Image
                      src={method === "momo" ? momoImg : zalopayImg}
                      alt={method}
                      className="w-8 h-8"
                    />
                    <span className="ml-2">
                      Thanh toán bằng {method === "momo" ? "MoMo" : "Zalopay"}
                    </span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>{checkoutItems.length} sản phẩm</span>
              <span>{formatCurrency(totalPrice)}</span>
            </div>
            <div className="flex justify-between font-semibold text-base">
              <span>Tổng cộng</span>
              <span className="text-[#038bad]">
                {formatCurrency(totalPrice)}
              </span>
            </div>
          </div>

          <Button
            className="w-full bg-linear-to-r from-[#2BC0E4]  to-[#93F9B9] hover:opacity-80"
            onClick={() => handleCreatePayment()}
            disabled={isPending}
          >
            {isPending && <Spinner />}Xác nhận thanh toán
          </Button>
        </div>
      </div>
    </div>
  );
}

export default withAuth(CheckoutPage);
