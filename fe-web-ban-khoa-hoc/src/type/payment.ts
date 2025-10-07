import { Payment_Item } from "./payment-item";
import PaymentStatus from "@/constants/payment-status";

type PaymentStatusValue = (typeof PaymentStatus)[number]["value"];

type Payment = {
  id: string;
  amount: number;
  payment_method: string;
  status: PaymentStatusValue;
  transaction_id: string;
  payment_url: string;
  payment_response_data: string;
  paid_at: string;
  expired_at: string;
  created_at: string;
  updated_at: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
  payment_items: Payment_Item[];
};

type PaymentsResponse = {
  data: Payment[];
  total: number;
  totalPages: number;
};

type CheckoutResponse = {
  payment_url: string;
};

type MyRevenue = {
  id: number;
  transaction_id: string;
  student_name: string;
  course_title: string;
  status: string;
  paid_at: string;
  total_revenues: number;
};

type MyRevenuesResponse = {
  data: MyRevenue[];
  total: number;
  totalPages: number;
};

type TotalRevenuesResponse = {
  data: {
    total_revenues: number;
  };
};

type RevenuesByYearResponse = {
  data: [
    {
      year: number;
      total_revenues: number;
    }
  ];
};

type RevenuesByCourseResponse = {
  data: [
    {
      id: number;
      title: string;
      total_revenues: number;
    }
  ];
};

type TopInstructor = {
  id: number;
  name: string;
  total_revenues: number;
};

type TopInstructorsResponse = {
  data: TopInstructor[];
};

type TopCourse = {
  id: number;
  title: string;
  total_revenues: number;
};

type TopCoursesResponse = {
  data: TopCourse[];
};

export type {
  Payment,
  CheckoutResponse,
  PaymentsResponse,
  PaymentStatusValue,
  MyRevenue,
  MyRevenuesResponse,
  TotalRevenuesResponse,
  RevenuesByYearResponse,
  RevenuesByCourseResponse,
  TopInstructor,
  TopInstructorsResponse,
  TopCourse,
  TopCoursesResponse,
};
