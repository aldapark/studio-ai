import React, { useState } from 'react';
import { 
  Palette, 
  Image as ImageIcon, 
  Loader2, 
  Menu, 
  Download,
  Brush,
  Pencil,
  PenTool
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface ArtKarikaturViewProps {
  onMenuClick: () => void;
}

const ArtKarikaturView: React.FC<ArtKarikaturViewProps> = ({ onMenuClick }) => {
  const [activeType, setActiveType] = useState<'Seni Lukis' | 'Karikatur'>('Seni Lukis');
  const [baseImage, setBaseImage] = useState<File | null>(null);
  const [artStyle, setArtStyle] = useState('Cat Air');
  const [prompt, setPrompt] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  const styles = ['Cat Air', 'Impresionis', 'Digital Art', 'Lukisan Minyak', 'Sketsa Pensil', 'Kustom'];

  const handleGenerate = () => {
    if (!baseImage) {
      alert("Mohon unggah foto untuk diubah menjadi karya seni.");
      // Simulation proceeds
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      setGeneratedImages([
        "https://images.unsplash.com/photo-1579783902614-a3fb39279c15?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1581337204873-ef36aa186caa?w=500&auto=format&fit=crop&q=60"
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
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">Art & Karikatur</h2>
          <p className="text-sm md:text-base text-gray-500">Ubah foto biasa menjadi karya seni menakjubkan.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Inputs */}
        <div className="space-y-8 order-2 lg:order-1">
          
          {/* Section 1: Upload */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">1. Unggah Foto</h3>
            <UploadBox 
              label="" 
              icon={ImageIcon} 
              subText="Klik atau seret foto wajah" 
              selectedFile={baseImage}
              onFileSelect={setBaseImage}
            />
          </div>

          {/* Section 2: Type Toggle */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">2. Pilih Jenis Seni</h3>
            <div className="bg-stone-100 p-1.5 rounded-2xl flex gap-2">
                <button 
                   onClick={() => setActiveType('Seni Lukis')}
                   className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-sm transition-all ${activeType === 'Seni Lukis' ? 'bg-white shadow-sm text-teal-700' : 'text-gray-500'}`}
                >
                   <Brush size={16} /> Seni Lukis
                </button>
                <button 
                   onClick={() => setActiveType('Karikatur')}
                   className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-sm transition-all ${activeType === 'Karikatur' ? 'bg-white shadow-sm text-teal-700' : 'text-gray-500'}`}
                >
                   <PenTool size={16} /> Karikatur
                </button>
            </div>
          </div>

          {/* Section 3: Styles Grid */}
          <div>
             <h3 className="text-sm font-semibold text-gray-700 mb-3">3. Gaya Artistik</h3>
             <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {styles.map((s) => (
                  <ToggleButton 
                    key={s}
                    label={s}
                    active={artStyle === s}
                    onClick={() => setArtStyle(s)}
                  />
                ))}
             </div>
          </div>

          {/* Section 4: Prompt */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">4. Detail Tambahan (Prompt)</h3>
            <div className="relative">
              <textarea
                className="w-full p-4 pr-10 rounded-2xl border border-stone-200 bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-300 transition-all resize-none h-24 shadow-sm"
                placeholder="Contoh: Buat latar belakang menjadi langit berbintang, ekspresi lebih ceria..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <Pencil className="absolute top-4 right-4 w-4 h-4 text-teal-400" />
            </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Palette className="w-6 h-6" />}
            {loading ? 'Sedang Melukis...' : 'Buat 4 Karya Seni'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Galeri Hasil</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-square">
                        <img src={img} alt={`Art ${idx}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-end justify-end p-2 opacity-0 group-hover:opacity-100">
                           <button className="p-1.5 bg-white rounded-lg text-teal-600 shadow-sm hover:bg-teal-50 transition-colors">
                             <Download size={16} />
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between items-center px-1">
                      <span className="text-xs text-gray-400">4 karya seni selesai</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Simpan Semua</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[400px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Palette size={40} />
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

export default ArtKarikaturView;