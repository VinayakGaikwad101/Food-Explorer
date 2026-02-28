// types/api.ts

export interface OFFRawNutriments {
  "energy-kcal_100g"?: number;
  fat_100g?: number;
  "saturated-fat_100g"?: number;
  carbohydrates_100g?: number;
  sugars_100g?: number;
  proteins_100g?: number;
  salt_100g?: number;
  fiber_100g?: number;
}

export interface OFFRawProduct {
  code: string;
  product_name?: string;
  image_url?: string;
  image_front_small_url?: string;
  categories?: string;
  ingredients_text?: string;
  nutrition_grades?: string;
  labels?: string;
  nutriments?: OFFRawNutriments;
}

export interface OFFSearchResponse {
  count: number;
  page: number;
  page_size: number;
  products: OFFRawProduct[]; // Raw products from API
}

export interface OFFProductResponse {
  code: string;
  product: OFFRawProduct;
  status: number;
  status_verbose: string;
}

export interface OFFCategoryResponse {
  count: number;
  tags: Array<{
    id: string;
    name: string;
    products: number;
    known: number;
  }>;
}
