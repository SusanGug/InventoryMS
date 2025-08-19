export class CreateProductDto {
  barcode: string;
  name: string;
  description?: string;
  category: string;
  status?: string;
  retail_price?: number;
  wholesale_price?: number;
  currency?: string;
  current_stock: number;
  weight_kg?: number;
  dimensions?: string;
  last_updated?: string;
  created_date?: Date;
  sku?: string;
}
