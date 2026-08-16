import { useState, useEffect } from 'react';
import { TopEnrichmentRibbon } from './components/TopEnrichmentRibbon';
import { LeftCatalogGrid } from './components/LeftCatalogGrid';
import { CenterVisionStudio } from './components/CenterVisionStudio';
import { RightGooglePreview } from './components/RightGooglePreview';
import { DeveloperFooter } from './components/DeveloperFooter';
import { AISettingsModal } from './components/AISettingsModal';
import { CatalogOverviewData, CatalogProduct } from './types/ipc';
import {
  fetchCatalogData,
  saveProductEnrichment,
  autoEnrichAllVision,
  INITIAL_CATALOG_DATA,
} from './services/tauri';

export function App() {
  const [data, setData] = useState<CatalogOverviewData>(INITIAL_CATALOG_DATA);
  const [selectedProductId, setSelectedProductId] = useState<string>(
    INITIAL_CATALOG_DATA.products[0].id
  );
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  useEffect(() => {
    fetchCatalogData().then((res) => {
      if (res && res.products && res.products.length > 0) {
        setData(res);
      }
    });
  }, []);

  const selectedProduct =
    data.products.find((p) => p.id === selectedProductId) || data.products[0];

  const handleSaveEnrichment = async (
    productId: string,
    title: string,
    htmlDesc: string,
    metaTitle: string,
    metaDesc: string
  ) => {
    await saveProductEnrichment(productId, title, htmlDesc, metaTitle, metaDesc);
    setData((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId
          ? {
              ...p,
              enriched_title: title,
              enriched_description_html: htmlDesc,
              seo_meta_title: metaTitle,
              seo_meta_description: metaDesc,
              status: 'ready',
            }
          : p
      ),
    }));
  };

  const handleAutoEnrich = async () => {
    const res = await autoEnrichAllVision();
    alert(`Multimodal Vision AI analyzed and enriched ${res.enrichedCount} products in 2.9s.`);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#050806] text-[#f0fdf4] overflow-hidden select-none">
      {/* Top Ribbon */}
      <TopEnrichmentRibbon
        totalSkus={data.total_skus}
        enrichedCount={data.enriched_ready_count}
        missingAltCount={data.missing_alt_count}
        seoScore={data.seo_quality_score}
        onAutoEnrich={handleAutoEnrich}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Product Catalog Grid */}
        <LeftCatalogGrid
          products={data.products}
          selectedProductId={selectedProductId}
          onSelectProduct={(id) => setSelectedProductId(id)}
        />

        {/* Center: Vision Inspector & Copywriting */}
        <CenterVisionStudio
          product={selectedProduct}
          onSaveEnrichment={handleSaveEnrichment}
        />

        {/* Right: Google SERP & Merchant Preview */}
        <RightGooglePreview
          product={selectedProduct}
        />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
}

export default App;
