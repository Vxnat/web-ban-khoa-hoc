import { Course } from "./course";
import { DiscountCode } from "./discount-code";

type CartItem = {
  id: number;
  course: Course;
  discount_code: DiscountCode;
};

type CartItemResponse = {
  data: CartItem[];
};

export type { CartItem, CartItemResponse };
