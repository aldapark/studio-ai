import React, { useState } from 'react';
import { 
  Gem, 
  User, 
  Info, 
  Sparkles, 
  Loader2, 
  Menu, 
  Download,
  ChevronDown,
  Camera,
  Heart,
  MapPin,
  Sun,
  Clock,
  Users,
  Smile
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface WeddingDreamViewProps {
  onMenuClick: () => void;
}

type WeddingMoment = 'Pre-Wedding' | 'Resepsi / Wedding Day' | 'Lamaran / Engagement';
type WardrobeCategory = 'Internasional' | 'Tradisional' | 'Casual' | 'Muslim';

const WeddingDreamView: React.FC<WeddingDreamViewProps> = ({ onMenuClick }) => {
  const [activeTab, setActiveTab] = useState<WeddingMoment>('Pre-Wedding');

  // Section 1: Couple
  const [manImage, setManImage] = useState<File | null>(null);
  const [womanImage, setWomanImage] = useState<File | null>(null);
  const [coupleName, setCoupleName] = useState('');

  // Section 2: Wardrobe
  const [wardrobeCat, setWardrobeCat] = useState<WardrobeCategory>('Internasional');
  const [wardrobeDetail, setWardrobeDetail] = useState('');

  // Section 3: Pose
  const [poseStyle, setPoseStyle] = useState('Romantic / Intimate');
  const [cameraAngle, setCameraAngle] = useState('Full Body');

  // Section 4: Location
  const [location, setLocation] = useState('Destinasi Alam (Pantai/Gunung)');
  const [timeSetting, setTimeSetting] = useState('Golden Hour (Sunset)');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  // Dynamic Options
  const wardrobeOptions: Record<WardrobeCategory, string[]> = {
    'Internasional': ['White Gown', 'Pastel Dress', 'Black Tuxedo', 'Beige Suit'],
    'Tradisional': ['Adat Jawa', 'Adat Sunda', 'Adat Bali', 'Adat Padang/Minang'],
    'Casual': ['White Shirt & Jeans', 'Vintage Style', 'Summer Vibe', 'Winter Coat'],
    'Muslim': ['Gaun Hijab Modern', 'Kebaya Hijab', 'White Gamis']
  };

  const poseOptions = [
    { id: 'Formal / Portrait', icon: <Users size={16}/>, desc: 'Menghadap Kamera' },
    { id: 'Candid / Laughing', icon: <Smile size={16}/>, desc: 'Tertawa Natural' },
    { id: 'Romantic / Intimate', icon: <Heart size={16}/>, desc: 'Saling Tatap' },
    { id: 'Cinematic / Back', icon: <Camera size={16}/>, desc: 'Membelakangi' },
  ];

  const handleGenerate = () => {
    if (!manImage || !womanImage) {
      alert("Mohon unggah foto kedua calon mempelai.");
      return;
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      setGeneratedImages([
        "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1511285560982-1356c11d4606?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1522673607200-1645062cd495?w=500&auto=format&fit=crop&q=60"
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
            <Gem className="text-teal-500 fill-teal-100" /> Wedding Dream AI
          </h2>
          <p className="text-sm md:text-base text-gray-500">Visualisasikan pernikahan impian Anda. Coba ratusan busana dan lokasi tanpa bepergian.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Top Tabs */}
          <div className="bg-stone-200/50 p-1 rounded-2xl flex overflow-x-auto">
            {['Pre-Wedding', 'Resepsi / Wedding Day', 'Lamaran / Engagement'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as WeddingMoment)}
                className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 whitespace-nowrap px-4 ${
                  activeTab === tab 
                    ? 'bg-white text-teal-700 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Section 1: Pasangan */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Heart className="w-5 h-5 text-rose-400 fill-rose-100" />
                <h3 className="text-base font-bold text-gray-800">1. Identitas Pasangan</h3>
             </div>

             <div className="flex gap-4 flex-col sm:flex-row">
               <UploadBox 
                 label="Calon Pria" 
                 icon={User} 
                 subText="Foto Wajah" 
                 selectedFile={manImage}
                 onFileSelect={setManImage}
               />
               <UploadBox 
                 label="Calon Wanita" 
                 icon={User} 
                 subText="Foto Wajah" 
                 selectedFile={womanImage}
                 onFileSelect={setWomanImage}
               />
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Nama Pasangan (Untuk Properti/Watermark)</label>
                <input 
                   type="text"
                   value={coupleName}
                   onChange={(e) => setCoupleName(e.target.value)}
                   placeholder="Contoh: Romeo & Juliet"
                   className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 font-medium"
                />
             </div>
          </div>

          {/* Section 2: Wardrobe */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Gem className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. Wardrobe Studio</h3>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Kategori Busana</label>
                <div className="relative">
                  <select 
                    value={wardrobeCat}
                    onChange={(e) => {
                        setWardrobeCat(e.target.value as WardrobeCategory);
                        setWardrobeDetail(''); // Reset detail when cat changes
                    }}
                    className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 cursor-pointer"
                  >
                    {Object.keys(wardrobeOptions).map(k => <option key={k} value={k}>{k}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={18} />
                </div>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Detail & Gaya Busana</label>
                <div className="flex flex-wrap gap-2">
                   {wardrobeOptions[wardrobeCat].map(detail => (
                      <button
                        key={detail}
                        onClick={() => setWardrobeDetail(detail)}
                        className={`px-3 py-2 rounded-lg text-xs font-bold transition-all border ${
                           wardrobeDetail === detail
                           ? 'bg-teal-50 border-teal-200 text-teal-700'
                           : 'bg-white border-stone-200 text-gray-500 hover:bg-stone-50'
                        }`}
                      >
                        {detail}
                      </button>
                   ))}
                </div>
             </div>
          </div>

          {/* Section 3: Pose & Directing */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Camera className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Pose & Directing</h3>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Gaya Pose</label>
                <div className="grid grid-cols-2 gap-3">
                   {poseOptions.map(pose => (
                      <button
                        key={pose.id}
                        onClick={() => setPoseStyle(pose.id)}
                        className={`p-3 rounded-xl border text-left transition-all flex items-center gap-3 ${
                           poseStyle === pose.id
                           ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200'
                           : 'bg-stone-50 border-stone-100 hover:bg-white'
                        }`}
                      >
                         <div className={`p-2 rounded-full ${poseStyle === pose.id ? 'bg-teal-100 text-teal-600' : 'bg-white text-gray-400'}`}>
                            {pose.icon}
                         </div>
                         <div>
                            <div className={`text-xs font-bold ${poseStyle === pose.id ? 'text-teal-800' : 'text-gray-700'}`}>{pose.id.split(' / ')[0]}</div>
                            <div className="text-[10px] text-gray-400">{pose.desc}</div>
                         </div>
                      </button>
                   ))}
                </div>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Angle Kamera</label>
                <div className="flex gap-2">
                   {['Close Up', 'Full Body', 'Drone Shot'].map(angle => (
                      <ToggleButton 
                        key={angle}
                        label={angle}
                        active={cameraAngle === angle}
                        onClick={() => setCameraAngle(angle)}
                      />
                   ))}
                </div>
             </div>
          </div>

          {/* Section 4: Location */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <MapPin className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">4. Lokasi & Atmosfer</h3>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Tema Lokasi</label>
                <select 
                   value={location}
                   onChange={(e) => setLocation(e.target.value)}
                   className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 cursor-pointer"
                >
                   <option>Destinasi Alam (Pantai/Gunung)</option>
                   <option>Landmark Kota / Eropa</option>
                   <option>Studio Floral / Dekorasi Bunga</option>
                   <option>Masjid / Tempat Ibadah</option>
                   <option>Hutan Pinus / Rustic</option>
                </select>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                   <Clock size={14} /> Waktu & Pencahayaan
                </label>
                <div className="flex gap-2 bg-stone-100 p-1 rounded-xl">
                   {['Golden Hour (Sunset)', 'Siang Cerah', 'Malam (Lampu)'].map(t => (
                      <button
                        key={t}
                        onClick={() => setTimeSetting(t)}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                           timeSetting === t
                           ? 'bg-white text-teal-700 shadow-sm'
                           : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        {t.split(' (')[0]}
                      </button>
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
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
            {loading ? 'Sedang Merangkai...' : 'Wujudkan Wedding Dream (4 Variasi)'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Wedding Preview</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-[3/4] border border-stone-100">
                        <img src={img} alt={`Wedding ${idx}`} className="w-full h-full object-cover" />
                        
                        {/* Couple Name Badge */}
                        {coupleName && (
                          <div className="absolute bottom-2 left-0 right-0 flex justify-center">
                            <div className="bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-white/50">
                               <span className="text-[10px] font-serif text-gray-800 italic">
                                 {coupleName}
                               </span>
                            </div>
                          </div>
                        )}

                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-end justify-end p-2 opacity-0 group-hover:opacity-100">
                           <button className="p-1.5 bg-white rounded-lg text-teal-600 shadow-sm hover:bg-teal-50 transition-colors">
                             <Download size={16} />
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between items-center px-1">
                      <span className="text-xs text-gray-400">4 foto wedding impian selesai</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Album</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[500px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Gem size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Visualisasi pernikahan Anda akan muncul di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default WeddingDreamView;