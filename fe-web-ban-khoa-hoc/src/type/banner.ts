type Banner = {
  id: number;
  title: string;
  image_url: string;
  link_url: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

type BannersResponse = {
  data: Banner[];
};
export type { Banner, BannersResponse };
