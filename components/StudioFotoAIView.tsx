import React, { useState } from 'react';
import { 
  Camera, 
  Info, 
  Sparkles, 
  Loader2, 
  Menu, 
  Download, 
  User,
  Sun,
  Aperture,
  Zap,
  Image as ImageIcon
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface StudioFotoAIViewProps {
  onMenuClick: () => void;
}

type Category = 'Newborn & Kids' | 'Wisuda & Graduation' | 'Profil Bisnis/LinkedIn' | 'Religi (Umrah/Haji)';
type Lighting = 'Softbox' | 'Rembrandt' | 'Butterfly' | 'Natural Window';
type Background = 'Polos/Warna' | 'Tekstur Abstrak' | 'Interior Studio' | 'Outdoor Blur';

const StudioFotoAIView: React.FC<StudioFotoAIViewProps> = ({ onMenuClick }) => {
  const [category, setCategory] = useState<Category>('Newborn & Kids');
  
  // Personal Data
  const [faceImage, setFaceImage] = useState<File | null>(null);
  const [name, setName] = useState('');
  const [textDate, setTextDate] = useState('');
  const [gender, setGender] = useState('Laki-laki');
  const [age, setAge] = useState(25);

  // Studio Settings
  const [lighting, setLighting] = useState<Lighting>('Softbox');
  const [background, setBackground] = useState<Background>('Polos/Warna');

  // Theme (Dynamic based on Category)
  const [selectedThemeProp, setSelectedThemeProp] = useState('');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  // Dynamic Theme Options
  const getThemeOptions = () => {
    switch (category) {
      case 'Newborn & Kids':
        return ['Keranjang Rotan', 'Kostum Hewan Lucu', 'Awan & Bintang', 'Bunga & Alam'];
      case 'Wisuda & Graduation':
        return ['Toga Lengkap', 'Kebaya Modern', 'Jas Formal', 'Batik Elegan'];
      case 'Profil Bisnis/LinkedIn':
        return ['Jas/Blazer Navy', 'Kemeja Putih Casual', 'Turtleneck Hitam', 'Smart Casual'];
      case 'Religi (Umrah/Haji)':
        return ['Baju Koko Putih', 'Gamis Syar\'i', 'Pakaian Ihram', 'Tema Masjid'];
      default:
        return [];
    }
  };

  const handleGenerate = () => {
    if (!faceImage) {
      alert("Mohon unggah foto wajah subjek terlebih dahulu.");
      // Simulation continues
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      // Simulation Images
      const mockImages: Record<string, string[]> = {
         'Newborn & Kids': [
            "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1510746966965-752008df2909?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1519840964073-3e76a792c82c?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1597849454596-32576d609b7c?w=500&auto=format&fit=crop&q=60"
         ],
         'Wisuda & Graduation': [
            "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1535930441037-9a61b82b537b?w=500&auto=format&fit=crop&q=60"
         ],
         'Profil Bisnis/LinkedIn': [
            "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=60"
         ],
         'Religi (Umrah/Haji)': [
            "https://images.unsplash.com/photo-1585036156171-384164a8c675?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1564121211835-e88c852648ab?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1592508636966-418088780d68?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1564769625904-54e7c39c6eb1?w=500&auto=format&fit=crop&q=60"
         ]
      };
      
      // Fallback if category doesn't match exactly
      const result = mockImages[category] || mockImages['Profil Bisnis/LinkedIn'];
      setGeneratedImages(result);
      setLoading(false);
    }, 3500);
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
            <Aperture className="text-teal-500" /> Studio Foto AI Profesional
          </h2>
          <p className="text-sm md:text-base text-gray-500">Studio fotografi virtual pribadi Anda. Hemat jutaan rupiah, hasil instan.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Category Tabs */}
          <div className="bg-stone-100 p-1.5 rounded-2xl overflow-x-auto">
            <div className="flex min-w-max sm:min-w-0 space-x-1">
            {['Newborn & Kids', 'Wisuda & Graduation', 'Profil Bisnis/LinkedIn', 'Religi (Umrah/Haji)'].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                   setCategory(cat as Category);
                   setSelectedThemeProp(''); // Reset theme on category change
                }}
                className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 whitespace-nowrap ${
                  category === cat 
                    ? 'bg-white text-teal-700 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-stone-200/50'
                }`}
              >
                {cat}
              </button>
            ))}
            </div>
          </div>

          {/* Info Banner */}
          <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4 flex gap-3 items-start">
             <div className="p-1.5 bg-teal-100 rounded-full text-teal-600 shrink-0 mt-0.5">
               <Zap size={16} />
             </div>
             <p className="text-sm text-teal-800 leading-relaxed">
               <strong>Hemat Waktu & Biaya!</strong> Pilih kategori, atur pencahayaan studio, dan biarkan AI menjadi fotografer pribadi Anda.
             </p>
          </div>

          {/* Section 1: Subjek & Data */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <User className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">1. Subjek & Personalisasi</h3>
             </div>

             <UploadBox 
                label="" 
                icon={ImageIcon} 
                subText="Unggah Foto Wajah Close-up" 
                selectedFile={faceImage}
                onFileSelect={setFaceImage}
             />

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                   <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Nama (Opsional)</label>
                   <input 
                     type="text"
                     value={name}
                     onChange={(e) => setName(e.target.value)}
                     placeholder="Cth: Dr. Alda"
                     className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100"
                   />
                </div>
                <div>
                   <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Teks/Tanggal (Opsional)</label>
                   <input 
                     type="text"
                     value={textDate}
                     onChange={(e) => setTextDate(e.target.value)}
                     placeholder="Cth: Class of 2025"
                     className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100"
                   />
                </div>
             </div>

             <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                   <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Gender</label>
                   <div className="flex gap-2 bg-stone-50 p-1 rounded-xl">
                      {['Laki-laki', 'Perempuan'].map(g => (
                         <button 
                           key={g}
                           onClick={() => setGender(g)}
                           className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${gender === g ? 'bg-white text-teal-700 shadow-sm' : 'text-gray-400'}`}
                         >
                           {g}
                         </button>
                      ))}
                   </div>
                </div>
                <div className="flex-1">
                   <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Usia: {age} Tahun</label>
                   <input 
                     type="range" 
                     min="0" 
                     max="80" 
                     value={age} 
                     onChange={(e) => setAge(Number(e.target.value))}
                     className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-teal-400 mt-2"
                   />
                </div>
             </div>
          </div>

          {/* Section 2: Pengaturan Studio */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Sun className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. Pengaturan Studio (Expert)</h3>
             </div>
             
             {/* Lighting */}
             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">Pencahayaan (Lighting)</label>
                <div className="grid grid-cols-2 gap-3">
                   {[
                     { id: 'Softbox', desc: 'Lembut & Merata' },
                     { id: 'Rembrandt', desc: 'Dramatis & Samping' },
                     { id: 'Butterfly', desc: 'Beauty & Depan' },
                     { id: 'Natural Window', desc: 'Cahaya Jendela' }
                   ].map(opt => (
                      <button
                        key={opt.id}
                        onClick={() => setLighting(opt.id as Lighting)}
                        className={`text-left p-3 rounded-xl border transition-all ${
                           lighting === opt.id
                           ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200'
                           : 'bg-white border-stone-100 hover:bg-stone-50'
                        }`}
                      >
                         <div className={`text-sm font-bold ${lighting === opt.id ? 'text-teal-800' : 'text-gray-700'}`}>{opt.id}</div>
                         <div className="text-[10px] text-gray-400">{opt.desc}</div>
                      </button>
                   ))}
                </div>
             </div>

             {/* Background */}
             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">Latar Belakang Studio</label>
                <div className="flex flex-wrap gap-2">
                   {['Polos/Warna', 'Tekstur Abstrak', 'Interior Studio', 'Outdoor Blur'].map(bg => (
                      <ToggleButton 
                        key={bg}
                        label={bg}
                        active={background === bg}
                        onClick={() => setBackground(bg as Background)}
                      />
                   ))}
                </div>
             </div>
          </div>

          {/* Section 3: Dynamic Context Aware */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Camera className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Tema & Properti ({category.split(' ')[0]})</h3>
             </div>

             <div className="grid grid-cols-2 gap-3">
                {getThemeOptions().map(theme => (
                   <button
                     key={theme}
                     onClick={() => setSelectedThemeProp(theme)}
                     className={`p-3 rounded-xl border text-center transition-all ${
                        selectedThemeProp === theme
                        ? 'bg-teal-50 border-teal-200 text-teal-700 font-bold'
                        : 'bg-white border-stone-200 text-gray-500 hover:border-teal-100'
                     }`}
                   >
                      {theme}
                   </button>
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
            {loading ? 'Sedang Membuka Studio...' : 'Buka Studio & Foto (4 Variasi)'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Cetak Foto</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-[3/4]">
                        <img src={img} alt={`Studio ${idx}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-end justify-end p-2 opacity-0 group-hover:opacity-100">
                           <button className="p-1.5 bg-white rounded-lg text-teal-600 shadow-sm hover:bg-teal-50 transition-colors">
                             <Download size={16} />
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between items-center px-1">
                      <span className="text-xs text-gray-400">4 foto studio resolusi tinggi</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Semua</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[500px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Camera size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Hasil foto studio akan muncul di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default StudioFotoAIView;