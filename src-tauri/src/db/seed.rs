use rusqlite::{params, Connection, Result};

pub fn seed_initial_catalog(conn: &Connection) -> Result<()> {
    let mut count_stmt = conn.prepare("SELECT COUNT(*) FROM catalog_products")?;
    let count: i64 = count_stmt.query_row([], |r| r.get(0))?;
    if count > 0 {
        return Ok(());
    }

    let products = vec![
        (
            "prod_1",
            "sh_prod_99181",
            "TEE-OVR-OLV-M",
            "Green T-Shirt",
            Some("Men's Heavyweight 100% Organic Cotton Oversized Crewneck Tee - Washed Olive"),
            "100% cotton green shirt. Good quality.",
            Some("<h3>Elevate Your Daily Rotation</h3><p>Crafted from premium 240 GSM organic cotton, this oversized tee features a custom vintage mineral wash for an authentic lived-in feel.</p><ul><li>240 GSM 100% Combed Organic Cotton</li><li>Reinforced double-needle collar and cuffs</li><li>Pre-shrunk for zero post-wash shrinkage</li></ul>"),
            Some("Oversized Organic Cotton Crewneck Tee | Washed Olive"),
            Some("Shop our heavyweight 100% organic cotton oversized tee in washed olive. Premium 240 GSM cotton with reinforced ribbed collar. Free US shipping over $75."),
            "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80",
            r#"{"material": "100% Heavyweight Organic Cotton (240 GSM)", "color": "Washed Olive / Sage", "pattern": "Solid / Mineral Wash", "fit": "Relaxed Oversized Drop-Shoulder", "collar": "Ribbed Crewneck"}"#,
            "ready"
        ),
        (
            "prod_2",
            "sh_prod_99182",
            "HOOD-HEAVY-BLK-L",
            "Black Hoodie",
            Some("Unisex 480 GSM French Terry Fleece Heavyweight Hoodie - Vintage Washed Black"),
            "Warm hoodie black color.",
            Some("<h3>Unmatched Heavyweight Comfort</h3><p>Engineered with custom-milled 480 GSM French Terry fleece, offering extreme warmth and structural drape without fleece linting.</p><ul><li>480 GSM Ultra-Dense French Terry Cotton</li><li>Double-lined hood with custom silver eyelets</li><li>Kangaroo pocket with bar-tack reinforcement</li></ul>"),
            Some("Vintage Washed Black French Terry Heavyweight Hoodie (480 GSM)"),
            Some("Discover our signature 480 GSM French Terry heavyweight hoodie in washed vintage black. Ultra-dense cotton build with double-lined hood."),
            "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&auto=format&fit=crop&q=80",
            r#"{"material": "100% French Terry Cotton (480 GSM)", "color": "Vintage Washed Black", "pattern": "Solid", "fit": "Boxy Cut", "hood": "Double Lined"}"#,
            "ready"
        ),
        (
            "prod_3",
            "sh_prod_99183",
            "CARGO-PNT-KHK-32",
            "Khaki Cargo Pants",
            None,
            "Pants with pockets. Regular khaki.",
            None,
            None,
            None,
            "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=80",
            r#"{"material": "Cotton Ripstop", "color": "Military Khaki", "pockets": "6-Pocket Tactical"}"#,
            "raw"
        ),
    ];

    for p in products {
        conn.execute(
            "INSERT INTO catalog_products (id, external_product_id, sku, original_title, enriched_title, original_description, enriched_description_html, seo_meta_title, seo_meta_description, primary_image_url, detected_attributes_json, status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)",
            params![p.0, p.1, p.2, p.3, p.4, p.5, p.6, p.7, p.8, p.9, p.10, p.11],
        )?;
    }

    Ok(())
}
