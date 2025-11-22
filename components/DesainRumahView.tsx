import React, { useState } from 'react';
import { 
  Home, 
  Image as ImageIcon, 
  Sparkles, 
  Loader2, 
  Menu, 
  Download,
  Sofa,
  Upload
} from 'lucide-react';
import UploadBox from './UploadBox';

interface DesainRumahViewProps {
  onMenuClick: () => void;
}

const DesainRumahView: React.FC<DesainRumahViewProps> = ({ onMenuClick }) => {
  const [activeTab, setActiveTab] = useState<'Interior' | 'Eksterior'>('Interior');
  const [roomImage, setRoomImage] = useState<File | null>(null);
  const [furnitureImage, setFurnitureImage] = useState<File | null>(null);
  const [furnitureText, setFurnitureText] = useState('');
  const [instruction, setInstruction] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  const handleGenerate = () => {
    if (!roomImage) {
      alert("Mohon unggah foto ruangan atau bangunan terlebih dahulu.");
      // Simulation proceeds
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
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
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">Desain Rumah AI</h2>
          <p className="text-sm md:text-base text-gray-500">Visualisasikan rumah impian Anda dalam hitungan detik.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Inputs */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Tabs */}
          <div className="bg-stone-200/50 p-1 rounded-2xl flex mb-2">
            {['Interior', 'Eksterior'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 ${
                  activeTab === tab 
                    ? 'bg-white text-teal-700 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Section 1: Upload */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">1. Ruangan Saat Ini</h3>
            <UploadBox 
              label="" 
              icon={Home} 
              subText={`Unggah Foto ${activeTab}`} 
              selectedFile={roomImage}
              onFileSelect={setRoomImage}
            />
          </div>

          {/* Section 2: Furniture / Element */}
          <div>
             <h3 className="text-sm font-semibold text-gray-700 mb-3">2. Tambah Elemen/Furnitur</h3>
             <div className="flex gap-3">
                <div className="flex-1 relative">
                    <input 
                      type="text"
                      value={furnitureText}
                      onChange={(e) => setFurnitureText(e.target.value)}
                      placeholder="Cth: Sofa kulit warna cokelat vintage..."
                      className="w-full h-full p-4 rounded-2xl border border-stone-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-300"
                    />
                </div>
                <div className="w-24 h-24 sm:w-32 sm:h-auto shrink-0">
                    <UploadBox 
                       label="" 
                       icon={Sofa} 
                       subText="Ref." 
                       selectedFile={furnitureImage}
                       onFileSelect={setFurnitureImage}
                    />
                </div>
             </div>
             <p className="text-[10px] text-gray-400 mt-2 ml-1">*Unggah foto furnitur spesifik jika ada (opsional)</p>
          </div>

          {/* Section 3: Instructions */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">3. Instruksi & Gaya</h3>
            <div className="relative">
              <textarea
                className="w-full p-4 pr-10 rounded-2xl border border-stone-200 bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-300 transition-all resize-none h-28 shadow-sm"
                placeholder="Jelaskan gaya yang diinginkan. Contoh: Ubah menjadi gaya Japandi dengan pencahayaan hangat..."
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
              />
              <Sparkles className="absolute top-4 right-4 w-4 h-4 text-teal-400" />
            </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Home className="w-6 h-6" />}
            {loading ? 'Sedang Mendesain...' : 'Desain Ruangan'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Desain</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-[4/3]">
                        <img src={img} alt={`Interior ${idx}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-end justify-end p-2 opacity-0 group-hover:opacity-100">
                           <button className="p-1.5 bg-white rounded-lg text-teal-600 shadow-sm hover:bg-teal-50 transition-colors">
                             <Download size={16} />
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between items-center px-1">
                      <span className="text-xs text-gray-400">4 konsep desain tersedia</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Semua</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[400px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Sofa size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Visualisasi ruangan akan muncul di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default DesainRumahView;