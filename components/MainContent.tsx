import React from 'react';
import { Menu } from 'lucide-react';
import HomeDashboardView from './HomeDashboardView';
import LookbookStudioView from './LookbookStudioView';
import CreativeFusionView from './CreativeFusionView';
import CommercialStudioView from './CommercialStudioView';
import WeddingDreamView from './WeddingDreamView';
import ArchitectStudioView from './ArchitectStudioView';
import ArtistryStudioView from './ArtistryStudioView';
import FotoModelView from './FotoModelView';
import StudioFotoAIView from './StudioFotoAIView';
import MagicEditorView from './MagicEditorView';
import MarketingAdsView from './MarketingAdsView';
import SmartCarouselView from './SmartCarouselView';
import ConceptRenderView from './ConceptRenderView';
import HandsOnStudioView from './HandsOnStudioView';
import VideoComposerView from './VideoComposerView';

interface MainContentProps {
  activeTab: string;
  onMenuClick: () => void;
}

const MainContent: React.FC<MainContentProps> = ({ activeTab, onMenuClick }) => {
  
  const renderContent = () => {
    switch (activeTab) {
      case 'Home':
        return <HomeDashboardView onMenuClick={onMenuClick} />;
      case 'AI Creative Fusion': // Was Gabung Gambar
        return <CreativeFusionView onMenuClick={onMenuClick} />;
      case 'AI Product Studio': // Was Photo Produk
        return <CommercialStudioView onMenuClick={onMenuClick} />;
      case 'AI Lookbook Studio': // Was Fashion
        return <LookbookStudioView onMenuClick={onMenuClick} />;
      case 'Wedding Dream AI':
        return <WeddingDreamView onMenuClick={onMenuClick} />;
      case 'Foto Model':
        return <FotoModelView onMenuClick={onMenuClick} />;
      case 'Studio Foto AI': // Was Sewa Fotografer
        return <StudioFotoAIView onMenuClick={onMenuClick} />;
      case 'AI Video Composer Pro':
        return <VideoComposerView onMenuClick={onMenuClick} />;
      case 'Magic Editor AI': // Was Editing Photo
        return <MagicEditorView onMenuClick={onMenuClick} />;
      case 'AI Hands-On Studio':
        return <HandsOnStudioView onMenuClick={onMenuClick} />;
      case 'AI Architect Studio': // Was Desain Rumah
        return <ArchitectStudioView onMenuClick={onMenuClick} />;
      case 'AI Marketing Ads': // Was Bikin Banner
        return <MarketingAdsView onMenuClick={onMenuClick} />;
      case 'Smart Carousel AI': // Was Bikin Carousel
        return <SmartCarouselView onMenuClick={onMenuClick} />;
      case 'AI Concept & Render': // Was Sketsa Gambar
        return <ConceptRenderView onMenuClick={onMenuClick} />;
      case 'AI Artistry Studio': // Was Art & Karikatur
        return <ArtistryStudioView onMenuClick={onMenuClick} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
             <div className="mb-6 flex items-center gap-4 md:hidden w-full">
               <button onClick={onMenuClick} className="p-2 bg-white rounded-xl shadow-sm">
                 <Menu size={24} />
               </button>
             </div>
             <div className="bg-white p-12 rounded-3xl shadow-sm border border-stone-100 max-w-md">
                <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
                   <span className="text-2xl">🚧</span>
                </div>
                <h2 className="text-xl font-bold text-gray-700 mb-2">Fitur Belum Tersedia</h2>
                <p className="text-gray-500">
                  Halaman <strong>{activeTab}</strong> sedang dalam pengembangan. Silakan coba menu lain yang tersedia.
                </p>
             </div>
          </div>
        );
    }
  };

  return (
    <main className="flex-1 bg-stone-50 h-full overflow-y-auto rounded-br-3xl p-4 md:p-10 relative w-full">
       {renderContent()}
    </main>
  );
};

export default MainContent;