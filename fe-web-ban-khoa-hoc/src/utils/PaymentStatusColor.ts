import { PaymentStatusValue } from "@/type/payment";

export default function getPaymentStatusColor(status: PaymentStatusValue) {
  switch (status) {
    case "success":
      return "bg-green-500";
    case "failed":
    case "cancelled":
      return "bg-red-500";
    case "pending":
      return "bg-yellow-500";
  }
}
