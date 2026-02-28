import { Product, Category } from "./food";

export interface SearchProps {
  query: string;
  setQuery: (val: string) => void;
  barcode: string;
  setBarcode: (val: string) => void;
  onEnter: () => void;
}

export interface FilterProps {
  categories: Category[];
  categoriesLoading: boolean;
  categoriesError: boolean;
  onCategoryChange: (category: string) => void;
  onSortChange: (sortOrder: string) => void;
  onRetryCategories: () => void;
}

export interface ControlsProps extends FilterProps {
  onSearch: (query: string) => void;
  onBarcode: (barcode: string) => void;
  onTrigger: () => void;
  isLoading: boolean;
}

export interface ProductGridProps {
  products: Product[];
  loading: boolean;
}

export interface PaginationProps {
  onLoadMore: () => void;
  hasMore: boolean;
  loading: boolean;
}

export interface NutrientBoxProps {
  label: string;
  value: string | number;
  isDark?: boolean;
}

export interface ProductDetailProps {
  code: string;
}
