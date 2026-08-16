pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS catalog_products (
    id TEXT PRIMARY KEY,
    external_product_id TEXT,
    sku TEXT NOT NULL UNIQUE,
    original_title TEXT NOT NULL,
    enriched_title TEXT,
    original_description TEXT,
    enriched_description_html TEXT,
    seo_meta_title TEXT,
    seo_meta_description TEXT,
    primary_image_url TEXT NOT NULL,
    detected_attributes_json TEXT,
    status TEXT CHECK(status IN ('raw', 'enriching', 'ready', 'synced')) DEFAULT 'raw',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_cat_status ON catalog_products(status);
"#;
