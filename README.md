# Catalog Gold — AI Product Catalog & Multilingual SEO Enricher

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-38-green?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Backend](https://img.shields.io/badge/Rust-2021%20Edition-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![SQLite WAL](https://img.shields.io/badge/SQLite-Embedded%20WAL-003B57?style=for-the-badge&logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Batch product catalog enricher that extracts technical specifications from raw vendor sheets, generates high-converting SEO copy in 12 languages, and standardizes multi-platform attributes.**

[Live Documentation](https://hsini.dev) • [Architecture Specification](./SPEC.md) • [Report Issue](https://github.com/hsinidev/38-ai-product-catalog-enricher/issues)

</div>

---

## ⚡ Overview

**Catalog Gold — AI Product Catalog & Multilingual SEO Enricher (`38-ai-product-catalog-enricher`)** is an enterprise-grade desktop automation application designed for **E-Commerce Content, PIM, Multilingual Copywriting & Technical Attribute Extraction**. Built with **Tauri v2**, an embedded **Rust backend**, **SQLite Write-Ahead Logging (`WAL`) local storage**, and a **React 19 + Tailwind CSS** frontend, this workstation operates completely offline with zero external server dependencies, providing sub-millisecond local latency, data privacy, and built-in multi-model AI orchestration (Google Gemini, OpenAI ChatGPT, and local Ollama).

---

## 🎨 Visual Identity & Design System

- **Theme**: Catalog Gold (Product Tag Matrix & AI Sparkle)
- **Base Canvas (`bg-base`)**: `#090804` — Deep dark desktop background.
- **Surface Elevation (`surface`)**: `#141108` — High-contrast container cards.
- **Primary Accent (`accent`)**: `#eab308` — Focus indicators, active status badges, and telemetry sparklines.
- **Typography**: `Plus Jakarta Sans` & `Inter` for crisp UI controls, paired with `JetBrains Mono` for telemetry values, currency, and IDs.

---

## 🌟 Key Capabilities & Feature Highlights

- 📝 Batch Technical Copy Generation: Generates compelling titles, bullet points, and Amazon A+ copy in seconds.
- 🌐 12-Language Localization: Context-aware localization preventing robotic translations of technical idioms.
- 🔍 Missing Attribute Imputer: Auto-fills missing weights, dimensions, materials, and compliance badges using AI.
- 📊 Real-Time SEO Quality Score: Audits keyword density, search volume potential, and character limits.
- 📦 Standalone Windows Studio: Local SQLite database with zero recurring SaaS token markups.

---

## 🏗️ Architecture & Data Flow

```mermaid
graph TD
    A["User Interaction / External Webhooks"] --> B["Tauri v2 Native Rust Core"]
    B --> C["Embedded SQLite WAL Database"]
    C --> D["Fast Query Engine & State Cache"]
    D --> E["Tauri IPC Command Channel"]
    E --> F["React 19 High-Density Operations Canvas"]
    F --> G["Universal Multi-Model AI Engine (Gemini / OpenAI / Ollama)"]
    G --> H["Automated Local Action Execution & Export"]
```

---

## 🗄️ Embedded Database Schema (`rusqlite`)

The application persists all state in a local SQLite database utilizing Write-Ahead Logging (`WAL`) mode for concurrent reads and sub-millisecond transactions:

| Table Name | Description |
| :--- | :--- |
| `catalog_products` | Product SKU, vendor title, category, raw specs, and catalog completeness score |
| `enriched_attributes` | Standardized attributes (dimensions, materials, wattage, certifications) |
| `localized_content` | Language codes, translated product titles, SEO descriptions, and feature bullet lists |
| `export_batches` | Export channels (Shopify, Amazon, WooCommerce, CSV) and generation dates |

---

## 🔌 Tauri v2 Native IPC Command Interface

| Command | Purpose |
| :--- | :--- |
| `fetch_catalog_data` | Loads product roster, enrichment progress gauges, and SEO readiness scores |
| `enrich_product_batch` | Executes multi-model AI extraction and copy synthesis on selected SKUs |
| `export_enriched_catalog` | Exports standardized catalog formatted for Shopify and Amazon |

---

## 📦 Dual-Distribution Directory Structure

```text
apps/38-ai-product-catalog-enricher/dist/
├── desktop/
│   └── 38-ai-product-catalog-enricher.exe      # Standalone Portable Windows Binary (Embedded SQLite + UI Assets)
└── web/
    ├── index.html          # Minified SPA Web Production Entrypoint
    └── assets/             # Optimized CSS & JavaScript Chunks
```

---

## 🚀 Getting Started & Local Development

### Prerequisites
1. **Node.js & pnpm**: Node.js `v20+` and pnpm `v9+` (`npm install -g pnpm`)
2. **Rust Toolchain**: `rustup default stable-x86_64-pc-windows-msvc`
3. **C++ Build Tools**: Visual Studio 2022 C++ Build Tools (MSVC v143)
4. **WebView2 Runtime**: Installed natively on Windows 10/11

### 1. Launch in Development Mode
```bash
# From the repository root
pnpm --filter @apps/38-ai-product-catalog-enricher dev

# Or launch with Tauri native desktop window
pnpm --filter @apps/38-ai-product-catalog-enricher tauri dev
```

### 2. Build Web Distribution (VPS / Cloud Hosting)
```bash
pnpm --filter @apps/38-ai-product-catalog-enricher build
# Output will be located in apps/38-ai-product-catalog-enricher/dist/web/
```

### 3. Build Standalone Portable Desktop Executable
```bash
pnpm --filter @apps/38-ai-product-catalog-enricher exec tauri build --no-bundle
# Output standalone executable will be located in apps/38-ai-product-catalog-enricher/dist/desktop/38-ai-product-catalog-enricher.exe
```

---

## 🧠 Universal Multi-Model AI Engine

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

1. **Google Gemini**: High-speed cloud reasoning via `gemini-1.5-flash` or `gemini-1.5-pro`.
2. **OpenAI ChatGPT**: Flagship cloud reasoning via `gpt-4o-mini` or `gpt-4o`.
3. **Local Ollama (100% Offline & Private)**: Local LLM inference via `http://localhost:11434` (`llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`) for zero-token cost and complete privacy.

---

## 🛡️ License & Author

- **Author**: HSINI MOHAMED (<contact@hsini.dev>)
- **Repository**: [https://github.com/hsinidev/38-ai-product-catalog-enricher](https://github.com/hsinidev/38-ai-product-catalog-enricher)
- **License**: MIT License — Free for commercial and private use.
