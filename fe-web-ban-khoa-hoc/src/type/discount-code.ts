type DiscountCode = {
  id: number;
  code: string;
  title: string;
  value: number;
  max_usage: number;
  is_active: boolean;
  expired_at: string;
  created_at: string;
  updated_at: string;
};

type DiscountCodeResponse = {
  data: DiscountCode[];
  total: number;
  totalPages: number;
};

type DiscountCodeForm = {
  id: number | null;
  code: string;
  value: number;
  max_usage: number | null;
  expired_at: string | null;
  is_active: boolean;
  course_id: number | null;
};

export type { DiscountCode, DiscountCodeResponse, DiscountCodeForm };
