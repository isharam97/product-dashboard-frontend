export type User = {
  id: number;
  name: string;
  email: string;
};

export type Category = {
  id: number;
  name: string;
};

export type Product = {
  id: number;
  name: string;
  category_id: number;
  category: Category | null;
  description: string | null;
  price: number;
  rating: number;
  image: string | null;
  image_url: string | null;
  created_at: string;
  updated_at: string;
};

export type Paginated<T> = {
  success: boolean;
  message: string;
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
  };
};

export type ApiSuccess<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type ActionState = {
  message?: string;
  errors?: Record<string, string[]>;
};

export type ProductFilters = {
  search?: string;
  category_id?: string;
  min_price?: string;
  max_price?: string;
  sort_by?: string;
  sort_dir?: string;
  per_page?: string;
  page?: string;
};
