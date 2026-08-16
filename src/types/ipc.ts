export interface CatalogProduct {
  id: string;
  external_product_id: string | null;
  sku: string;
  original_title: string;
  enriched_title: string | null;
  original_description: string | null;
  enriched_description_html: string | null;
  seo_meta_title: string | null;
  seo_meta_description: string | null;
  primary_image_url: string;
  detected_attributes: Record<string, string>;
  status: 'raw' | 'enriching' | 'ready' | 'synced';
}

export interface CatalogOverviewData {
  products: CatalogProduct[];
  total_skus: number;
  enriched_ready_count: number;
  missing_alt_count: number;
  seo_quality_score: number;
}
