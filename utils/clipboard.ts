import { Product } from "@/types/food";
import { cleanIngredients } from "./formatters";

/**
 * Copies the Barcode ID to clipboard
 */
export const copyBarcodeToClipboard = async (
  code: string,
): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(code);
    return true;
  } catch (err) {
    console.error("Failed to copy ID!", err);
    return false;
  }
};

/**
 * Formats and copies full product details to clipboard
 * Uses the clean internal Product type
 */
export const copyFullProductReport = async (
  product: Product,
): Promise<boolean> => {
  const { nutriments } = product;

  const fullText = `
Product: ${product.product_name || "Unknown"}
Grade: ${product.nutrition_grades?.toUpperCase() || "N/A"}
Barcode: ${product.code}
Category: ${product.categories || "N/A"}
Labels: ${product.labels || "N/A"}

Ingredients:
${cleanIngredients(product.ingredients_text)}

Nutrition (per 100g):
- Energy: ${nutriments.energy} kcal
- Proteins: ${nutriments.proteins}g
- Fat: ${nutriments.fat}g
- Carbs: ${nutriments.carbs}g
- Sugars: ${nutriments.sugars}g
- Salt: ${nutriments.salt}g
  `.trim();

  try {
    await navigator.clipboard.writeText(fullText);
    return true;
  } catch (err) {
    console.error("Failed to copy report!", err);
    return false;
  }
};
