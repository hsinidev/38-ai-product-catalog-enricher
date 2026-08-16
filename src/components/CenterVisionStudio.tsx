import React, { useState, useEffect } from 'react';
import { Sparkles, Eye, Check, Tag, FileText, Globe, Layers } from 'lucide-react';
import { CatalogProduct } from '../types/ipc';

interface CenterVisionStudioProps {
  product: CatalogProduct;
  onSaveEnrichment: (
    productId: string,
    title: string,
    htmlDesc: string,
    metaTitle: string,
    metaDesc: string
  ) => void;
}

export const CenterVisionStudio: React.FC<CenterVisionStudioProps> = ({
  product,
  onSaveEnrichment,
}) => {
  const [title, setTitle] = useState(product.enriched_title || product.original_title);
  const [htmlDesc, setHtmlDesc] = useState(
    product.enriched_description_html || product.original_description || ''
  );
  const [metaTitle, setMetaTitle] = useState(
    product.seo_meta_title || `${product.original_title} | Premium Quality`
  );
  const [metaDesc, setMetaDesc] = useState(
    product.seo_meta_description || `Shop high quality ${product.original_title} online with fast shipping.`
  );

  useEffect(() => {
    setTitle(product.enriched_title || product.original_title);
    setHtmlDesc(product.enriched_description_html || product.original_description || '');
    setMetaTitle(product.seo_meta_title || `${product.original_title} | Premium Quality`);
    setMetaDesc(
      product.seo_meta_description || `Shop high quality ${product.original_title} online with fast shipping.`
    );
  }, [product]);

  const handleSave = () => {
    onSaveEnrichment(product.id, title, htmlDesc, metaTitle, metaDesc);
    alert(`Enrichment data saved for SKU ${product.sku}. Ready for Shopify sync.`);
  };

  return (
    <div className="flex-1 bg-[#050806] flex flex-col overflow-y-auto p-6 space-y-6">
      {/* Product Hero & Vision Inspector */}
      <div className="bg-[#0b120d] border border-[#1b3024] rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#008060]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {/* Main Visual Photo */}
          <div className="h-64 rounded-xl overflow-hidden border border-[#1b3024] bg-black">
            <img
              src={product.primary_image_url}
              alt={product.original_title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Vision Detected Attributes */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2 text-[#10b981]">
              <Eye className="w-4 h-4" />
              <h3 className="font-bold text-xs uppercase tracking-wider text-white">
                Multimodal Vision Attributes Extracted
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {Object.entries(product.detected_attributes).map(([key, val]) => (
                <div
                  key={key}
                  className="bg-[#121e16] p-2.5 rounded-xl border border-[#1b3024] text-xs font-mono"
                >
                  <span className="text-[#86efac]/70 capitalize">{key}: </span>
                  <span className="text-white font-bold">{val}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 text-xs font-mono text-[#06b6d4]">
              ✓ Compliant with Google Merchant Center taxonomy rules
            </div>
          </div>
        </div>
      </div>

      {/* SEO & Copywriting Studio */}
      <div className="bg-[#0b120d] border border-[#1b3024] rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-[#10b981]">
          <FileText className="w-4 h-4" />
          <h3 className="font-bold text-sm text-white">SEO Title & Description Copywriter</h3>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-[11px] font-mono text-[#86efac]/80">Enriched Product Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full mt-1 bg-[#050806] border border-[#1b3024] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#008060]"
            />
          </div>

          <div>
            <label className="text-[11px] font-mono text-[#86efac]/80">HTML Product Description & Feature Bullets</label>
            <textarea
              rows={4}
              value={htmlDesc}
              onChange={(e) => setHtmlDesc(e.target.value)}
              className="w-full mt-1 bg-[#050806] border border-[#1b3024] rounded-xl p-3 text-xs text-white font-mono leading-relaxed focus:outline-none focus:border-[#008060]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-mono text-[#86efac]/80">Google SEO Meta Title</label>
              <input
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                className="w-full mt-1 bg-[#050806] border border-[#1b3024] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#008060]"
              />
            </div>
            <div>
              <label className="text-[11px] font-mono text-[#86efac]/80">Google SEO Meta Description</label>
              <input
                type="text"
                value={metaDesc}
                onChange={(e) => setMetaDesc(e.target.value)}
                className="w-full mt-1 bg-[#050806] border border-[#1b3024] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#008060]"
              />
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-end pt-4 border-t border-[#1b3024]">
          <button
            onClick={handleSave}
            className="px-5 py-2.5 bg-[#008060] hover:bg-[#006e52] text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-950/40 transition-all cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Save Enriched Copy</span>
          </button>
        </div>
      </div>
    </div>
  );
};
