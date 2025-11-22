import React, { useState } from 'react';
import { 
  Palette, 
  Image as ImageIcon, 
  Loader2, 
  Menu, 
  Download, 
  Brush, 
  Sparkles,
  Zap,
  Box,
  Droplets,
  Pencil,
  Mountain,
  Smile,
  EyeOff,
  Ghost
} from 'lucide-react';
import UploadBox from './UploadBox';

interface ArtistryStudioViewProps {
  onMenuClick: () => void;
}

type ArtMode = 'Classic Art' | 'Pop & Anime' | '3D & Karikatur';

const ArtistryStudioView: React.FC<ArtistryStudioViewProps> = ({ onMenuClick }) => {
  const [activeMode, setActiveMode] = useState<ArtMode>('Classic Art');
  
  // Section 1: Canvas
  const [referenceImage, setReferenceImage] = useState<File | null>(null);
  const [imaginationStrength, setImaginationStrength] = useState(60);

  // Section 2: Styles
  const [selectedStyle, setSelectedStyle] = useState('');

  // Section 3: Prompts
  const [positivePrompt, setPositivePrompt] = useState('');
  const [negativePromptEnabled, setNegativePromptEnabled] = useState(false);
  const [negativePrompt, setNegativePrompt] = useState('');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  // Style Configuration
  const artStyles = {
    'Classic Art': [
      { id: 'Oil Painting', icon: <Brush size={18} />, desc: 'Tekstur Minyak' },
      { id: 'Watercolor', icon: <Droplets size={18} />, desc: 'Basah & Pudar' },
      { id: 'Pencil Sketch', icon: <Pencil size={18} />, desc: 'Arsiran Kasar' },
      { id: 'Impressionism', icon: <Palette size={18} />, desc: 'Gaya Van Gogh' },
      { id: 'Ukiyo-e', icon: <Mountain size={18} />, desc: 'Cetak Jepang' },
    ],
    'Pop & Anime': [
      { id: 'Studio Ghibli', icon: <Sparkles size={18} />, desc: 'Lembut & Magis' },
      { id: 'Cyberpunk', icon: <Zap size={18} />, desc: 'Neon Future' },
      { id: 'Retro Comic', icon: <Smile size={18} />, desc: 'Pop Art Halftone' },
      { id: 'Makoto Shinkai', icon: <Mountain size={18} />, desc: 'Langit Detail' },
      { id: 'Vector Art', icon: <Box size={18} />, desc: 'Garis Tegas' },
    ],
    '3D & Karikatur': [
      { id: 'Pixar 3D Style', icon: <Box size={18} />, desc: 'Animasi Lucu' },
      { id: 'Claymation', icon: <Smile size={18} />, desc: 'Tekstur Lilin' },
      { id: 'Funko Pop', icon: <Box size={18} />, desc: 'Kepala Besar' },
      { id: 'Caricature Extreme', icon: <Smile size={18} />, desc: 'Distorsi Wajah' },
      { id: 'Low Poly', icon: <Box size={18} />, desc: 'Geometris' },
    ]
  };

  const handleGenerate = () => {
    if (!referenceImage) {
      alert("Mohon unggah foto referensi terlebih dahulu.");
      return;
    }
    if (!selectedStyle) {
       // Auto-select first style if none selected
       setSelectedStyle(artStyles[activeMode][0].id);
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      // Mock Images
      setGeneratedImages([
        "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=500&auto=format&fit=crop&q=60", 
        "https://images.unsplash.com/photo-1579783902614-a3fb39279c15?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1582201943021-e8e642609066?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=500&auto=format&fit=crop&q=60"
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
            <Palette className="text-teal-500" /> AI Artistry Studio
          </h2>
          <p className="text-sm md:text-base text-gray-500">Ubah foto biasa menjadi mahakarya seni digital. Pilih gaya lukisan klasik, pop culture, atau karakter 3D dalam sekejap.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Top Tabs */}
          <div className="bg-stone-200/50 p-1 rounded-2xl flex">
            {['Classic Art', 'Pop & Anime', '3D & Karikatur'].map((mode) => (
              <button
                key={mode}
                onClick={() => {
                    setActiveMode(mode as ArtMode);
                    setSelectedStyle(''); // Reset style on tab change
                }}
                className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 ${
                  activeMode === mode 
                    ? 'bg-white text-teal-700 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Section 1: Canvas & Source */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <ImageIcon className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">1. Canvas & Source</h3>
             </div>

             <UploadBox 
                label="" 
                icon={ImageIcon} 
                subText="Unggah Foto Referensi" 
                selectedFile={referenceImage}
                onFileSelect={setReferenceImage}
             />

             <div>
               <div className="flex justify-between text-xs font-semibold text-gray-500 mb-2">
                 <span>Tingkat Imajinasi AI</span>
                 <span>{imaginationStrength}%</span>
               </div>
               <input 
                 type="range"
                 min="0"
                 max="100"
                 value={imaginationStrength}
                 onChange={(e) => setImaginationStrength(Number(e.target.value))}
                 className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-teal-400"
               />
               <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                 <span>Mirip Foto Asli</span>
                 <span>Sangat Artistik/Berubah</span>
               </div>
             </div>
          </div>

          {/* Section 2: Gaya Visual */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Brush className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. Gaya Visual ({activeMode})</h3>
             </div>

             <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {artStyles[activeMode].map((style) => (
                   <button
                     key={style.id}
                     onClick={() => setSelectedStyle(style.id)}
                     className={`p-3 rounded-xl border text-left transition-all hover:shadow-sm flex flex-col gap-2 ${
                        selectedStyle === style.id
                        ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200'
                        : 'bg-stone-50 border-stone-100 hover:bg-white'
                     }`}
                   >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedStyle === style.id ? 'bg-teal-100 text-teal-600' : 'bg-white text-gray-400'}`}>
                         {style.icon}
                      </div>
                      <div>
                        <div className={`text-xs font-bold ${selectedStyle === style.id ? 'text-teal-800' : 'text-gray-700'}`}>{style.id}</div>
                        <div className="text-[10px] text-gray-400">{style.desc}</div>
                      </div>
                   </button>
                ))}
             </div>
          </div>

          {/* Section 3: Instruksi Detail */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Sparkles className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Instruksi Detail</h3>
             </div>

             {/* Positive Prompt */}
             <div>
               <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Apa yang ingin ditonjolkan?</label>
               <textarea
                  className="w-full p-4 rounded-xl border border-stone-200 bg-stone-50 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 resize-none h-20"
                  placeholder="Contoh: Tambahkan efek cahaya magis, buat latar belakang lebih cerah, pertahankan senyum..."
                  value={positivePrompt}
                  onChange={(e) => setPositivePrompt(e.target.value)}
                />
             </div>

             {/* Negative Prompt Toggle */}
             <div className="pt-2 border-t border-stone-100">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <EyeOff size={14} className="text-gray-400"/>
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Aktifkan Filter Negatif</span>
                    </div>
                    <button 
                      onClick={() => setNegativePromptEnabled(!negativePromptEnabled)}
                      className={`
                        relative w-10 h-6 rounded-full transition-colors duration-300
                        ${negativePromptEnabled ? 'bg-teal-400' : 'bg-stone-300'}
                      `}
                    >
                      <span className={`
                        absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300
                        ${negativePromptEnabled ? 'translate-x-4' : 'translate-x-0'}
                      `} />
                    </button>
                </div>

                {negativePromptEnabled && (
                   <div className="animate-in fade-in slide-in-from-top-2 duration-200">
                       <input 
                         type="text"
                         value={negativePrompt}
                         onChange={(e) => setNegativePrompt(e.target.value)}
                         placeholder="Apa yang dihindari? (Misal: Wajah rusak, blur, tangan berlebih...)"
                         className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 text-rose-700 placeholder-rose-300/70"
                       />
                   </div>
                )}
             </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Palette className="w-6 h-6" />}
            {loading ? 'Sedang Melukis...' : 'Ciptakan Karya Seni (4 Variasi)'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Galeri Karya</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-square border border-stone-100">
                        <img src={img} alt={`Art ${idx}`} className="w-full h-full object-cover" />
                        
                        {/* Style Badge */}
                        <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md">
                           <span className="text-[10px] font-bold text-white">
                             {selectedStyle || activeMode}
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
                      <span className="text-xs text-gray-400">4 variasi artistik selesai</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Simpan Koleksi</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[500px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Ghost size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Karya seni AI akan ditampilkan di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default ArtistryStudioView;