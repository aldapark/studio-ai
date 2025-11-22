import React, { useState } from 'react';
import { 
  Box, 
  Loader2, 
  Menu, 
  Download, 
  Image as ImageIcon, 
  Camera,
  Layers,
  Sun,
  Sparkles,
  Layout
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface CommercialStudioViewProps {
  onMenuClick: () => void;
}

type Category = 'Beauty & Skincare' | 'Food & Beverage' | 'Gadget & Tech' | 'Fashion Accessories';
type CameraAngle = 'Front View' | 'Flatlay' | 'Low Angle';
type LightingType = 'Softbox Studio' | 'Natural Window' | 'Golden Hour' | 'Neon Cyberpunk';
type ShadowType = 'Soft Shadow' | 'Hard Shadow' | 'Floating/No Shadow';

const CommercialStudioView: React.FC<CommercialStudioViewProps> = ({ onMenuClick }) => {
  const [activeCategory, setActiveCategory] = useState<Category>('Beauty & Skincare');
  
  // Section 1: Upload & Angle
  const [productImage, setProductImage] = useState<File | null>(null);
  const [cameraAngle, setCameraAngle] = useState<CameraAngle>('Front View');

  // Section 2: Surface
  const [surface, setSurface] = useState('Marmer Putih');

  // Section 3: Lighting
  const [lighting, setLighting] = useState<LightingType>('Softbox Studio');
  const [shadow, setShadow] = useState<ShadowType>('Soft Shadow');

  // Section 4: Decoration
  const [decoration, setDecoration] = useState('Minimalist');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  // Data
  const surfaces = [
    { id: 'Marmer Putih', color: 'bg-gray-100' },
    { id: 'Kayu Rustic', color: 'bg-amber-100' },
    { id: 'Podium/Pedestal', color: 'bg-stone-200' },
    { id: 'Air/Water Splash', color: 'bg-blue-100' },
    { id: 'Kain Sutra', color: 'bg-rose-50' },
    { id: 'Kaca Reflektif', color: 'bg-slate-200' }
  ];

  const decorations = ['Minimalist', 'Botanical', 'Luxury', 'Kitchen'];

  const handleGenerate = () => {
    if (!productImage) {
      alert("Mohon unggah foto produk terlebih dahulu.");
      return;
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      // Mock results based on category
      setGeneratedImages([
        "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1556228552-6c330c96a5b5?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1616617701257-c7be8cd60c39?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&auto=format&fit=crop&q=60"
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
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1 flex items-center gap-2">
            <Box className="text-teal-500" /> AI Commercial Studio
          </h2>
          <p className="text-sm md:text-base text-gray-500">Ubah foto produk biasa menjadi materi iklan komersial. Atur komposisi, alas, dan pencahayaan dalam satu klik.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Top Tabs (Industry) */}
          <div className="bg-stone-200/50 p-1 rounded-2xl overflow-x-auto">
             <div className="flex min-w-max sm:min-w-0 space-x-1">
                {['Beauty & Skincare', 'Food & Beverage', 'Gadget & Tech', 'Fashion Accessories'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat as Category)}
                    className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 whitespace-nowrap ${
                      activeCategory === cat 
                        ? 'bg-white text-teal-700 shadow-sm' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
             </div>
          </div>

          {/* Section 1: Upload & Camera */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Camera className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">1. Produk & Posisi Kamera</h3>
             </div>

             <UploadBox 
                label="" 
                icon={ImageIcon} 
                subText="Unggah Foto Produk (PNG/Transparan)" 
                selectedFile={productImage}
                onFileSelect={setProductImage}
             />

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Angle / Sudut Pandang</label>
                <div className="flex bg-stone-100 p-1 rounded-xl">
                   {['Front View', 'Flatlay', 'Low Angle'].map((angle) => (
                      <button
                        key={angle}
                        onClick={() => setCameraAngle(angle as CameraAngle)}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                           cameraAngle === angle
                           ? 'bg-white text-teal-700 shadow-sm'
                           : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        {angle}
                      </button>
                   ))}
                </div>
             </div>
          </div>

          {/* Section 2: Surface (Alas) */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Layers className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. Alas / Permukaan (Surface)</h3>
             </div>

             <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {surfaces.map((s) => (
                   <button
                     key={s.id}
                     onClick={() => setSurface(s.id)}
                     className={`p-3 rounded-xl border text-left transition-all flex flex-col gap-2 h-24 justify-between ${
                        surface === s.id
                        ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200'
                        : 'bg-stone-50 border-stone-100 hover:bg-white'
                     }`}
                   >
                      <div className={`w-full h-8 rounded-md ${s.color} opacity-80`}></div>
                      <div className={`text-xs font-bold ${surface === s.id ? 'text-teal-800' : 'text-gray-700'}`}>{s.id}</div>
                   </button>
                ))}
             </div>
          </div>

          {/* Section 3: Lighting & Shadow */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Sun className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Pencahayaan Studio</h3>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Tipe Cahaya</label>
                <div className="relative">
                   <select 
                     value={lighting}
                     onChange={(e) => setLighting(e.target.value as LightingType)}
                     className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 cursor-pointer"
                   >
                     <option>Softbox Studio</option>
                     <option>Natural Window</option>
                     <option>Golden Hour</option>
                     <option>Neon Cyberpunk</option>
                   </select>
                </div>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Efek Bayangan (Shadow)</label>
                <div className="flex gap-2">
                   {['Soft Shadow', 'Hard Shadow', 'Floating/No Shadow'].map((sh) => (
                      <ToggleButton 
                        key={sh}
                        label={sh.split('/')[0]}
                        active={shadow === sh}
                        onClick={() => setShadow(sh as ShadowType)}
                      />
                   ))}
                </div>
             </div>
          </div>

          {/* Section 4: Decoration */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Sparkles className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">4. Gaya Dekorasi</h3>
             </div>

             <div className="flex flex-wrap gap-2">
                {decorations.map((d) => (
                   <button
                     key={d}
                     onClick={() => setDecoration(d)}
                     className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                        decoration === d
                        ? 'bg-teal-100 border-teal-200 text-teal-800'
                        : 'bg-white border-stone-200 text-gray-500 hover:bg-stone-50'
                     }`}
                   >
                     {d}
                   </button>
                ))}
             </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Box className="w-6 h-6" />}
            {loading ? 'Sedang Menata Studio...' : 'Generate Foto Komersial (4 Variasi)'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Studio</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-square border border-stone-100">
                        <img src={img} alt={`Commercial ${idx}`} className="w-full h-full object-cover" />
                        
                        {/* Angle Badge */}
                        <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md">
                           <span className="text-[10px] font-bold text-white">
                             {cameraAngle}
                           </span>
                        </div>

                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-end justify-end p-2 opacity-0 group-hover:opacity-100">
                           <button className="p-1.5 bg-white rounded-lg text-teal-600 shadow-sm hover:bg-teal-50 transition-colors">
                             <Download size={16} />
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between items-center px-1">
                      <span className="text-xs text-gray-400">4 foto komersial profesional selesai</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Semua</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[500px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Layout size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Hasil foto produk akan muncul di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default CommercialStudioView;