export interface Product {
  code: string;
  product_name?: string;
  image_url?: string;
  image_front_small_url?: string;
  categories?: string;
  ingredients_text?: string;
  nutrition_grades?: string;
  labels?: string;
  nutriments: {
    energy: number;
    fat: number;
    saturatedFat?: number;
    carbs: number;
    sugars: number;
    proteins: number;
    salt: number;
    fiber?: number;
  };
}

export interface Category {
  id: string;
  name: string;
  products: number;
}
