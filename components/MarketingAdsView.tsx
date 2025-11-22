import React, { useState } from 'react';
import { 
  Megaphone, 
  Target, 
  Loader2, 
  Menu, 
  Download, 
  Image as ImageIcon,
  Layout,
  Type,
  Briefcase,
  Palette,
  Store,
  Printer
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface MarketingAdsViewProps {
  onMenuClick: () => void;
}

type Platform = 'Social Media' | 'Marketplace' | 'Print Ads';

const MarketingAdsView: React.FC<MarketingAdsViewProps> = ({ onMenuClick }) => {
  const [platform, setPlatform] = useState<Platform>('Social Media');
  
  // Campaign Details
  const [objective, setObjective] = useState('Flash Sale');
  const [audience, setAudience] = useState('Gen Z');
  
  // Assets & Copy
  const [productImage, setProductImage] = useState<File | null>(null);
  const [logoImage, setLogoImage] = useState<File | null>(null);
  const [headline, setHeadline] = useState('');
  const [subText, setSubText] = useState('');
  const [cta, setCta] = useState('Beli Sekarang');

  // Visual Style
  const [theme, setTheme] = useState('Bold & Loud');
  const [colorPalette, setColorPalette] = useState('Neon');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  const handleGenerate = () => {
    if (!productImage) {
      alert("Mohon unggah foto produk terlebih dahulu.");
      return;
    }
    
    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      // Mock Images reflecting "Marketing/Ads" style
      setGeneratedImages([
        "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=500&auto=format&fit=crop&q=60", 
        "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500&auto=format&fit=crop&q=60", 
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&auto=format&fit=crop&q=60",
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
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1 flex items-center gap-2">
            <Megaphone className="text-teal-500" /> AI Marketing Ads
          </h2>
          <p className="text-sm md:text-base text-gray-500">Buat materi iklan berkonversi tinggi untuk Social Media & Marketplace dalam hitungan detik.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Top Tabs */}
          <div className="bg-stone-200/50 p-1 rounded-2xl flex">
            {[
              { id: 'Social Media', icon: <Layout size={14} /> },
              { id: 'Marketplace', icon: <Store size={14} /> },
              { id: 'Print Ads', icon: <Printer size={14} /> }
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setPlatform(p.id as Platform)}
                className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
                  platform === p.id 
                    ? 'bg-white text-teal-700 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {p.icon} {p.id}
              </button>
            ))}
          </div>

          {/* Section 1: Strategi Kampanye */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Target className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">1. Detail Kampanye</h3>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Tujuan Kampanye</label>
                  <div className="relative">
                    <select 
                      value={objective}
                      onChange={(e) => setObjective(e.target.value)}
                      className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100"
                    >
                      <option>Flash Sale</option>
                      <option>New Arrival</option>
                      <option>Grand Opening</option>
                      <option>Giveaway</option>
                      <option>Testimoni</option>
                    </select>
                  </div>
               </div>
               <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Target Audience</label>
                  <div className="flex flex-wrap gap-2">
                     {['Gen Z', 'Wanita Karir', 'Ibu & Anak', 'Umum'].map(aud => (
                        <button
                          key={aud}
                          onClick={() => setAudience(aud)}
                          className={`text-xs py-2 px-3 rounded-lg border transition-all ${
                             audience === aud
                             ? 'bg-teal-50 border-teal-200 text-teal-700 font-bold' 
                             : 'bg-white border-stone-200 text-gray-500 hover:bg-stone-50'
                          }`}
                        >
                          {aud}
                        </button>
                     ))}
                  </div>
               </div>
             </div>
          </div>

          {/* Section 2: Konten & Aset */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Briefcase className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. Konten & Aset Brand</h3>
             </div>

             <div className="flex gap-4 flex-col sm:flex-row">
                <div className="flex-grow">
                    <UploadBox 
                      label="" 
                      icon={ImageIcon} 
                      subText="Foto Produk" 
                      selectedFile={productImage}
                      onFileSelect={setProductImage}
                    />
                </div>
                <div className="w-full sm:w-32 shrink-0">
                    <UploadBox 
                      label="" 
                      icon={Store} 
                      subText="Logo (Opsional)" 
                      selectedFile={logoImage}
                      onFileSelect={setLogoImage}
                    />
                </div>
             </div>

             <div className="space-y-3 pt-2">
                <div>
                   <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Headline Utama</label>
                   <input 
                     type="text"
                     value={headline}
                     onChange={(e) => setHeadline(e.target.value)}
                     placeholder="Contoh: Diskon 50% All Items"
                     className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 font-bold text-gray-700"
                   />
                </div>
                <div className="flex gap-3">
                   <div className="flex-1">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Sub-teks</label>
                      <input 
                        type="text"
                        value={subText}
                        onChange={(e) => setSubText(e.target.value)}
                        placeholder="Hanya Hari Ini!"
                        className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 text-gray-600"
                      />
                   </div>
                   <div className="flex-1">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Tombol CTA</label>
                      <input 
                        type="text"
                        value={cta}
                        onChange={(e) => setCta(e.target.value)}
                        placeholder="Beli Sekarang"
                        className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 text-teal-700 font-medium"
                      />
                   </div>
                </div>
             </div>
          </div>

          {/* Section 3: Visual Style */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Palette className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Visual Style</h3>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Tema Desain</label>
                <div className="grid grid-cols-2 gap-2">
                   {['Minimalist', 'Bold & Loud', 'Luxury', 'Playful'].map(t => (
                      <ToggleButton 
                        key={t}
                        label={t}
                        active={theme === t}
                        onClick={() => setTheme(t)}
                      />
                   ))}
                </div>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Color Palette</label>
                <div className="flex gap-2">
                   {['Pastel', 'Neon', 'Monochrome', 'Gold'].map(c => (
                      <button
                        key={c}
                        onClick={() => setColorPalette(c)}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all border ${
                           colorPalette === c
                           ? 'bg-teal-50 border-teal-200 text-teal-700' 
                           : 'bg-white border-stone-200 text-gray-500'
                        }`}
                      >
                        {c}
                      </button>
                   ))}
                </div>
             </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Megaphone className="w-6 h-6" />}
            {loading ? 'Sedang Merancang Iklan...' : 'Generate 4 Iklan'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Preview Iklan</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-square border border-stone-100">
                        <img src={img} alt={`Ad ${idx}`} className="w-full h-full object-cover" />
                        
                        {/* Simulate Overlay Text for Realism */}
                        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
                            <p className="text-[10px] text-white font-bold truncate">{headline || 'Headline'}</p>
                            <p className="text-[8px] text-white/80 truncate">{subText || 'Subtext info'}</p>
                        </div>

                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-end justify-end p-2 opacity-0 group-hover:opacity-100 mb-8">
                           <button className="p-1.5 bg-white rounded-lg text-teal-600 shadow-sm hover:bg-teal-50 transition-colors">
                             <Download size={16} />
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between items-center px-1">
                      <span className="text-xs text-gray-400">4 variasi iklan siap tayang</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Semua</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[500px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Target size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Hasil desain iklan akan muncul di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default MarketingAdsView;