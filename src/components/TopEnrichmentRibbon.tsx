import React from 'react';
import { Sparkles, Zap, Download, Sliders, CheckCircle2, ShoppingBag, Eye, Award } from 'lucide-react';

interface TopEnrichmentRibbonProps {
  totalSkus: number;
  enrichedCount: number;
  missingAltCount: number;
  seoScore: number;
  onAutoEnrich: () => void;
  onOpenAISettings: () => void;
}

export const TopEnrichmentRibbon: React.FC<TopEnrichmentRibbonProps> = ({
  totalSkus,
  enrichedCount,
  missingAltCount,
  seoScore,
  onAutoEnrich,
  onOpenAISettings,
}) => {
  return (
    <div className="h-[72px] bg-[#0b120d] border-b border-[#1b3024] px-6 flex items-center justify-between shrink-0">
      {/* Left: Branding */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#008060]/20 border border-[#008060]/50 flex items-center justify-center text-[#10b981]">
          <ShoppingBag className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-white text-base tracking-tight">AI Product Catalog & Vision Studio</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-[#008060]/20 text-[#10b981] border border-[#008060]/30">
              Shopify Ready
            </span>
          </div>
          <p className="text-xs text-[#86efac]/70 font-mono">
            Multimodal Vision AI Tagging • SEO Meta & Google Merchant Center Synced
          </p>
        </div>
      </div>

      {/* Center: Catalog Health Telemetry */}
      <div className="hidden lg:flex items-center gap-6 bg-[#050806] px-4 py-2 rounded-lg border border-[#1b3024]">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-4 h-4 text-[#06b6d4]" />
          <span className="text-xs text-[#86efac]/80">Catalog SKUs:</span>
          <span className="text-xs font-mono font-bold text-white">{totalSkus}</span>
        </div>
        <div className="w-[1px] h-4 bg-[#1b3024]" />
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
          <span className="text-xs text-[#86efac]/80">Enriched:</span>
          <span className="text-xs font-mono font-bold text-[#10b981]">{enrichedCount} ready</span>
        </div>
        <div className="w-[1px] h-4 bg-[#1b3024]" />
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-[#eab308]" />
          <span className="text-xs text-[#86efac]/80">SEO Score:</span>
          <span className="text-xs font-mono font-bold text-white">{seoScore}/100</span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onAutoEnrich}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#008060] hover:bg-[#006e52] text-white text-xs font-semibold rounded-lg shadow-lg shadow-emerald-950/30 transition-all cursor-pointer active:scale-95"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Auto-Enrich All via Vision AI</span>
        </button>

        <button
          onClick={() => alert('Pushed bulk product mutations to Shopify GraphQL Admin.')}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#121e16] hover:bg-[#1b3024] text-[#86efac] hover:text-white text-xs font-medium rounded-lg border border-[#1b3024] transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#10b981]" />
          <span>Push to Shopify</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-2 bg-[#121e16] hover:bg-[#1b3024] text-[#10b981] rounded-lg border border-[#1b3024] transition-all cursor-pointer"
          title="AI Model Settings"
        >
          <Sliders className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
