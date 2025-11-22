import React, { useState } from 'react';
import { 
  Box, 
  Info, 
  Sparkles, 
  Square, 
  RectangleVertical, 
  RectangleHorizontal, 
  Loader2, 
  Menu, 
  Download,
  Sun,
  Moon,
  Users,
  Zap
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface PhotoProdukViewProps {
  onMenuClick: () => void;
}

type ProductMode = 'Produk Saja' | 'Produk + Model';
type Lighting = 'Light' | 'Dark';
type Ambience = 'Clean' | 'Crowd';
type Ratio = '1:1' | '3:4' | '16:9' | '9:16';

const PhotoProdukView: React.FC<PhotoProdukViewProps> = ({ onMenuClick }) => {
  const [productMode, setProductMode] = useState<ProductMode>('Produk Saja');
  const [productImage, setProductImage] = useState<File | null>(null);
  const [lighting, setLighting] = useState<Lighting>('Light');
  const [ambience, setAmbience] = useState<Ambience>('Clean');
  const [aspectRatio, setAspectRatio] = useState<Ratio>('1:1');
  const [boosterEnabled, setBoosterEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  const handleGenerate = () => {
    if (!productImage) {
      alert("Mohon unggah foto produk terlebih dahulu.");
      // Proceeding for simulation regardless
    }

    setLoading(true);
    setGeneratedImages([]);

    // Simulation
    setTimeout(() => {
      setGeneratedImages([
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60"
      ]);
      setLoading(false);
    }, 3000);
  };

  return (
    <div className="max-w-6xl mx-auto pb-20">
      {/* Header */}
      <div className="mb-6 flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 bg-white rounded-xl shadow-sm border border-rose-100 text-gray-600 hover:bg-rose-50"
        >
          <Menu size={24} />
        </button>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">Photo Produk</h2>
          <p className="text-sm md:text-base text-gray-500">Buat katalog produk profesional tanpa studio fisik.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Configuration */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Top Tabs */}
          <div className="bg-stone-200/50 p-1 rounded-2xl flex">
            {(['Produk Saja', 'Produk + Model'] as ProductMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setProductMode(mode)}
                className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 ${
                  productMode === mode 
                    ? 'bg-white text-teal-700 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Info Banner */}
          <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4 flex gap-3 items-start">
             <div className="p-1.5 bg-teal-100 rounded-full text-teal-600 shrink-0 mt-0.5">
               <Info size={16} />
             </div>
             <p className="text-sm text-teal-800 leading-relaxed">
               Unggah foto produk Anda dan AI akan membuatkan berbagai skenario photoshoot profesional secara instan.
             </p>
          </div>

          {/* Section 1: Upload */}
          <div>
            <UploadBox 
                label="1. Unggah Foto Produk" 
                icon={Box} 
                subText="Klik atau seret foto produk" 
                selectedFile={productImage}
                onFileSelect={setProductImage}
              />
          </div>

          <div className="grid grid-cols-2 gap-6">
             {/* Section 2: Pencahayaan */}
             <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">2. Pilih Pencahayaan</h3>
                <div className="flex gap-2">
                  <ToggleButton 
                    label="Light" 
                    icon={<Sun size={14}/>}
                    active={lighting === 'Light'} 
                    onClick={() => setLighting('Light')} 
                  />
                  <ToggleButton 
                    label="Dark" 
                    icon={<Moon size={14}/>}
                    active={lighting === 'Dark'} 
                    onClick={() => setLighting('Dark')} 
                  />
                </div>
             </div>

             {/* Section 3: Suasana */}
             <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">3. Pilih Suasana</h3>
                <div className="flex gap-2">
                  <ToggleButton 
                    label="Clean" 
                    active={ambience === 'Clean'} 
                    onClick={() => setAmbience('Clean')} 
                  />
                  <ToggleButton 
                    label="Crowd" 
                    icon={<Users size={14}/>}
                    active={ambience === 'Crowd'} 
                    onClick={() => setAmbience('Crowd')} 
                  />
                </div>
             </div>
          </div>

          {/* Section 4: Rasio */}
          <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">4. Pilih Rasio</h3>
              <div className="grid grid-cols-4 gap-2">
                {['1:1', '3:4', '16:9', '9:16'].map((r) => (
                   <ToggleButton 
                   key={r}
                   label={r} 
                   active={aspectRatio === r} 
                   onClick={() => setAspectRatio(r as Ratio)} 
                 />
                ))}
              </div>
          </div>

          {/* Section 5: Mode Booster */}
          <div className="bg-gradient-to-r from-rose-50 to-rose-100/50 border border-rose-100 rounded-2xl p-4 flex items-center justify-between">
             <div>
                <div className="flex items-center gap-2 mb-1">
                  <Zap className={`w-4 h-4 ${boosterEnabled ? 'text-amber-400 fill-amber-400' : 'text-gray-400'}`} />
                  <span className="font-bold text-gray-800 text-sm">Aktifkan Mode Booster</span>
                </div>
                <p className="text-xs text-gray-500 max-w-[250px]">
                  Mode Booster akan menghasilkan 10 gambar produk dengan konsep super kreatif.
                </p>
             </div>
             
             {/* Toggle Switch */}
             <button 
               onClick={() => setBoosterEnabled(!boosterEnabled)}
               className={`
                 relative w-12 h-7 rounded-full transition-colors duration-300 shadow-inner
                 ${boosterEnabled ? 'bg-teal-400' : 'bg-gray-300'}
               `}
             >
               <span className={`
                 absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300
                 ${boosterEnabled ? 'translate-x-5' : 'translate-x-0'}
               `} />
             </button>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
            {loading ? 'Sedang Membuat...' : `Buat ${boosterEnabled ? '10' : '4'} Variasi`}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Preview Hasil</h3>
              
              {generatedImages.length > 0 ? (
                /* Result Grid */
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-square">
                        <img src={img} alt={`Product ${idx}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-end justify-end p-2 opacity-0 group-hover:opacity-100">
                           <button className="p-1.5 bg-white rounded-lg text-teal-600 shadow-sm hover:bg-teal-50 transition-colors">
                             <Download size={16} />
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* Empty State */
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[400px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Box size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Preview foto produk akan tampil di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default PhotoProdukView;