import React, { useState } from 'react';
import { 
  Ruler, 
  Home, 
  Loader2, 
  Menu, 
  Download, 
  Image as ImageIcon,
  Armchair,
  Pencil,
  Hammer,
  PaintBucket,
  Palette,
  PenTool,
  Briefcase
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface ArchitectStudioViewProps {
  onMenuClick: () => void;
}

type WorkMode = 'Renovasi' | 'Virtual Staging' | 'Sketch to Real';

const ArchitectStudioView: React.FC<ArchitectStudioViewProps> = ({ onMenuClick }) => {
  const [activeMode, setActiveMode] = useState<WorkMode>('Renovasi');
  
  // Section 1: Context
  const [roomImage, setRoomImage] = useState<File | null>(null);
  const [roomType, setRoomType] = useState('Ruang Tamu');

  // Section 2: DNA Style
  const [architectStyle, setArchitectStyle] = useState('Japandi/Scandi');

  // Section 3: Materials
  const [colorPalette, setColorPalette] = useState('Warm/Earth Tone');
  const [material, setMaterial] = useState('Kayu Solid');

  // Section 4: Instructions
  const [instructions, setInstructions] = useState('');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  const styles = [
    { id: 'Japandi/Scandi', label: 'Japandi', desc: 'Kayu & Putih' },
    { id: 'Modern Luxury', label: 'Luxury', desc: 'Marmer & Emas' },
    { id: 'Industrial', label: 'Industrial', desc: 'Beton & Besi' },
    { id: 'Tropical Bali', label: 'Tropical', desc: 'Alam & Terbuka' },
    { id: 'Minimalist', label: 'Minimalist', desc: 'Bersih & Rapi' },
    { id: 'American Classic', label: 'Classic', desc: 'Elegan & Mewah' },
  ];

  const handleGenerate = () => {
    if (!roomImage) {
      alert("Mohon unggah foto atau sketsa ruangan terlebih dahulu.");
      return;
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      // Mock Images based on architectural style
      setGeneratedImages([
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1616137466211-f939a420be84?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1615873968403-89e068629265?w=500&auto=format&fit=crop&q=60"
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
            <Ruler className="text-teal-500" /> AI Architect Studio
          </h2>
          <p className="text-sm md:text-base text-gray-500">Ubah sketsa menjadi nyata, atau renovasi ruangan tua menjadi mahakarya arsitektur.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Top Tabs */}
          <div className="bg-stone-200/50 p-1 rounded-2xl flex">
            {[
              { id: 'Renovasi', icon: <Hammer size={14} /> },
              { id: 'Virtual Staging', icon: <Armchair size={14} /> },
              { id: 'Sketch to Real', icon: <Pencil size={14} /> }
            ].map((mode) => (
              <button
                key={mode.id}
                onClick={() => setActiveMode(mode.id as WorkMode)}
                className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeMode === mode.id 
                    ? 'bg-white text-teal-700 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {mode.icon} {mode.id}
              </button>
            ))}
          </div>

          {/* Section 1: Ruangan & Konteks */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Home className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">1. Ruangan & Konteks</h3>
             </div>

             <UploadBox 
                label="" 
                icon={ImageIcon} 
                subText={activeMode === 'Sketch to Real' ? "Unggah Sketsa Tangan" : "Unggah Foto Ruangan"} 
                selectedFile={roomImage}
                onFileSelect={setRoomImage}
             />

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Tipe Ruangan</label>
                <div className="relative">
                  <select 
                    value={roomType}
                    onChange={(e) => setRoomType(e.target.value)}
                    className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 cursor-pointer"
                  >
                    <option>Ruang Tamu</option>
                    <option>Kamar Tidur</option>
                    <option>Dapur</option>
                    <option>Kamar Mandi</option>
                    <option>Fasad Luar (Eksterior)</option>
                    <option>Taman</option>
                  </select>
                </div>
             </div>
          </div>

          {/* Section 2: DNA Desain */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <PenTool className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. DNA Desain (Style)</h3>
             </div>

             <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {styles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setArchitectStyle(style.id)}
                    className={`p-3 rounded-xl border transition-all flex flex-col items-center justify-center text-center gap-1 h-24 ${
                      architectStyle === style.id
                      ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200'
                      : 'bg-stone-50 border-stone-100 hover:bg-white'
                    }`}
                  >
                    <span className={`text-sm font-bold ${architectStyle === style.id ? 'text-teal-800' : 'text-gray-700'}`}>
                      {style.label}
                    </span>
                    <span className="text-[10px] text-gray-400">{style.desc}</span>
                  </button>
                ))}
             </div>
          </div>

          {/* Section 3: Material & Suasana */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Palette className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Detail Material & Suasana</h3>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Palette Warna</label>
                <div className="grid grid-cols-2 gap-2">
                   {['Warm/Earth Tone', 'Cool/Monochrome', 'Pastel Soft', 'Dark/Moody'].map(p => (
                      <ToggleButton 
                        key={p}
                        label={p}
                        active={colorPalette === p}
                        onClick={() => setColorPalette(p)}
                      />
                   ))}
                </div>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Material Dominan</label>
                <div className="flex flex-wrap gap-2">
                   {['Kayu Solid', 'Marmer', 'Kaca Besar', 'Batu Alam'].map(m => (
                      <button
                        key={m}
                        onClick={() => setMaterial(m)}
                        className={`text-xs py-2 px-3 rounded-lg border transition-all ${
                           material === m
                           ? 'bg-teal-50 border-teal-200 text-teal-700 font-bold' 
                           : 'bg-white border-stone-200 text-gray-500 hover:bg-stone-50'
                        }`}
                      >
                        {m}
                      </button>
                   ))}
                </div>
             </div>
          </div>

          {/* Section 4: Instructions */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Briefcase className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">4. Instruksi Spesifik</h3>
             </div>
             <textarea
                className="w-full p-4 rounded-xl border border-stone-200 bg-stone-50 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 resize-none h-28"
                placeholder="Catatan Khusus (Misal: Tambahkan lampu gantung besar di tengah, gunakan lantai parket, pastikan jendela terlihat luas...)"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
              />
          </div>

          {/* Action Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <PaintBucket className="w-6 h-6" />}
            {loading ? 'Sedang Merender...' : 'Render Desain (4 Variasi)'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Render Arsitektur</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-[4/3] border border-stone-100">
                        <img src={img} alt={`Render ${idx}`} className="w-full h-full object-cover" />
                        
                        {/* Style Badge */}
                        <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md">
                           <span className="text-[10px] font-bold text-white">
                             {architectStyle}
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
                      <span className="text-xs text-gray-400">4 render fotorealistik selesai</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Blueprint</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[500px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Ruler size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Visualisasi arsitektur akan muncul di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default ArchitectStudioView;