# AI Product Catalog Enricher & Vision Tagger (`38-ai-product-catalog-enricher`)

**Application ID**: `38`  
**Domain**: E-Commerce Merchandising, Catalog Enrichment, Computer Vision Attribute Tagging & SEO Copywriting  
**Architecture**: Tauri v2 (Rust Backend + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)

---

## 🎨 1. Unique Visual Identity & Design System

### Theme: "Emerald Shopify (Catalog Enrichment & Vision Studio)"
Designed to feel like a high-velocity e-commerce merchandising workstation, featuring authentic Shopify emerald greens, clean white typography on dark forest obsidian surfaces, interactive multi-image attribute taggers, and live Google Shopping snippet previews.

- **Primary Color Palette**:
  - `bg-base`: `#050806` (Deep Forest Obsidian)
  - `surface-catalog`: `#0b120d` (Dark Merchandising Canvas)
  - `surface-card`: `#121e16` (Elevated Product & Tag Card)
  - `accent-shopify`: `#008060` (Official Shopify Green)
  - `accent-mint`: `#10b981` (100% Enriched & SEO Optimized Green)
  - `accent-cyan`: `#06b6d4` (Vision AI Detected Attribute Badge)
  - `accent-amber`: `#f59e0b` (Missing Image Alt-Text Warning)
  - `border-emerald`: `#1b3024` (Subtle 1px Emerald Grid Line)
  - `text-primary`: `#f0fdf4` (Crisp Mint White)
  - `text-secondary`: `#86efac` (Muted Leaf Gray)

- **Typography & Font System**:
  - Primary UI Font: `Plus Jakarta Sans`, `Inter`, sans-serif
  - Monospace Catalog Font: `JetBrains Mono` (for SKUs `SKU-88192-XL`, barcode GTINs, and Google Taxonomy IDs `5428`)
  - Attribute Badges: Rounded mint/cyan pills (`Material: 100% Cotton`, `Fit: Oversized`, `Color: Vintage Washed Olive`)

- **Window Layout & Structure (Catalog Enrichment Studio)**:
  - **Zone 1 (Top Enrichment Progress & SEO Quality Ribbon - 72px fixed)**:
    - Catalog Health: Total Products (`450 SKUs`), Enriched & Ready (`412`), Missing Alt-Text (`0`), SEO Score (`94/100`).
    - Quick Action: `📂 Ingest Catalog CSV`, `⚡ Auto-Enrich All via Vision AI`, `🚀 Push Bulk Updates to Shopify`.
  - **Zone 2 (Left Product Catalog Grid - 460px fixed)**:
    - Product Rows: Image Thumbnail, Title, SKU, Enrichment Status Pill (`Raw / Unenriched`, `Enriched Ready`), Missing Attributes Count (`3 Missing`), and Price.
  - **Zone 3 (Right Vision AI Tagger & SEO Copywriter - Fluid Flex-1)**:
    - Vision AI Feature Extractor: Automatically analyzes product photos to extract material, collar style, pattern, and color.
    - SEO Copywriter: Generates high-converting product descriptions, bullet points, meta titles, and accessible image alt-text.
    - Google Shopping Preview: Renders live search snippet with rich snippet pricing.

---

## 💼 2. Business Problem & Solution Architecture

### Business Problem
E-commerce stores with 1,000+ SKUs struggle with sparse, poorly formatted manufacturer descriptions and missing image alt-text. Writing unique, SEO-optimized copy and tagging color, material, and size attributes manually takes 15+ minutes per product, leading to poor Google search rankings and lost sales.

### Operational Solution
A native desktop catalog engine that ingests product CSVs or connects directly to Shopify / WooCommerce, uses Vision LLMs to inspect product images and extract structured attributes, writes persuasive SEO product descriptions in Rust, and pushes bulk updates back to the store via GraphQL APIs.

```mermaid
graph TD
    A["Raw Product Catalog (Shopify API / CSV)"] --> B["Rust Catalog Normalizer"]
    B --> C["Vision LLM Image Attribute Extractor (OpenAI gpt-4o / Claude Vision)"]
    C -->|"Detect Color, Material, Pattern & Dimensions"| D["Structured Attribute Pool"]
    D --> E["SEO Copywriter & HTML Bullet Synthesizer"]
    E --> F["Local SQLite Enriched Catalog DB"]
    F --> G["React 19 Emerald Shopify Studio"]
    G -->|"1-Click Bulk Sync"| H["Shopify Admin GraphQL (productUpdateBulk)"]
```

---

## 🗄️ 3. Embedded Database Schema (`rusqlite`)

```sql
-- Local Embedded Database Schema: catalog_enricher.db
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS store_connections (
    id TEXT PRIMARY KEY,                       -- UUID v4
    store_name TEXT NOT NULL,
    platform TEXT CHECK(platform IN ('shopify', 'woocommerce', 'csv_only')) NOT NULL,
    shop_domain TEXT,                          -- e.g. "brand.myshopify.com"
    encrypted_access_token TEXT,               -- Encrypted via Windows DPAPI
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS catalog_products (
    id TEXT PRIMARY KEY,                       -- UUID v4
    store_id TEXT REFERENCES store_connections(id) ON DELETE CASCADE,
    external_product_id TEXT,                  -- Shopify Product ID
    sku TEXT NOT NULL UNIQUE,
    original_title TEXT NOT NULL,
    enriched_title TEXT,
    original_description TEXT,
    enriched_description_html TEXT,
    seo_meta_title TEXT,
    seo_meta_description TEXT,
    primary_image_url TEXT NOT NULL,
    detected_attributes_json TEXT,             -- JSON map: {"material": "Cotton", "fit": "Oversized"}
    status TEXT CHECK(status IN ('raw', 'enriching', 'ready', 'synced')) DEFAULT 'raw',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS product_images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id TEXT NOT NULL REFERENCES catalog_products(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    is_primary INTEGER DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_cat_status ON catalog_products(status);
```

---

## 🔌 4. Tauri v2 IPC Command Interface

### Rust Backend Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};
use tauri::command;

#[derive(Debug, Serialize, Deserialize)]
pub struct ProductEnrichmentDTO {
    pub id: String,
    pub sku: String,
    pub title: String,
    pub enriched_title: Option<String>,
    pub image_url: String,
    pub detected_attributes: serde_json::Value,
    pub status: String,
}

#[command]
pub async fn enrich_product_batch(product_ids: Vec<String>) -> Result<u32, String> {
    // Calls Vision LLM in parallel to extract visual attributes and write SEO copy
    Ok(42)
}

#[command]
pub async fn sync_catalog_to_shopify(store_id: String) -> Result<u32, String> {
    // Pushes enriched products to Shopify via GraphQL mutations in Rust
    Ok(42)
}
```

### TypeScript Client Bridge (`src/types/ipc.ts`)
```typescript
export interface CatalogProduct {
  id: string;
  sku: string;
  title: string;
  enriched_title: string | null;
  image_url: string;
  detected_attributes: Record<string, string>;
  status: 'raw' | 'enriching' | 'ready' | 'synced';
}
```

---

## 🌐 5. External APIs, Vision Engines & E-Commerce Gateways

| Integration | Protocol | Endpoint | Auth Mechanism |
| :--- | :--- | :--- | :--- |
| **Vision LLM API** | HTTPS REST | OpenAI `gpt-4o` / Anthropic Claude 3.5 Sonnet | `Bearer {API_KEY}` |
| **Shopify Admin API** | HTTPS GraphQL | `POST /admin/api/2024-04/graphql.json` | `X-Shopify-Access-Token` |
| **WooCommerce REST API** | HTTPS REST | `PUT /wp-json/wc/v3/products/batch` | `Basic {KEY}:{SECRET}` |

---

## 📚 6. Documentation, GitHub References & Realistic Mock Data

### Official Documentation
- [Shopify Bulk Product Mutation Guide](https://shopify.dev/docs/api/admin-graphql/latest/mutations/productUpdate) - *GraphQL batch updates*
- [Google Merchant Center Product Data Spec](https://support.google.com/merchants/answer/7052112) - *Attribute taxonomy guidelines*
- [OpenAI Vision API Guide](https://platform.openai.com/docs/guides/vision) - *Extracting details from images*

### Reference GitHub Repositories
- [Shopify/shopify-api-node](https://github.com/Shopify/shopify-api-node) - *Shopify Admin SDK*
- [openai/openai-node](https://github.com/openai/openai-node) - *OpenAI SDK*

### Realistic Enriched Product Mock Payload (`test_data/enriched_product.json`)
```json
{
  "sku": "TEE-OVR-OLV-M",
  "original_title": "Green T-Shirt",
  "enriched_title": "Men's Heavyweight 100% Organic Cotton Oversized Crewneck Tee - Washed Olive",
  "detected_attributes": {
    "material": "100% Heavyweight Organic Cotton (240 GSM)",
    "color": "Washed Olive / Sage",
    "pattern": "Solid / Vintage Mineral Wash",
    "fit": "Relaxed Oversized Drop-Shoulder",
    "collar": "Ribbed Crewneck"
  },
  "enriched_description_html": "<h3>Elevate Your Daily Rotation</h3><p>Crafted from premium 240 GSM organic cotton, this oversized tee features a custom vintage wash for an authentic lived-in feel.</p><ul><li>240 GSM 100% Combed Organic Cotton</li><li>Reinforced double-needle collar and cuffs</li><li>Pre-shrunk for zero post-wash shrinkage</li></ul>",
  "seo_meta": {
    "meta_title": "Oversized Organic Cotton Crewneck Tee | Washed Olive",
    "meta_description": "Shop our heavyweight 100% organic cotton oversized tee in washed olive. Premium 240 GSM cotton with reinforced ribbed collar. Free US shipping over $75."
  },
  "image_alt_text": "Front view of model wearing oversized organic cotton washed olive crewneck t-shirt"
}
```

---

## 🚀 7. Core Features Checklist & Step-by-Step Milestones

- [ ] **Phase 1: Multi-Format Catalog Ingestor in Rust**:
  - Ingest product catalogs from CSV, Excel, or Shopify Admin GraphQL APIs.
  - Detect missing attributes, short descriptions, and empty alt-texts.
- [ ] **Phase 2: Vision LLM Image Attribute Extractor**:
  - Inspect product images extracting color, pattern, material, and style tags.
- [ ] **Phase 3: Emerald Shopify React 19 Frontend**:
  - Build catalog overview table with attribute pills and live Google preview.
  - Provide inline rich-text and HTML description editors.
- [ ] **Phase 4: SEO Copywriting & Alt-Text Generator**:
  - Construct SEO descriptions with bulleted feature points and keyword integration.
  - Generate compliant image alt-texts for accessibility and image search rankings.
- [ ] **Phase 5: Shopify & WooCommerce Bulk GraphQL Sync**:
  - Batch update 100+ products in parallel via GraphQL mutations with retry logic.
- [ ] **Phase 6: Catalog Audit & Quality Scoreboard**:
  - Track store-wide SEO compliance and catalog completeness scores.

---

- [ ] **Phase 7: Universal AI Assistant & Hybrid Model Selector (Gemini / ChatGPT / Local Ollama)**:
  - Add in-app API key configuration drawer with secure local encrypted storage for Google Gemini (`GEMINI_API_KEY`) and OpenAI ChatGPT (`OPENAI_API_KEY`).
  - Provide zero-token offline local Ollama integration (`http://localhost:11434` e.g. `llama3.2`, `deepseek-r1`, `mistral`) for privacy-sensitive users without API keys.
  - Implement interactive AI copilot assistant panel providing domain-specific intelligence and automated suggestions.
- [ ] **Phase 8: Dual-Distribution Packaging (`web-dist` & `desktop-dist`)**:
  - Compile optimized `web-dist/` production bundle ready for VPS domain hosting behind Nginx / Cloudflare.
  - Package standalone portable `desktop-dist/windows/*.exe` single-file executable for instant distribution to clients with zero installer friction.
  - Generate `desktop-dist/macos/*.dmg` universal binary bundle for macOS users.

---

## 🛡️ 8. Performance Budget & Validation Protocol
- **Vision Extraction Speed**: 10 product images analyzed and enriched in `< 4 seconds`.
- **Memory Footprint**: `< 55 MB` RAM in active catalog editing mode.
- **HTML Compliance**: 100% valid HTML markup compatible with all Shopify theme templates.

---

## 🧠 9. Universal AI Engine & Hybrid Model Fallback Matrix

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

### 1. Supported AI Providers & Models
- **Google Gemini**:
  - Models: `gemini-1.5-flash` (Default ultra-fast), `gemini-1.5-pro` (Deep reasoning).
  - Auth: In-app API key input box (`AI Settings > Gemini API Key`) stored securely via local platform encryption.
- **OpenAI ChatGPT**:
  - Models: `gpt-4o-mini` (Cost-effective fast reasoning), `gpt-4o` (Flagship multimodal).
  - Auth: In-app API key input box (`AI Settings > OpenAI API Key`).
- **Local Ollama (100% Offline & Private)**:
  - Models: `llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`.
  - Endpoint: Configurable local URL (Default: `http://localhost:11434`).
  - Ideal for: Enterprise air-gapped security, zero-token cost, and private local data processing.

### 2. In-App AI Assistant & Settings Drawer
- **Model Selector Dropdown**: Switch between Gemini, OpenAI, and Ollama with 1 click.
- **Connection Health Check**: Live latency ping button testing the active API key or Ollama socket.
- **Domain AI Copilot Drawer**: Interactive side panel providing real-time recommendations, syntax checks, and automated task execution.

---

## 📦 10. Dual-Distribution Build & Packaging Protocol

To support both cloud VPS deployments and zero-install desktop distribution, the build pipeline outputs two distinct distribution artifacts:

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Shared Hosting via Custom Domain.
- **Artifacts**: Minified SPA production bundle (`index.html`, optimized JS/CSS chunks, static assets) + pre-configured `nginx-vps.conf` reverse proxy template.
- **Build Command**: `pnpm run build:web-dist`
- **Deployment**: Upload `dist/web-dist/38-ai-product-catalog-enricher/` to `/var/www/html/` or configure Nginx/Caddy with SSL.

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone desktop executables for Windows and macOS users.
- **Artifacts**:
  - **Windows**: Single portable GUI executable (`38-ai-product-catalog-enricher.exe`) with embedded SQLite, native WebView2 bindings, and zero installer prerequisites.
  - **macOS**: Universal `.dmg` and `.app` bundles compatible with Apple Silicon (M1/M2/M3/M4) and Intel processors.
- **Build Command**: `pnpm run build:desktop-dist`
- **Distribution**: Share the single `.exe` or `.dmg` file directly with end-users for immediate double-click execution.
