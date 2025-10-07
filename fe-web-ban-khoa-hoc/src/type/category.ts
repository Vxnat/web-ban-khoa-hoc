type Category = {
  id: number;
  name: string;
  slug: string;
  parent_id: number;
  children: Category[];
};

type CategoryResponse = {
  data: Category[];
};

export type { Category, CategoryResponse };
