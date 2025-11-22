import React, { useState } from 'react';
import { 
  ImagePlus, 
  Wand2, 
  Sparkles, 
  Square, 
  RectangleVertical, 
  RectangleHorizontal, 
  Loader2, 
  Menu, 
  Download,
  Plus
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface GabungGambarViewProps {
  onMenuClick: () => void;
}

const GabungGambarView: React.FC<GabungGambarViewProps> = ({ onMenuClick }) => {
  const [image1, setImage1] = useState<File | null>(null);
  const [image2, setImage2] = useState<File | null>(null);
  const [instruction, setInstruction] = useState('');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  const handleGenerate = () => {
    if (!image1 || !image2) {
      alert("Mohon unggah minimal 2 gambar untuk digabungkan.");
      // Proceeding for simulation purposes regardless
    }

    setLoading(true);
    setGeneratedImages([]);

    // Simulation
    setTimeout(() => {
      setGeneratedImages([
        "https://images.unsplash.com/photo-1620421680010-0766ff230392?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1633511090164-b43840ea90bf?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1544365558-35aa4afcf11f?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1627256196770-39a606dc5898?w=500&auto=format&fit=crop&q=60"
      ]);
      setLoading(false);
    }, 3000);
  };

  return (
    <div className="max-w-6xl mx-auto pb-20">
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 bg-white rounded-xl shadow-sm border border-rose-100 text-gray-600 hover:bg-rose-50"
        >
          <Menu size={24} />
        </button>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">Gabung Gambar</h2>
          <p className="text-sm md:text-base text-gray-500">Kombinasikan dua elemen visual menjadi satu karya seni baru.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Inputs */}
        <div className="space-y-8 order-2 lg:order-1">
          
          {/* Section 1: Uploads */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">1. Unggah Gambar (Min 2)</h3>
            <div className="flex gap-4 flex-col sm:flex-row">
              <UploadBox 
                label="Gambar Utama" 
                icon={Plus} 
                subText="Tambah Gambar" 
                selectedFile={image1}
                onFileSelect={setImage1}
              />
              <UploadBox 
                label="Gambar Pendukung" 
                icon={Plus} 
                subText="Tambah Gambar"
                selectedFile={image2}
                onFileSelect={setImage2}
              />
            </div>
          </div>

          {/* Section 2: Instruksi */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">2. Instruksi Tambahan</h3>
            <div className="relative">
              <textarea
                className="w-full p-4 pr-10 rounded-2xl border border-gray-200 bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-300 transition-all resize-none h-32 shadow-sm"
                placeholder="Contoh: Gabungkan kucing dan astronot dengan latar belakang galaksi neon..."
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
              />
              <Wand2 className="absolute top-4 right-4 w-4 h-4 text-teal-400" />
            </div>
          </div>

          {/* Section 3: Rasio */}
          <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">3. Pilih Rasio</h3>
              <div className="flex gap-3">
                <ToggleButton 
                  label="1:1" 
                  icon={<Square size={16} />} 
                  active={aspectRatio === '1:1'} 
                  onClick={() => setAspectRatio('1:1')} 
                />
                <ToggleButton 
                  label="16:9" 
                  icon={<RectangleHorizontal size={16} />} 
                  active={aspectRatio === '16:9'} 
                  onClick={() => setAspectRatio('16:9')} 
                />
                <ToggleButton 
                  label="9:16" 
                  icon={<RectangleVertical size={16} />} 
                  active={aspectRatio === '9:16'} 
                  onClick={() => setAspectRatio('9:16')} 
                />
              </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
            {loading ? 'Sedang Memproses...' : 'Buat 4 Variasi'}
          </button>

        </div>

        {/* Right Column: Preview Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Kombinasi</h3>
              
              {generatedImages.length > 0 ? (
                /* Result Grid 2x2 */
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group aspect-square rounded-xl overflow-hidden bg-gray-100 border border-stone-100">
                        <img src={img} alt={`Result ${idx}`} className="w-full h-full object-cover" />
                        
                        {/* Overlay Action */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                           <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full text-teal-600 shadow-sm hover:scale-110 transition-transform">
                             <Download size={18} />
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between items-center px-1">
                      <span className="text-xs text-gray-400">4 variasi berhasil dibuat</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Semua</button>
                  </div>
                </div>
              ) : (
                /* Empty State */
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[300px] lg:h-[500px]">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <ImagePlus size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Hasil gabungan akan muncul di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default GabungGambarView;