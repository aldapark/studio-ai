import React, { useState } from 'react';
import { 
  Hand, 
  Loader2, 
  Menu, 
  Download, 
  Image as ImageIcon, 
  Sparkles,
  Sun,
  Palette,
  Camera,
  MousePointer2,
  CheckCircle2
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface HandsOnStudioViewProps {
  onMenuClick: () => void;
}

type HandGender = 'Wanita Dewasa' | 'Pria Dewasa' | 'Anak/Remaja';
type StudioType = 'Studio Minimalis' | 'Lifestyle Outdoor';

const HandsOnStudioView: React.FC<HandsOnStudioViewProps> = ({ onMenuClick }) => {
  // Section 1: Product & Interaction
  const [productImage, setProductImage] = useState<File | null>(null);
  const [interaction, setInteraction] = useState('Memegang Standar (Holding)');

  // Section 2: Hand Model
  const [handGender, setHandGender] = useState<HandGender>('Wanita Dewasa');
  const [skinTone, setSkinTone] = useState('Kuning Langsat/MediumLight');
  const [nailStyle, setNailStyle] = useState('Natural Rapi');

  // Section 3: Environment
  const [setting, setSetting] = useState<StudioType>('Studio Minimalis');
  
  // Sub-settings for Studio
  const [studioBg, setStudioBg] = useState('Putih Bersih');
  const [studioProp, setStudioProp] = useState('Polos Tanpa Properti');
  
  // Sub-settings for Outdoor
  const [outdoorLoc, setOutdoorLoc] = useState('Cafe Aesthetic');

  // Lighting
  const [lighting, setLighting] = useState('Soft Daylight (Natural)');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  // Data
  const skinTones = [
    { id: 'Putih/Fair', color: '#FFE0BD' },
    { id: 'Kuning Langsat/MediumLight', color: '#F3E5AB' },
    { id: 'Sawo Matang/Medium', color: '#D2B48C' },
    { id: 'Gelap/Dark', color: '#8D5524' }
  ];

  const interactions = [
    'Memegang Standar (Holding)',
    'Menunjuk Fitur (Pointing)',
    'Menggunakan/Memakai (Using/Wearing)',
    'Membuka Kemasan (Unboxing gesture)',
    'Pinch/Zoom Gesture'
  ];

  const nailStyles = [
    'Natural Rapi',
    'Manicure Nude/Polos',
    'Manicure Merah/Bold',
    'Pendek & Bersih (Pria)'
  ];

  const handleGenerate = () => {
    if (!productImage) {
      alert("Mohon unggah foto produk terlebih dahulu.");
      return;
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      // Mock images focusing on hands/products
      setGeneratedImages([
        "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1556228552-6c330c96a5b5?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1598951671973-b60174324e0e?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1616617701257-c7be8cd60c39?w=500&auto=format&fit=crop&q=60"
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
            <Hand className="text-teal-500" /> AI Hands-On Studio
          </h2>
          <p className="text-sm md:text-base text-gray-500">Hasilkan foto produk realistis yang sedang dipegang oleh model tangan. Kustomisasi detail tangan dan lingkungan secara lengkap.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Section 1: Produk & Interaksi */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <ImageIcon className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">1. Produk & Interaksi</h3>
             </div>

             <UploadBox 
                label="" 
                icon={ImageIcon} 
                subText="Unggah Foto Produk (Tanpa Tangan)" 
                selectedFile={productImage}
                onFileSelect={setProductImage}
             />

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Tipe Interaksi (Gesture)</label>
                <div className="relative">
                   <select 
                     value={interaction}
                     onChange={(e) => setInteraction(e.target.value)}
                     className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 cursor-pointer"
                   >
                     {interactions.map(i => <option key={i} value={i}>{i}</option>)}
                   </select>
                   <MousePointer2 className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
                </div>
             </div>
          </div>

          {/* Section 2: Kustomisasi Tangan */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Hand className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. Detail Tangan Model</h3>
             </div>

             {/* Gender */}
             <div>
               <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Gender & Usia</label>
               <div className="flex bg-stone-100 p-1 rounded-xl">
                 {['Wanita Dewasa', 'Pria Dewasa', 'Anak/Remaja'].map((g) => (
                    <button
                      key={g}
                      onClick={() => setHandGender(g as HandGender)}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                         handGender === g
                         ? 'bg-white text-teal-700 shadow-sm'
                         : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {g}
                    </button>
                 ))}
               </div>
             </div>

             {/* Skin Tone */}
             <div>
               <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">Warna Kulit</label>
               <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {skinTones.map((tone) => (
                    <button
                      key={tone.id}
                      onClick={() => setSkinTone(tone.id)}
                      className={`flex flex-col items-center gap-2 p-2 rounded-xl border transition-all ${
                        skinTone === tone.id 
                        ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200' 
                        : 'bg-white border-stone-100 hover:bg-stone-50'
                      }`}
                    >
                       <div 
                         className="w-8 h-8 rounded-full shadow-sm border border-black/5" 
                         style={{ backgroundColor: tone.color }}
                       />
                       <span className={`text-[10px] font-semibold text-center ${skinTone === tone.id ? 'text-teal-700' : 'text-gray-500'}`}>
                         {tone.id.split('/')[0]}
                       </span>
                    </button>
                  ))}
               </div>
             </div>

             {/* Nails */}
             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Gaya Kuku</label>
                <div className="grid grid-cols-2 gap-2">
                   {nailStyles.map(n => (
                      <ToggleButton 
                        key={n}
                        label={n}
                        active={nailStyle === n}
                        onClick={() => setNailStyle(n)}
                      />
                   ))}
                </div>
             </div>
          </div>

          {/* Section 3: Environment */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Camera className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Lingkungan & Pencahayaan</h3>
             </div>

             {/* Studio Switch */}
             <div className="bg-stone-100 p-1 rounded-xl flex mb-2">
                {['Studio Minimalis', 'Lifestyle Outdoor'].map((s) => (
                   <button
                     key={s}
                     onClick={() => setSetting(s as StudioType)}
                     className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                        setting === s
                        ? 'bg-white text-teal-700 shadow-sm'
                        : 'text-gray-500 hover:text-gray-700'
                     }`}
                   >
                     {s}
                   </button>
                ))}
             </div>

             {/* Conditional Options */}
             <div className="p-4 bg-stone-50 rounded-xl border border-stone-100 animate-in fade-in duration-300">
                {setting === 'Studio Minimalis' ? (
                  <div className="space-y-4">
                     <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                           <Palette size={12} /> Background Studio
                        </label>
                        <div className="flex gap-2 overflow-x-auto pb-2">
                           {['Putih Bersih', 'Pastel Pink', 'Pastel Blue', 'Beige', 'Hitam Elegan'].map(bg => (
                              <button
                                key={bg}
                                onClick={() => setStudioBg(bg)}
                                className={`px-3 py-1.5 rounded-lg text-xs border transition-all whitespace-nowrap ${
                                   studioBg === bg
                                   ? 'bg-teal-100 border-teal-200 text-teal-800 font-bold'
                                   : 'bg-white border-gray-200 text-gray-600'
                                }`}
                              >
                                {bg}
                              </button>
                           ))}
                        </div>
                     </div>
                     <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Properti Tambahan</label>
                        <div className="grid grid-cols-2 gap-2">
                           {['Polos Tanpa Properti', 'dengan Tanaman Hias', 'dengan Kain Sutra', 'di atas Meja Kayu'].map(prop => (
                              <ToggleButton 
                                key={prop}
                                label={prop}
                                active={studioProp === prop}
                                onClick={() => setStudioProp(prop)}
                              />
                           ))}
                        </div>
                     </div>
                  </div>
                ) : (
                  <div>
                     <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                        <Sun size={12} /> Lokasi Outdoor
                     </label>
                     <select 
                        value={outdoorLoc}
                        onChange={(e) => setOutdoorLoc(e.target.value)}
                        className="w-full p-3 rounded-xl bg-white border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100"
                     >
                        <option>Cafe Aesthetic</option>
                        <option>Taman/Alam</option>
                        <option>Urban Street</option>
                        <option>Pantai</option>
                        <option>Dalam Mobil Mewah</option>
                     </select>
                  </div>
                )}
             </div>

             {/* Lighting Grid */}
             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Mood Pencahayaan</label>
                <div className="grid grid-cols-2 gap-2">
                   {[
                     { label: 'Soft Daylight', sub: 'Natural' },
                     { label: 'Golden Hour', sub: 'Hangat' },
                     { label: 'Studio Bright', sub: 'Komersial' },
                     { label: 'Moody', sub: 'Dramatis' }
                   ].map(l => (
                      <button
                        key={l.label}
                        onClick={() => setLighting(l.label)}
                        className={`p-2 rounded-xl border text-left transition-all ${
                           lighting.includes(l.label)
                           ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200'
                           : 'bg-white border-stone-100 hover:bg-stone-50'
                        }`}
                      >
                         <div className={`text-xs font-bold ${lighting.includes(l.label) ? 'text-teal-800' : 'text-gray-700'}`}>{l.label}</div>
                         <div className="text-[10px] text-gray-400">{l.sub}</div>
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
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Hand className="w-6 h-6" />}
            {loading ? 'Sedang Mengatur Pose...' : 'Generate 4 Foto Hands-On'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Foto Hands-On</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-square border border-stone-100">
                        <img src={img} alt={`Hands On ${idx}`} className="w-full h-full object-cover" />
                        
                        {/* Check Badge */}
                        <div className="absolute top-2 right-2 text-teal-500 bg-white rounded-full shadow-sm p-0.5">
                           <CheckCircle2 size={14} />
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
                      <span className="text-xs text-gray-400">4 variasi pose tangan selesai</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Paket</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[500px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Hand size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Hasil foto tangan memegang produk akan muncul di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default HandsOnStudioView;