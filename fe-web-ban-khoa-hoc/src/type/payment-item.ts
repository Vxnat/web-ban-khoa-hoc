import { Course } from "./course";

type Payment_Item = {
  id: number;
  amount: number;
  discount_code_id: number;
  course: Course;
};

type PaymentItemsResponse = {
  data: Payment_Item[];
};

export type { Payment_Item, PaymentItemsResponse };
