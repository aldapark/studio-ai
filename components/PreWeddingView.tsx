import React, { useState } from 'react';
import { 
  HeartHandshake, 
  User, 
  Info, 
  Sparkles, 
  Square, 
  RectangleVertical, 
  RectangleHorizontal, 
  Loader2, 
  Menu, 
  Download,
  ChevronDown,
  Image as ImageIcon,
  MapPin,
  Camera
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface PreWeddingViewProps {
  onMenuClick: () => void;
}

const PreWeddingView: React.FC<PreWeddingViewProps> = ({ onMenuClick }) => {
  const [manImage, setManImage] = useState<File | null>(null);
  const [womanImage, setWomanImage] = useState<File | null>(null);
  const [refImage, setRefImage] = useState<File | null>(null);
  
  const [eventType, setEventType] = useState('Prewedding');
  const [cameraSetting, setCameraSetting] = useState('Medium Shot');
  const [style, setStyle] = useState('Bohemian');
  const [location, setLocation] = useState('Pantai');
  const [watermark, setWatermark] = useState('');
  const [aspectRatio, setAspectRatio] = useState('3:4');
  
  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  const handleGenerate = () => {
    if (!manImage || !womanImage) {
      alert("Mohon unggah foto Pria dan Wanita terlebih dahulu.");
      // Simulation proceeds
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      setGeneratedImages([
        "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1621621667797-e06afc217fb0?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=500&auto=format&fit=crop&q=60"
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
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">Foto Pre+Wedding AI</h2>
          <p className="text-sm md:text-base text-gray-500">Ciptakan momen romantis abadi dengan kecerdasan buatan.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Inputs */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Info Banner */}
          <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4 flex gap-3 items-start">
             <div className="p-1.5 bg-teal-100 rounded-full text-teal-600 shrink-0 mt-0.5">
               <Info size={16} />
             </div>
             <p className="text-sm text-teal-800 leading-relaxed">
               Gabungkan foto pasangan secara otomatis ke dalam berbagai tema romantis tanpa perlu sesi pemotretan mahal.
             </p>
          </div>

          {/* Section 1: Uploads */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">1. Unggah Foto Pasangan</h3>
            <div className="flex gap-4 flex-col sm:flex-row">
              <UploadBox 
                label="Pria" 
                icon={User} 
                subText="Foto Pria" 
                selectedFile={manImage}
                onFileSelect={setManImage}
              />
              <UploadBox 
                label="Wanita" 
                icon={User} 
                subText="Foto Wanita"
                selectedFile={womanImage}
                onFileSelect={setWomanImage}
              />
            </div>
          </div>

          {/* Section 2: Dropdown Settings */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
               <h3 className="text-sm font-semibold text-gray-700 mb-3">2. Tipe Acara</h3>
               <div className="relative">
                 <select 
                   value={eventType}
                   onChange={(e) => setEventType(e.target.value)}
                   className="w-full p-3 pl-4 pr-10 rounded-xl bg-white border border-stone-200 text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-teal-100 shadow-sm cursor-pointer"
                 >
                   <option>Prewedding</option>
                   <option>Wedding</option>
                   <option>Lamaran</option>
                 </select>
                 <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={18} />
               </div>
            </div>
            <div>
               <h3 className="text-sm font-semibold text-gray-700 mb-3">3. Pengaturan Kamera</h3>
               <div className="relative">
                 <select 
                   value={cameraSetting}
                   onChange={(e) => setCameraSetting(e.target.value)}
                   className="w-full p-3 pl-4 pr-10 rounded-xl bg-white border border-stone-200 text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-teal-100 shadow-sm cursor-pointer"
                 >
                   <option>Medium Shot</option>
                   <option>Close Up</option>
                   <option>Wide Angle</option>
                   <option>Cinematic</option>
                 </select>
                 <Camera className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={18} />
               </div>
            </div>
          </div>

          {/* Section 3: Style & Location */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">4. Pilih Gaya</h3>
            <div className="grid grid-cols-2 gap-2">
               {['Klasik B&W', 'Bohemian', 'Urban', 'Fantasi'].map(s => (
                 <ToggleButton 
                   key={s} 
                   label={s} 
                   active={style === s} 
                   onClick={() => setStyle(s)}
                 />
               ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">5. Pilih Lokasi</h3>
            <div className="grid grid-cols-2 gap-2">
               {['Pantai', 'Gunung', 'Kota', 'Hutan'].map(l => (
                 <ToggleButton 
                   key={l} 
                   label={l} 
                   icon={<MapPin size={14}/>}
                   active={location === l} 
                   onClick={() => setLocation(l)}
                 />
               ))}
            </div>
          </div>

          {/* Section 4: Optional Details */}
          <div className="p-4 bg-white rounded-2xl border border-stone-100 space-y-4 shadow-sm">
              <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Gambar Referensi (Opsional)</label>
                   <div className="flex items-center gap-4">
                      <div className="flex-1">
                         <UploadBox 
                            label="" 
                            icon={ImageIcon} 
                            subText="Unggah Referensi Pose" 
                            selectedFile={refImage}
                            onFileSelect={setRefImage}
                         />
                      </div>
                      <div className="flex-1 space-y-3">
                         <div>
                            <label className="text-xs text-gray-500 block mb-1">Watermark</label>
                            <input 
                              type="text" 
                              placeholder="Nama Pasangan..."
                              value={watermark}
                              onChange={(e) => setWatermark(e.target.value)}
                              className="w-full p-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-teal-300"
                            />
                         </div>
                         <div>
                            <label className="text-xs text-gray-500 block mb-1">Rasio</label>
                            <div className="flex gap-1">
                                {['1:1', '16:9', '9:16'].map(r => (
                                    <button 
                                      key={r}
                                      onClick={() => setAspectRatio(r)}
                                      className={`flex-1 py-1.5 text-xs rounded border ${aspectRatio === r ? 'bg-teal-50 border-teal-200 text-teal-700' : 'border-gray-200 text-gray-400'}`}
                                    >
                                      {r}
                                    </button>
                                ))}
                            </div>
                         </div>
                      </div>
                   </div>
              </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <HeartHandshake className="w-6 h-6" />}
            {loading ? 'Sedang Merangkai...' : 'Buat Foto Pre+Wedding'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Foto</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-[3/4]">
                        <img src={img} alt={`Prewedding ${idx}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-end justify-end p-2 opacity-0 group-hover:opacity-100">
                           <button className="p-1.5 bg-white rounded-lg text-teal-600 shadow-sm hover:bg-teal-50 transition-colors">
                             <Download size={16} />
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between items-center px-1">
                      <span className="text-xs text-gray-400">4 variasi romantis berhasil dibuat</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Album</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[400px] lg:h-[600px]">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <HeartHandshake size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Pratinjau foto akan muncul di sini.</p>
                    </div>
                    {/* Decorative hearts */}
                    <div className="absolute top-20 left-10 text-rose-100 opacity-50"><HeartHandshake size={64} /></div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default PreWeddingView;