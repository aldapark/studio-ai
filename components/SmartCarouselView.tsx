import React, { useState } from 'react';
import { 
  Layers, 
  Sparkles, 
  Loader2, 
  Menu, 
  Download, 
  Image as ImageIcon,
  Lightbulb,
  ShoppingBag,
  BookOpen,
  Feather,
  ListOrdered,
  LayoutTemplate
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface SmartCarouselViewProps {
  onMenuClick: () => void;
}

type SourceType = 'Dari Topik/Ide' | 'Dari Produk';

const SmartCarouselView: React.FC<SmartCarouselViewProps> = ({ onMenuClick }) => {
  const [sourceType, setSourceType] = useState<SourceType>('Dari Topik/Ide');
  
  // Section 1: Structure
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState('Edukasi/Tips');
  const [audience, setAudience] = useState('Pemula');

  // Section 2: Slides & Engagement
  const [slideCount, setSlideCount] = useState(5);
  const [autoHook, setAutoHook] = useState(true);
  const [savePage, setSavePage] = useState(true);
  const [cta, setCta] = useState(true);

  // Section 3: Visual
  const [assetImage, setAssetImage] = useState<File | null>(null);
  const [layoutStyle, setLayoutStyle] = useState('Minimalist');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  const contentTypes = [
    { id: 'Edukasi/Tips', icon: <BookOpen size={18}/>, desc: 'Masalah -> Solusi' },
    { id: 'Storytelling', icon: <Feather size={18}/>, desc: 'Perjalanan/Cerita' },
    { id: 'Step-by-Step', icon: <ListOrdered size={18}/>, desc: 'Tutorial Urut' },
    { id: 'Product Showcase', icon: <ShoppingBag size={18}/>, desc: 'Fitur -> Manfaat' },
  ];

  const handleGenerate = () => {
    if (!topic && sourceType === 'Dari Topik/Ide') {
        alert("Mohon isi topik utama terlebih dahulu.");
        return;
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      // Mock generated carousel slides
      setGeneratedImages([
        "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&auto=format&fit=crop&q=60", // Slide 1 (Hook)
        "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=500&auto=format&fit=crop&q=60", // Slide 2 (Content)
        "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=500&auto=format&fit=crop&q=60", // Slide 3 (Content)
        "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=500&auto=format&fit=crop&q=60"  // Slide 4 (CTA)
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
            <Layers className="text-teal-500" /> Smart Carousel AI
          </h2>
          <p className="text-sm md:text-base text-gray-500">Rancang micro-blogging carousel yang viral. AI mengatur alur dari Hook hingga CTA.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Top Tabs */}
          <div className="bg-stone-200/50 p-1 rounded-2xl flex">
            {['Dari Topik/Ide', 'Dari Produk'].map((source) => (
              <button
                key={source}
                onClick={() => setSourceType(source as SourceType)}
                className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
                  sourceType === source
                    ? 'bg-white text-teal-700 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {source === 'Dari Topik/Ide' ? <Lightbulb size={14} /> : <ShoppingBag size={14} />}
                {source}
              </button>
            ))}
          </div>

          {/* Section 1: Struktur Konten */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <LayoutTemplate className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">1. Struktur Konten (Expert Strategy)</h3>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Topik Utama</label>
                <input 
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder={sourceType === 'Dari Topik/Ide' ? "Contoh: 5 Cara Merawat Wajah..." : "Contoh: Koleksi Baju Lebaran 2025..."}
                    className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 font-medium text-gray-700"
                />
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">Jenis Konten (Flow)</label>
                <div className="grid grid-cols-2 gap-3">
                   {contentTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setContentType(type.id)}
                        className={`text-left p-3 rounded-xl border transition-all flex gap-3 items-center ${
                           contentType === type.id
                           ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200 text-teal-800'
                           : 'bg-white border-stone-100 hover:bg-stone-50 text-gray-600'
                        }`}
                      >
                         <div className={`p-2 rounded-full shrink-0 ${contentType === type.id ? 'bg-teal-100' : 'bg-stone-100'}`}>
                            {type.icon}
                         </div>
                         <div>
                            <div className="text-xs font-bold">{type.id}</div>
                            <div className="text-[10px] opacity-70">{type.desc}</div>
                         </div>
                      </button>
                   ))}
                </div>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Target Audience</label>
                <select 
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 cursor-pointer"
                >
                  <option>Pemula</option>
                  <option>Profesional</option>
                  <option>Umum</option>
                  <option>Mahasiswa</option>
                  <option>Pebisnis</option>
                </select>
             </div>
          </div>

          {/* Section 2: Pengaturan Slide */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Layers className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. Pengaturan Slide (Engagement)</h3>
             </div>

             <div>
               <div className="flex justify-between text-xs font-semibold text-gray-500 mb-2">
                 <span>Jumlah Slide</span>
                 <span>{slideCount} Slides</span>
               </div>
               <input 
                 type="range"
                 min="3"
                 max="10"
                 step="1"
                 value={slideCount}
                 onChange={(e) => setSlideCount(Number(e.target.value))}
                 className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-teal-400"
               />
               <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                 <span>Min: 3</span>
                 <span>Max: 10</span>
               </div>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">Elemen Wajib</label>
                <div className="space-y-2">
                   {[
                     { label: 'Auto-Hook Headline (Slide 1)', state: autoHook, set: setAutoHook },
                     { label: "Halaman 'Save this Post' (Algoritma Booster)", state: savePage, set: setSavePage },
                     { label: 'Call to Action Kuat (Slide Akhir)', state: cta, set: setCta }
                   ].map((item, idx) => (
                      <div 
                        key={idx}
                        onClick={() => item.set(!item.state)}
                        className={`flex items-center p-3 rounded-xl border cursor-pointer transition-all ${
                          item.state ? 'bg-teal-50 border-teal-200' : 'bg-white border-stone-100 hover:bg-stone-50'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center mr-3 transition-colors ${
                          item.state ? 'bg-teal-400 border-teal-400' : 'border-gray-300 bg-white'
                        }`}>
                           {item.state && <Sparkles size={12} className="text-white" />}
                        </div>
                        <span className={`text-sm font-medium ${item.state ? 'text-teal-800' : 'text-gray-600'}`}>
                          {item.label}
                        </span>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* Section 3: Visual & Branding */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <ImageIcon className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Visual & Branding</h3>
             </div>

             <UploadBox 
                label="" 
                icon={ImageIcon} 
                subText="Unggah Gambar Pendukung/Logo" 
                selectedFile={assetImage}
                onFileSelect={setAssetImage}
             />

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Gaya Layout</label>
                <div className="grid grid-cols-2 gap-2">
                   {['Minimalist Type', 'Split Image', 'Full Visual', 'Corporate'].map(style => (
                      <ToggleButton 
                        key={style}
                        label={style}
                        active={layoutStyle === style}
                        onClick={() => setLayoutStyle(style)}
                      />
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
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Layers className="w-6 h-6" />}
            {loading ? 'Sedang Merancang...' : 'Rancang Carousel (Preview)'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Preview Alur Carousel</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  {/* Horizontal Scrollable Row for Carousel feeling */}
                  <div className="flex gap-3 overflow-x-auto pb-4 snap-x">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group shrink-0 w-48 aspect-[4/5] rounded-xl overflow-hidden bg-gray-100 border border-stone-100 snap-center shadow-sm">
                        <img src={img} alt={`Slide ${idx + 1}`} className="w-full h-full object-cover" />
                        
                        {/* Slide Number Badge */}
                        <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md">
                           <span className="text-[10px] font-bold text-white">
                             Slide {idx + 1}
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
                  <div className="mt-2 flex justify-between items-center px-1">
                      <span className="text-xs text-gray-400">Menampilkan 4 dari {slideCount} slide yang dirancang</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Full Set</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[500px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Layers size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Preview slide akan muncul berurutan di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default SmartCarouselView;