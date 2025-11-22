import React, { useState } from 'react';
import { 
  PenTool, 
  Loader2, 
  Menu, 
  Download, 
  Image as ImageIcon,
  Sliders,
  Palette,
  MousePointer2,
  Zap,
  Box,
  MonitorPlay,
  Brush,
  Droplets,
  Mountain,
  ScanFace
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface ConceptRenderViewProps {
  onMenuClick: () => void;
}

type InputType = 'Coretan Kasar (Doodle)' | 'Line Art Detail';
type ColorMode = 'Auto-Color (AI)' | 'Monochrome/Greyscale' | 'Gunakan Warna Sketsa';

const ConceptRenderView: React.FC<ConceptRenderViewProps> = ({ onMenuClick }) => {
  const [inputType, setInputType] = useState<InputType>('Coretan Kasar (Doodle)');
  
  // Section 1
  const [sketchImage, setSketchImage] = useState<File | null>(null);
  
  // Section 2: Style
  const [renderStyle, setRenderStyle] = useState('Photorealistic');
  const [category, setCategory] = useState<'Realism' | 'Artistic'>('Realism');

  // Section 3: Controls
  const [fidelity, setFidelity] = useState(50);
  const [colorMode, setColorMode] = useState<ColorMode>('Auto-Color (AI)');

  // Section 4: Prompt
  const [description, setDescription] = useState('');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  // Style Configuration
  const styles = {
    Realism: [
      { id: 'Photorealistic', icon: <ScanFace size={16} />, desc: 'Foto Nyata' },
      { id: 'Cinematic 3D', icon: <MonitorPlay size={16} />, desc: 'Unreal Engine 5' },
      { id: 'Product Studio', icon: <Box size={16} />, desc: 'Komersial' },
    ],
    Artistic: [
      { id: 'Digital Illustration', icon: <Brush size={16} />, desc: '2D Modern' },
      { id: 'Watercolor', icon: <Droplets size={16} />, desc: 'Cat Air' },
      { id: 'Anime/Manga', icon: <Zap size={16} />, desc: 'Japanese Style' },
      { id: 'Matte Painting', icon: <Mountain size={16} />, desc: 'Environment' },
    ]
  };

  const handleGenerate = () => {
    if (!sketchImage) {
      alert("Mohon unggah sketsa atau coretan terlebih dahulu.");
      return;
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      // Mock Images
      setGeneratedImages([
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=60", // Sci-fi / Abstract
        "https://images.unsplash.com/photo-1635326444826-06c8f6f30b88?w=500&auto=format&fit=crop&q=60", // Cyberpunk
        "https://images.unsplash.com/photo-1563089145-599997674d42?w=500&auto=format&fit=crop&q=60", // Neon
        "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=500&auto=format&fit=crop&q=60"  // 3D Render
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
            <PenTool className="text-teal-500" /> AI Concept & Render
          </h2>
          <p className="text-sm md:text-base text-gray-500">Ubah coretan kasar atau line art detail menjadi concept art profesional dan ilustrasi digital.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Section 1: Input & Definisi */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <MousePointer2 className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">1. Input & Definisi Awal</h3>
             </div>

             <UploadBox 
                label="" 
                icon={ImageIcon} 
                subText="Unggah Sketsa / Coretan" 
                selectedFile={sketchImage}
                onFileSelect={setSketchImage}
             />

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Tipe Input Sketsa</label>
                <div className="flex bg-stone-100 p-1 rounded-xl">
                   {['Coretan Kasar (Doodle)', 'Line Art Detail'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setInputType(type as InputType)}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                           inputType === type
                           ? 'bg-white text-teal-700 shadow-sm'
                           : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        {type}
                      </button>
                   ))}
                </div>
                <p className="text-[10px] text-gray-400 mt-2 ml-1">
                   {inputType === 'Coretan Kasar (Doodle)' 
                     ? '*AI akan lebih kreatif mengisi detail yang hilang.' 
                     : '*AI akan mematuhi struktur garis yang Anda buat.'}
                </p>
             </div>
          </div>

          {/* Section 2: Gaya Render */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Palette className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. Gaya Render (Target Output)</h3>
             </div>

             {/* Category Selector */}
             <div className="flex gap-4 border-b border-stone-100 pb-2 mb-2">
                {['Realism', 'Artistic'].map((cat) => (
                   <button
                     key={cat}
                     onClick={() => setCategory(cat as any)}
                     className={`text-sm font-bold pb-1 transition-colors ${
                        category === cat 
                        ? 'text-teal-600 border-b-2 border-teal-400' 
                        : 'text-gray-400 hover:text-gray-600'
                     }`}
                   >
                     {cat}
                   </button>
                ))}
             </div>

             {/* Style Grid */}
             <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {styles[category].map((style) => (
                   <button
                     key={style.id}
                     onClick={() => setRenderStyle(style.id)}
                     className={`p-3 rounded-xl border text-left transition-all hover:shadow-sm ${
                        renderStyle === style.id
                        ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200'
                        : 'bg-stone-50 border-stone-100 hover:bg-white'
                     }`}
                   >
                      <div className={`mb-2 w-8 h-8 rounded-full flex items-center justify-center ${renderStyle === style.id ? 'bg-teal-100 text-teal-600' : 'bg-white text-gray-400'}`}>
                         {style.icon}
                      </div>
                      <div className={`text-xs font-bold ${renderStyle === style.id ? 'text-teal-800' : 'text-gray-700'}`}>{style.id}</div>
                      <div className="text-[10px] text-gray-400">{style.desc}</div>
                   </button>
                ))}
             </div>
          </div>

          {/* Section 3: Kontrol Expert */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Sliders className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Kontrol Expert</h3>
             </div>

             {/* Fidelity Slider */}
             <div>
                <div className="flex justify-between items-center mb-2">
                   <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Fidelity (Kesesuaian Garis)</label>
                   <span className="text-xs font-bold text-teal-600">{fidelity}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={fidelity} 
                  onChange={(e) => setFidelity(Number(e.target.value))}
                  className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                   <span>Kreatif AI (Longgar)</span>
                   <span>Ikuti Garis (Ketat)</span>
                </div>
             </div>

             {/* Color Mode */}
             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Mode Warna</label>
                <div className="flex flex-wrap gap-2">
                   {['Auto-Color (AI)', 'Monochrome/Greyscale', 'Gunakan Warna Sketsa'].map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setColorMode(mode as ColorMode)}
                        className={`px-3 py-2 rounded-lg border text-xs font-bold transition-all ${
                           colorMode === mode
                           ? 'bg-teal-50 border-teal-200 text-teal-700'
                           : 'bg-white border-stone-200 text-gray-500 hover:bg-stone-50'
                        }`}
                      >
                        {mode}
                      </button>
                   ))}
                </div>
             </div>
          </div>

          {/* Section 4: Konteks */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div>
               <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Deskripsi Konsep & Material</label>
               <textarea
                  className="w-full p-4 rounded-xl border border-stone-200 bg-stone-50 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 resize-none h-24"
                  placeholder="Jelaskan material, pencahayaan, atau suasana. Misal: Robot ini terbuat dari logam berkarat di gurun pasir saat matahari terbenam..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
             </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <PenTool className="w-6 h-6" />}
            {loading ? 'Sedang Merender...' : 'Render Konsep (4 Variasi)'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Render</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-square border border-stone-100">
                        <img src={img} alt={`Concept ${idx}`} className="w-full h-full object-cover" />
                        
                        {/* Style Badge */}
                        <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md">
                           <span className="text-[10px] font-bold text-white">
                             {renderStyle}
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
                      <span className="text-xs text-gray-400">4 konsep berhasil dirender</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Galeri</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[500px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <PenTool size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Hasil render akan muncul di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default ConceptRenderView;