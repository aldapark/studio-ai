import React, { useState } from 'react';
import { 
  Wand2, 
  Sparkles, 
  Loader2, 
  Menu, 
  Download, 
  Image as ImageIcon,
  Eraser,
  Maximize,
  Scissors,
  Palette as PaletteIcon,
  Activity,
  RefreshCcw,
  Eye,
  Sliders
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface MagicEditorViewProps {
  onMenuClick: () => void;
}

type EditorMode = 'Creative Edit' | 'Restorasi Foto';

const MagicEditorView: React.FC<MagicEditorViewProps> = ({ onMenuClick }) => {
  const [activeMode, setActiveMode] = useState<EditorMode>('Creative Edit');
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [activeTool, setActiveTool] = useState('');
  const [aiStrength, setAiStrength] = useState(70);
  const [grading, setGrading] = useState('Natural');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  // Creative Tools Configuration
  const creativeTools = [
    { id: 'Hapus Background', icon: <Scissors size={20} />, desc: 'Clean Cut' },
    { id: 'Upscale 4K', icon: <Maximize size={20} />, desc: 'Perjelas Resolusi' },
    { id: 'Magic Eraser', icon: <Eraser size={20} />, desc: 'Hapus Objek' },
    { id: 'Color Grade', icon: <PaletteIcon size={20} />, desc: 'Koreksi Warna' },
  ];

  // Restoration Tools Configuration
  const restorationTools = [
    { id: 'Hapus Goresan', icon: <Activity size={20} />, desc: 'Perbaiki Fisik' },
    { id: 'Warnai Foto', icon: <RefreshCcw size={20} />, desc: 'Hitam Putih -> Warna' },
    { id: 'Pertajam Wajah', icon: <Eye size={20} />, desc: 'Deblur Otomatis' },
  ];

  const handleGenerate = () => {
    if (!uploadedImage) {
      alert("Mohon unggah foto yang ingin diedit terlebih dahulu.");
      return;
    }
    if (!activeTool) {
      alert("Silakan pilih Magic Tool yang ingin digunakan.");
      return;
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      // Mock Logic: Different images based on mode
      if (activeMode === 'Creative Edit') {
        setGeneratedImages([
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60", // Original-ish
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60", // Filter 1
          "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&auto=format&fit=crop&q=60", // Filter 2
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60"  // Filter 3
        ]);
      } else {
        // Restoration Mock
        setGeneratedImages([
           "https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=500&auto=format&fit=crop&q=60",
           "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60",
           "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=500&auto=format&fit=crop&q=60",
           "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60"
        ]);
      }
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
            <Wand2 className="text-teal-500" /> Magic Editor AI
          </h2>
          <p className="text-sm md:text-base text-gray-500">Satu alat untuk segala kebutuhan editing. Tingkatkan kualitas atau ubah nuansa dalam sekejap.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Top Tabs */}
          <div className="bg-stone-200/50 p-1 rounded-2xl flex">
            {['Creative Edit', 'Restorasi Foto'].map((mode) => (
              <button
                key={mode}
                onClick={() => {
                  setActiveMode(mode as EditorMode);
                  setActiveTool(''); // Reset tool on mode switch
                }}
                className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 ${
                  activeMode === mode 
                    ? 'bg-white text-teal-700 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Section 1: Upload */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">1. Unggah Media</h3>
            <UploadBox 
              label="" 
              icon={ImageIcon} 
              subText="Unggah Foto untuk Diedit" 
              selectedFile={uploadedImage}
              onFileSelect={setUploadedImage}
            />
          </div>

          {/* Section 2: AI Tools */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Sparkles className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. Pilih Magic Tool</h3>
             </div>

             <div className="grid grid-cols-2 gap-3">
                {activeMode === 'Creative Edit' 
                  ? creativeTools.map((tool) => (
                      <button
                        key={tool.id}
                        onClick={() => setActiveTool(tool.id)}
                        className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 text-center hover:shadow-md ${
                          activeTool === tool.id
                          ? 'bg-teal-50 border-teal-200 text-teal-700 ring-1 ring-teal-200'
                          : 'bg-stone-50 border-stone-100 text-gray-600 hover:bg-white'
                        }`}
                      >
                        <div className={`p-2 rounded-full ${activeTool === tool.id ? 'bg-teal-100 text-teal-600' : 'bg-stone-200 text-gray-500'}`}>
                          {tool.icon}
                        </div>
                        <div>
                          <div className="font-bold text-sm">{tool.id}</div>
                          <div className="text-[10px] opacity-70">{tool.desc}</div>
                        </div>
                      </button>
                    ))
                  : restorationTools.map((tool) => (
                      <button
                        key={tool.id}
                        onClick={() => setActiveTool(tool.id)}
                        className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 text-center hover:shadow-md ${
                          activeTool === tool.id
                          ? 'bg-teal-50 border-teal-200 text-teal-700 ring-1 ring-teal-200'
                          : 'bg-stone-50 border-stone-100 text-gray-600 hover:bg-white'
                        }`}
                      >
                        <div className={`p-2 rounded-full ${activeTool === tool.id ? 'bg-teal-100 text-teal-600' : 'bg-stone-200 text-gray-500'}`}>
                          {tool.icon}
                        </div>
                        <div>
                          <div className="font-bold text-sm">{tool.id}</div>
                          <div className="text-[10px] opacity-70">{tool.desc}</div>
                        </div>
                      </button>
                    ))
                }
             </div>
          </div>

          {/* Section 3: Fine Tuning */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Sliders className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Pengaturan Lanjutan</h3>
             </div>

             {/* Slider */}
             <div>
               <div className="flex justify-between text-xs font-semibold text-gray-500 mb-2">
                 <span>Tingkat Kekuatan AI</span>
                 <span>{aiStrength}%</span>
               </div>
               <input 
                 type="range"
                 min="0"
                 max="100"
                 value={aiStrength}
                 onChange={(e) => setAiStrength(Number(e.target.value))}
                 className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-teal-400"
               />
               <p className="text-[10px] text-gray-400 mt-1">Geser ke kanan untuk efek yang lebih dramatis.</p>
             </div>

             {/* Color Grading */}
             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block mt-4">Nuansa Hasil (Color Grading)</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                   {['Natural', 'Cinematic', 'Vibrant', 'Moody B&W'].map(g => (
                      <ToggleButton 
                        key={g}
                        label={g}
                        active={grading === g}
                        onClick={() => setGrading(g)}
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
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Wand2 className="w-6 h-6" />}
            {loading ? 'Sedang Memproses...' : 'Proses Magic Edit (4 Variasi)'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Magic Edit</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-square">
                        <img src={img} alt={`Edited ${idx}`} className="w-full h-full object-cover" />
                        
                        {/* Label overlay */}
                        <div className="absolute top-2 left-2 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg">
                           <span className="text-[10px] font-bold text-white">
                             {idx === 0 ? 'Original' : `Variasi ${idx}`}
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
                      <span className="text-xs text-gray-400">Proses selesai dalam 2.4 detik</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Simpan Album</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[400px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Wand2 size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Pilih tools dan proses untuk melihat hasil.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default MagicEditorView;