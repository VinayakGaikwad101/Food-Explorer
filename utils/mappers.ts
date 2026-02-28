import { OFFRawProduct } from "@/types/api";
import { Product } from "@/types/food";

/**
 * Normalizes a raw product from the OpenFoodFacts API into our
 * internal, clean Product format.
 */
export const mapRawToProduct = (raw: OFFRawProduct): Product => {
  return {
    code: raw.code,
    product_name: raw.product_name || "Unknown Product",
    image_url: raw.image_url,
    image_front_small_url: raw.image_front_small_url,
    categories: raw.categories,
    ingredients_text: raw.ingredients_text,
    nutrition_grades: raw.nutrition_grades,
    labels: raw.labels,
    nutriments: {
      energy: raw.nutriments?.["energy-kcal_100g"] ?? 0,
      fat: raw.nutriments?.fat_100g ?? 0,
      saturatedFat: raw.nutriments?.["saturated-fat_100g"],
      carbs: raw.nutriments?.carbohydrates_100g ?? 0,
      sugars: raw.nutriments?.sugars_100g ?? 0,
      proteins: raw.nutriments?.proteins_100g ?? 0,
      salt: raw.nutriments?.salt_100g ?? 0,
      fiber: raw.nutriments?.fiber_100g,
    },
  };
};
