import React from 'react';
import { Tag, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { CatalogProduct } from '../types/ipc';

interface LeftCatalogGridProps {
  products: CatalogProduct[];
  selectedProductId: string;
  onSelectProduct: (id: string) => void;
}

export const LeftCatalogGrid: React.FC<LeftCatalogGridProps> = ({
  products,
  selectedProductId,
  onSelectProduct,
}) => {
  return (
    <div className="w-[440px] bg-[#0b120d] border-r border-[#1b3024] flex flex-col shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-[#1b3024] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4 text-[#10b981]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">Product Catalog</h2>
        </div>
        <span className="text-xs font-mono text-[#86efac]/70">{products.length} SKUs</span>
      </div>

      {/* Catalog List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {products.map((prod) => {
          const isSelected = prod.id === selectedProductId;
          const isEnriched = prod.status === 'ready';

          return (
            <div
              key={prod.id}
              onClick={() => onSelectProduct(prod.id)}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex gap-3 ${
                isSelected
                  ? 'bg-[#121e16] border-[#008060] shadow-lg shadow-emerald-950/40 translate-x-1'
                  : 'bg-[#121e16]/60 hover:bg-[#121e16] border-[#1b3024]'
              }`}
            >
              {/* Product Thumbnail */}
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-black shrink-0 border border-[#1b3024]">
                <img
                  src={prod.primary_image_url}
                  alt={prod.original_title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Details */}
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#06b6d4] bg-[#06b6d4]/10 px-1.5 py-0.5 rounded border border-[#06b6d4]/30">
                      {prod.sku}
                    </span>
                    {isEnriched ? (
                      <span className="text-[10px] font-mono text-[#10b981] flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Enriched</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-[#eab308] flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>Raw</span>
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-white text-xs leading-snug mt-1 truncate">
                    {prod.enriched_title || prod.original_title}
                  </h3>
                </div>

                <div className="text-[11px] font-mono text-[#86efac]/70 truncate">
                  {Object.keys(prod.detected_attributes).length} attributes detected
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
