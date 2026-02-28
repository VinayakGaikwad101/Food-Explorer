import {
  OFFSearchResponse,
  OFFProductResponse,
  OFFCategoryResponse,
} from "@/types/api";
import { Product, Category } from "@/types/food";
import { mapRawToProduct } from "@/utils/mappers";

const BASE_URL = "https://world.openfoodfacts.org";
const PROXY_URL = "/api/proxy?url=";

// 🛡️ In-Memory Cache
const cache = new Map<string, any>();

/**
 * Helper to construct proxied URLs
 */
const getProxiedUrl = (target: string) =>
  `${PROXY_URL}${encodeURIComponent(target)}`;

/**
 * 🔍 Search Products by Name/Query
 */
export async function fetchProducts(
  query: string = "",
  page: number = 1,
): Promise<{ products: Product[]; count: number }> {
  const cacheKey = `search-${query}-${page}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  const target = `${BASE_URL}/cgi/search.pl?search_terms=${query}&json=true&page=${page}`;
  const res = await fetch(getProxiedUrl(target));

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to fetch products");
  }

  const data: OFFSearchResponse = await res.json();
  const cleanedProducts = (data.products || []).map(mapRawToProduct);

  const result = { products: cleanedProducts, count: data.count || 0 };
  cache.set(cacheKey, result);
  return result;
}

/**
 * 🆔 Fetch a specific product by its Barcode
 */
export async function fetchProductByBarcode(
  barcode: string,
): Promise<Product | null> {
  const cacheKey = `barcode-${barcode}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  const target = `${BASE_URL}/api/v0/product/${barcode}.json`;
  const res = await fetch(getProxiedUrl(target));

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to fetch barcode details");
  }

  const data: OFFProductResponse = await res.json();

  if (data.status !== 1) return null;

  const cleanedProduct = mapRawToProduct(data.product);
  cache.set(cacheKey, cleanedProduct);
  return cleanedProduct;
}

/**
 * 📁 Fetch the top 50 food categories
 */
export async function fetchCategories(): Promise<Category[]> {
  const cacheKey = "categories-list";
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  const target = `${BASE_URL}/categories.json`;
  const res = await fetch(getProxiedUrl(target));

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to fetch categories");
  }

  const data: OFFCategoryResponse = await res.json();

  const categories: Category[] = (data.tags || [])
    .filter((tag) => tag.known === 1)
    .sort((a, b) => b.products - a.products)
    .slice(0, 50)
    .map((tag) => ({
      id: tag.id,
      name: tag.name,
      products: tag.products,
    }));

  cache.set(cacheKey, categories);
  return categories;
}

/**
 * 🏷️ Fetch products within a specific category
 */
export async function fetchProductsByCategory(
  category: string,
  page: number = 1,
): Promise<{ products: Product[]; count: number }> {
  const cacheKey = `cat-${category}-${page}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  // Uses the advanced search API instead of the brittle /category/{id}.json path
  const target = `${BASE_URL}/cgi/search.pl?action=process&tagtype_0=categories&tag_contains_0=contains&tag_0=${category}&json=true&page=${page}`;

  const res = await fetch(getProxiedUrl(target));

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to fetch category products");
  }

  const data: OFFSearchResponse = await res.json();
  const cleanedProducts = (data.products || []).map(mapRawToProduct);

  const result = {
    products: cleanedProducts,
    count: data.count || 0,
  };

  cache.set(cacheKey, result);
  return result;
}
