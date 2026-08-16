import React from 'react';
import { Globe, Search, ExternalLink, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { CatalogProduct } from '../types/ipc';

interface RightGooglePreviewProps {
  product: CatalogProduct;
}

export const RightGooglePreview: React.FC<RightGooglePreviewProps> = ({
  product,
}) => {
  const displayTitle =
    product.seo_meta_title || product.enriched_title || product.original_title;
  const displayDesc =
    product.seo_meta_description ||
    product.original_description ||
    'Shop premium product with fast delivery.';

  return (
    <div className="w-[380px] bg-[#0b120d] border-l border-[#1b3024] flex flex-col shrink-0 overflow-y-auto p-5 space-y-6">
      {/* Live Google Search Engine Preview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#10b981]">
            <Search className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Google SERP Preview</h3>
          </div>
          <span className="text-xs font-mono text-[#06b6d4]">Rich Snippet</span>
        </div>

        {/* Mock Google Card */}
        <div className="p-4 bg-white rounded-xl space-y-1.5 shadow-md">
          <div className="flex items-center gap-1.5 text-xs text-[#202124]">
            <span className="font-semibold">yourbrand.com</span>
            <span className="text-gray-400">› products › {product.sku.toLowerCase()}</span>
          </div>

          <h4 className="text-sm font-semibold text-[#1a0dab] hover:underline cursor-pointer line-clamp-2">
            {displayTitle}
          </h4>

          <div className="flex items-center gap-1 text-xs text-[#70757a]">
            <span className="text-[#e37400]">★★★★★</span>
            <span>4.9 (128 reviews) • In stock</span>
          </div>

          <p className="text-xs text-[#4d5156] line-clamp-3 leading-relaxed">
            {displayDesc}
          </p>
        </div>
      </div>

      {/* Google Shopping Spec Checklist */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-white">Merchant Center Readiness</h4>

        <div className="p-4 bg-[#121e16] border border-[#1b3024] rounded-xl text-xs space-y-2 font-mono">
          <div className="flex items-center gap-2 text-[#10b981]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>High-res Primary Image URL</span>
          </div>
          <div className="flex items-center gap-2 text-[#10b981]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Material & Color Explicitly Tagged</span>
          </div>
          <div className="flex items-center gap-2 text-[#10b981]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Unique GTIN / SKU Format Valid</span>
          </div>
        </div>
      </div>
    </div>
  );
};
