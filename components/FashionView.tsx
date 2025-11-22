import React, { useState } from 'react';
import { 
  Shirt, 
  Image as ImageIcon, 
  Wand2, 
  Sparkles, 
  Square, 
  RectangleVertical, 
  RectangleHorizontal,
  Loader2,
  Menu,
  Download
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';
import { 
  FashionFormData, 
  ModelType, 
  Gender, 
  AgeGroup, 
  LocationType, 
  VisualStyle, 
  AspectRatio 
} from '../types';

interface FashionViewProps {
  onMenuClick: () => void;
}

const FashionView: React.FC<FashionViewProps> = ({ onMenuClick }) => {
  const [formData, setFormData] = useState<FashionFormData>({
    clothingImage: null,
    logoImage: null,
    modelType: ModelType.MANUSIA,
    gender: Gender.PRIA,
    age: AgeGroup.DEWASA,
    location: LocationType.INDOOR,
    visualStyle: VisualStyle.MINIMALIS,
    additionalInstructions: '',
    aspectRatio: AspectRatio.SQUARE
  });

  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpdate = (field: keyof FashionFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = async () => {
    if (!formData.clothingImage) {
      alert("Mohon unggah foto pakaian terlebih dahulu untuk melanjutkan simulasi.");
      // For simulation purposes we allow it, but usually we'd return here.
    }

    setLoading(true);
    setError(null);
    setGeneratedImages([]);

    // SIMULATION
    setTimeout(() => {
      setGeneratedImages([
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
      ]);
      setLoading(false);
    }, 3000);
  };

  return (
    <div className="max-w-6xl mx-auto pb-20">
      {/* Header with Mobile Menu Trigger */}
      <div className="mb-8 flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 bg-white rounded-xl shadow-sm border border-rose-100 text-gray-600 hover:bg-rose-50"
        >
          <Menu size={24} />
        </button>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">Fashion Studio</h2>
          <p className="text-sm md:text-base text-gray-500">Buat foto katalog fashion profesional dengan AI instan.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Inputs */}
        <div className="space-y-8 order-2 lg:order-1">
          
          {/* 1. Uploads */}
          <div className="flex gap-4 flex-col sm:flex-row">
            <UploadBox 
              label="1. Unggah Pakaian" 
              icon={Shirt} 
              subText="Klik atau seret" 
              selectedFile={formData.clothingImage}
              onFileSelect={(f) => handleUpdate('clothingImage', f)}
            />
            <UploadBox 
              label="2. Unggah Logo (Opsional)" 
              icon={ImageIcon} 
              subText="Klik atau seret"
              selectedFile={formData.logoImage}
              onFileSelect={(f) => handleUpdate('logoImage', f)}
            />
          </div>

          {/* 3. Jenis Model */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">3. Jenis Model</h3>
            <div className="grid grid-cols-2 gap-3">
              {Object.values(ModelType).map(type => (
                <ToggleButton 
                  key={type} 
                  label={type} 
                  active={formData.modelType === type} 
                  onClick={() => handleUpdate('modelType', type)} 
                />
              ))}
            </div>
          </div>

          {/* 4. Detail Model */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">4. Detail Model</h3>
            <div className="space-y-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <span className="text-xs font-medium text-gray-500 w-24">Jenis Kelamin</span>
                <div className="flex flex-1 gap-2">
                  {Object.values(Gender).map(g => (
                    <ToggleButton key={g} label={g} active={formData.gender === g} onClick={() => handleUpdate('gender', g)} />
                  ))}
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <span className="text-xs font-medium text-gray-500 w-24">Usia</span>
                <div className="flex flex-1 gap-2 overflow-x-auto">
                  {Object.values(AgeGroup).map(a => (
                    <ToggleButton key={a} label={a} active={formData.age === a} onClick={() => handleUpdate('age', a)} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 5. Lokasi */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">5. Lokasi</h3>
            <div className="flex gap-3">
                {Object.values(LocationType).map(l => (
                  <ToggleButton key={l} label={l} active={formData.location === l} onClick={() => handleUpdate('location', l)} />
                ))}
            </div>
          </div>

          {/* 6. Gaya Visual */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">6. Gaya Visual</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Object.values(VisualStyle).map(v => (
                <ToggleButton key={v} label={v} active={formData.visualStyle === v} onClick={() => handleUpdate('visualStyle', v)} />
              ))}
            </div>
          </div>

            {/* 7. Instruksi Tambahan */}
            <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">7. Instruksi Tambahan (Opsional)</h3>
            <div className="relative">
              <textarea
                className="w-full p-4 pr-10 rounded-2xl border border-gray-200 bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-300 transition-all resize-none h-28 shadow-sm"
                placeholder="Contoh: Ubah warna latar belakang menjadi pastel biru, pastikan model tersenyum natural..."
                value={formData.additionalInstructions}
                onChange={(e) => handleUpdate('additionalInstructions', e.target.value)}
              />
              <Wand2 className="absolute top-4 right-4 w-4 h-4 text-teal-400" />
            </div>
          </div>

          {/* 8. Pilih Rasio */}
          <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">8. Pilih Rasio</h3>
              <div className="flex gap-3 overflow-x-auto pb-2">
                <ToggleButton 
                  label="1:1" 
                  icon={<Square size={16} />} 
                  active={formData.aspectRatio === AspectRatio.SQUARE} 
                  onClick={() => handleUpdate('aspectRatio', AspectRatio.SQUARE)} 
                />
                <ToggleButton 
                  label="3:4" 
                  icon={<RectangleVertical size={16} />} 
                  active={formData.aspectRatio === AspectRatio.PORTRAIT} 
                  onClick={() => handleUpdate('aspectRatio', AspectRatio.PORTRAIT)} 
                />
                <ToggleButton 
                  label="16:9" 
                  icon={<RectangleHorizontal size={16} />} 
                  active={formData.aspectRatio === AspectRatio.LANDSCAPE} 
                  onClick={() => handleUpdate('aspectRatio', AspectRatio.LANDSCAPE)} 
                />
              </div>
          </div>

          {/* Generate Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
            {loading ? 'Sedang Membuat...' : 'Buat Foto Fashion'}
          </button>

          {error && (
            <div className="p-4 bg-rose-50 text-rose-600 rounded-xl text-sm border border-rose-100">
              {error}
            </div>
          )}

        </div>

        {/* Right Column: Preview - Sticky on Desktop */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Generator</h3>
              
              {generatedImages.length > 0 ? (
                /* Result Card Grid */
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-2 md:gap-4">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group aspect-[3/4] rounded-xl overflow-hidden bg-gray-100">
                        <img src={img} alt={`Generated ${idx}`} className="w-full h-full object-cover" />
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-end justify-end p-2">
                            <button className="opacity-0 group-hover:opacity-100 p-2 bg-white rounded-full shadow-sm text-gray-700 hover:text-teal-600 transition-all transform translate-y-2 group-hover:translate-y-0">
                              <Download size={16} />
                            </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between items-center px-2">
                      <span className="text-xs text-gray-400">4 variasi berhasil dibuat</span>
                      <button className="text-xs font-semibold text-teal-600 hover:text-teal-700">Unduh Semua</button>
                  </div>
                </div>
              ) : (
                /* Empty State */
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[400px] md:h-[600px]">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 md:w-32 md:h-32 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200 animate-pulse">
                          <Shirt size={50} className="md:w-16 md:h-16" />
                      </div>
                      <p className="text-gray-400 font-medium text-sm md:text-base">Hasil foto akan muncul di sini</p>
                    </div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute top-10 left-10 w-6 h-6 rounded-full bg-rose-100/50 blur-sm"></div>
                    <div className="absolute bottom-20 right-10 w-12 h-12 rounded-full bg-teal-50/50 blur-md"></div>
                </div>
              )}
            </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-xs text-gray-400 font-medium">
        © 2025. Al DA Studio v1.0 by Alda Park
      </footer>
    </div>
  );
};

export default FashionView;