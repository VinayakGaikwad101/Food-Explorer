// utils/formatters.ts

/**
 * Removes underscores, brackets, and extra spaces.
 */
export const cleanIngredients = (text?: string): string => {
  if (!text) return "";
  return text.replace(/_|[\[\]]/g, "").trim();
};

/**
 * Ensures we always have a fallback if the API returns something unexpected.
 */
export const formatGrade = (grade?: string): string => {
  const g = grade?.toLowerCase();
  const validGrades = ["a", "b", "c", "d", "e"];
  return g && validGrades.includes(g) ? g : "na";
};

/**
 * Extracts the primary category from a long comma-separated string.
 */
export const getPrimaryCategory = (categories?: string): string => {
  if (!categories) return "Food Product";
  return categories.split(",")[0].trim();
};
