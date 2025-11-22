import React, { useState } from 'react';
import { 
  Layers, 
  Wand2, 
  Sparkles, 
  Loader2, 
  Menu, 
  Download, 
  ImagePlus,
  Plus,
  Palette,
  Image as ImageIcon,
  User,
  Scissors,
  Blend,
  LayoutTemplate
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface CreativeFusionViewProps {
  onMenuClick: () => void;
}

type FusionMode = 'Style Transfer' | 'Realistic Composite' | 'Artistic Collage' | 'Character & Background';

interface ImageSlot {
  id: number;
  file: File | null;
  influence: number;
}

const CreativeFusionView: React.FC<CreativeFusionViewProps> = ({ onMenuClick }) => {
  // Section 1: Multi-Upload State
  const [slots, setSlots] = useState<ImageSlot[]>([
    { id: 1, file: null, influence: 50 },
    { id: 2, file: null, influence: 50 },
    { id: 3, file: null, influence: 50 },
    { id: 4, file: null, influence: 50 },
  ]);

  // Section 2: Fusion Mode
  const [fusionMode, setFusionMode] = useState<FusionMode>('Realistic Composite');

  // Section 3: Custom Instructions
  const [customInstruction, setCustomInstruction] = useState('');

  // Section 4: Aspect Ratio
  const [aspectRatio, setAspectRatio] = useState('1:1');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  const updateSlotFile = (id: number, file: File | null) => {
    setSlots(prev => prev.map(slot => slot.id === id ? { ...slot, file } : slot));
  };

  const updateSlotInfluence = (id: number, val: number) => {
    setSlots(prev => prev.map(slot => slot.id === id ? { ...slot, influence: val } : slot));
  };

  const handleGenerate = () => {
    const activeFiles = slots.filter(s => s.file !== null);
    if (activeFiles.length < 2) {
      alert("Mohon unggah minimal 2 gambar untuk melakukan fusi.");
      return;
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      // Mock results based on fusion
      setGeneratedImages([
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=60", 
        "https://images.unsplash.com/photo-1620421680010-0766ff230392?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1563089145-599997674d42?w=500&auto=format&fit=crop&q=60"
      ]);
      setLoading(false);
    }, 3000);
  };

  const fusionModes = [
    { id: 'Style Transfer', icon: <Palette size={18}/>, desc: 'Gaya Gbr 1 → Konten Gbr 2' },
    { id: 'Realistic Composite', icon: <Blend size={18}/>, desc: 'Gabung Objek Nyata' },
    { id: 'Artistic Collage', icon: <LayoutTemplate size={18}/>, desc: 'Campuran Abstrak' },
    { id: 'Character & Background', icon: <User size={18}/>, desc: 'Orang di Latar Baru' },
  ];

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
            <Layers className="text-teal-500" /> AI Creative Fusion
          </h2>
          <p className="text-sm md:text-base text-gray-500">Gabungkan konsep visual tingkat lanjut. Atur mode fusi, kontrol dominasi, dan ciptakan komposisi baru.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Section 1: Multi-Upload & Influence */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <ImagePlus className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">1. Unggah Gambar Sumber (Min 2)</h3>
             </div>

             <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {slots.map((slot) => (
                   <div key={slot.id} className="flex flex-col gap-2">
                      <div className="aspect-square">
                         <UploadBox 
                            label="" 
                            icon={Plus} 
                            subText={`Img ${slot.id}`} 
                            selectedFile={slot.file}
                            onFileSelect={(f) => updateSlotFile(slot.id, f)}
                         />
                      </div>
                      
                      {/* Influence Slider (Only if file exists) */}
                      <div className={`transition-opacity duration-300 ${slot.file ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                         <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                            <span>Power</span>
                            <span>{slot.influence}%</span>
                         </div>
                         <input 
                           type="range" 
                           min="0" 
                           max="100" 
                           value={slot.influence} 
                           onChange={(e) => updateSlotInfluence(slot.id, Number(e.target.value))}
                           className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-teal-400"
                         />
                      </div>
                   </div>
                ))}
             </div>
             <p className="text-[10px] text-gray-400 italic">*Slider menentukan seberapa dominan elemen gambar tersebut dalam hasil akhir.</p>
          </div>

          {/* Section 2: Fusion Mode */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Blend className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. Pilih Teknik Penggabungan</h3>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {fusionModes.map((mode) => (
                   <button
                     key={mode.id}
                     onClick={() => setFusionMode(mode.id as FusionMode)}
                     className={`p-3 rounded-xl border text-left transition-all flex items-center gap-3 ${
                        fusionMode === mode.id
                        ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200'
                        : 'bg-stone-50 border-stone-100 hover:bg-white'
                     }`}
                   >
                      <div className={`p-2 rounded-full ${fusionMode === mode.id ? 'bg-teal-100 text-teal-600' : 'bg-white text-gray-400'}`}>
                         {mode.icon}
                      </div>
                      <div>
                         <div className={`text-xs font-bold ${fusionMode === mode.id ? 'text-teal-800' : 'text-gray-700'}`}>{mode.id}</div>
                         <div className="text-[10px] text-gray-400">{mode.desc}</div>
                      </div>
                   </button>
                ))}
             </div>
          </div>

          {/* Section 3: Instruksi Kustom */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Wand2 className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Instruksi Kustom (Opsional)</h3>
             </div>
             
             <div className="relative">
               <textarea
                  className="w-full p-4 pr-10 rounded-xl border border-stone-200 bg-stone-50 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 resize-none h-28"
                  placeholder="Contoh: 'Ambil naga dari gambar 1, taruh di kastil gambar 2, tapi ubah suasananya menjadi malam hari dan hujan...'"
                  value={customInstruction}
                  onChange={(e) => setCustomInstruction(e.target.value)}
                />
                <Wand2 className="absolute top-4 right-4 w-4 h-4 text-teal-400" />
             </div>
          </div>

          {/* Section 4: Rasio */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Scissors className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">4. Rasio Aspek</h3>
             </div>
             <div className="flex gap-2">
                {['1:1', '16:9', '9:16', '4:3'].map((r) => (
                   <ToggleButton 
                     key={r}
                     label={r}
                     active={aspectRatio === r}
                     onClick={() => setAspectRatio(r)}
                   />
                ))}
             </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
            {loading ? 'Sedang Melakukan Fusi...' : 'Lakukan Fusi Kreatif (4 Variasi)'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Fusi Visual</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-square border border-stone-100">
                        <img src={img} alt={`Fusion ${idx}`} className="w-full h-full object-cover" />
                        
                        {/* Mode Badge */}
                        <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md">
                           <span className="text-[10px] font-bold text-white">
                             V{idx + 1}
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
                      <span className="text-xs text-gray-400">4 variasi unik berhasil dibuat</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Semua</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[500px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Layers size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Hasil penggabungan akan muncul di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default CreativeFusionView;