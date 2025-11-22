import React, { useState } from 'react';
import { 
  User, 
  Sparkles, 
  Loader2, 
  Menu, 
  Download,
  Palette,
  ChevronDown,
  Smile,
  MapPin,
  Layout,
  SlidersHorizontal
} from 'lucide-react';
import ToggleButton from './ToggleButton';

interface FotoModelViewProps {
  onMenuClick: () => void;
}

const FotoModelView: React.FC<FotoModelViewProps> = ({ onMenuClick }) => {
  // Tabs
  const [activeMode, setActiveMode] = useState<'Buat Model Baru' | 'Ubah Pose'>('Buat Model Baru');

  // Section 1: Karakteristik
  const [gender, setGender] = useState('Wanita');
  const [ethnicity, setEthnicity] = useState('Indonesia/Melayu');
  const [ageGroup, setAgeGroup] = useState('Dewasa Muda (25-35)');

  // Section 2: Penampilan
  const [skinTone, setSkinTone] = useState('Kuning Langsat');
  const [hairStyle, setHairStyle] = useState('Hijab Modern');
  const [outfit, setOutfit] = useState('Casual');

  // Section 3: Prompt & Setting
  const [prompt, setPrompt] = useState('');
  const [background, setBackground] = useState('Studio Polos');
  const [aspectRatio, setAspectRatio] = useState('9:16');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  // Data Options
  const ethnicities = ['Asia Timur', 'Indonesia/Melayu', 'Eropa', 'Timur Tengah', 'Afrika', 'Latin'];
  const ageGroups = ['Remaja (18-24)', 'Dewasa Muda (25-35)', 'Dewasa (36-50)', 'Lansia'];
  
  const skinTones = [
    { name: 'Putih', color: '#FFF0F5' }, // Pale pinkish white
    { name: 'Kuning Langsat', color: '#F3E5AB' }, // Vanilla/cream
    { name: 'Sawo Matang', color: '#D2B48C' }, // Tan
    { name: 'Gelap', color: '#8B4513' } // Brown
  ];

  const hairOptions = ['Lurus Panjang', 'Gelombang', 'Pendek/Pixie', 'Hijab Modern', 'Hijab Syar\'i', 'Afro'];
  const outfitOptions = ['Casual', 'Office Wear', 'Gamis/Muslimah', 'Sporty', 'Evening Gown', 'Streetwear'];
  const bgOptions = ['Studio Polos', 'Cafe', 'Kantor', 'Outdoor/Taman', 'Mewah'];

  const handleGenerate = () => {
    setLoading(true);
    setGeneratedImages([]);

    // Simulate API call
    setTimeout(() => {
      setGeneratedImages([
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=500&auto=format&fit=crop&q=60"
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
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">Foto Model AI</h2>
          <p className="text-sm md:text-base text-gray-500">Buat model virtual ultra-realistis sesuai kebutuhan brand Anda.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Top Tabs */}
          <div className="bg-stone-200/50 p-1 rounded-2xl flex">
            {['Buat Model Baru', 'Ubah Pose'].map((mode) => (
              <button
                key={mode}
                onClick={() => setActiveMode(mode as any)}
                className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 ${
                  activeMode === mode 
                    ? 'bg-white text-teal-700 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Info Banner */}
          <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4 flex gap-3 items-start">
             <div className="p-1.5 bg-teal-100 rounded-full text-teal-600 shrink-0 mt-0.5">
               <Sparkles size={16} />
             </div>
             <p className="text-sm text-teal-800 leading-relaxed">
               Jelaskan model yang Anda inginkan secara mendetail, atau gunakan filter di bawah untuk menyusun spesifikasi visual secara presisi.
             </p>
          </div>

          {/* Section 1: Karakteristik Fisik */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <User className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">1. Karakteristik Fisik</h3>
             </div>

             {/* Gender */}
             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Gender</label>
                <div className="flex gap-2">
                  {['Wanita', 'Pria'].map(g => (
                    <ToggleButton key={g} label={g} active={gender === g} onClick={() => setGender(g)} fullWidth />
                  ))}
                </div>
             </div>

             {/* Etnis */}
             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Etnis / Ras</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                   {ethnicities.map(e => (
                      <ToggleButton key={e} label={e} active={ethnicity === e} onClick={() => setEthnicity(e)} />
                   ))}
                </div>
             </div>

             {/* Usia */}
             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Kelompok Usia</label>
                <div className="grid grid-cols-2 gap-2">
                  {ageGroups.map(a => (
                    <ToggleButton key={a} label={a} active={ageGroup === a} onClick={() => setAgeGroup(a)} />
                  ))}
                </div>
             </div>
          </div>

          {/* Section 2: Penampilan & Gaya */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Palette className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. Penampilan & Gaya</h3>
             </div>

             {/* Warna Kulit */}
             <div>
               <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">Warna Kulit</label>
               <div className="flex gap-4 items-center">
                  {skinTones.map((tone) => (
                    <button
                      key={tone.name}
                      onClick={() => setSkinTone(tone.name)}
                      className={`
                        relative w-10 h-10 rounded-full shadow-sm transition-all duration-200
                        ${skinTone === tone.name ? 'ring-2 ring-teal-400 scale-110' : 'ring-1 ring-stone-200 hover:scale-105'}
                      `}
                      style={{ backgroundColor: tone.color }}
                      title={tone.name}
                    >
                      {skinTone === tone.name && (
                        <span className="absolute inset-0 flex items-center justify-center text-teal-600 drop-shadow-md">
                           <Sparkles size={14} strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  ))}
                  <span className="text-sm text-gray-600 font-medium ml-2">{skinTone}</span>
               </div>
             </div>

             {/* Style Dropdowns */}
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Gaya Rambut / Hijab</label>
                  <div className="relative">
                    <select 
                      value={hairStyle}
                      onChange={(e) => setHairStyle(e.target.value)}
                      className="w-full p-3 pl-4 pr-10 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-teal-100 shadow-sm cursor-pointer"
                    >
                      {hairOptions.map(h => <option key={h}>{h}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={18} />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Outfit / Pakaian</label>
                  <div className="relative">
                    <select 
                      value={outfit}
                      onChange={(e) => setOutfit(e.target.value)}
                      className="w-full p-3 pl-4 pr-10 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-teal-100 shadow-sm cursor-pointer"
                    >
                      {outfitOptions.map(o => <option key={o}>{o}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={18} />
                  </div>
                </div>
             </div>
          </div>

          {/* Section 3: Prompt & Settings */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <SlidersHorizontal className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Setting & Detail</h3>
             </div>

             {/* Description */}
             <div>
               <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                 <Smile size={14} /> Deskripsi Detail
               </label>
               <textarea
                 className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 resize-none h-24"
                 placeholder="Jelaskan detail tambahan seperti ekspresi wajah (senyum, serius), aksesori (kacamata, anting), atau mood foto..."
                 value={prompt}
                 onChange={(e) => setPrompt(e.target.value)}
               />
             </div>

             {/* Background & Ratio */}
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
               <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                    <MapPin size={14} /> Latar Belakang
                  </label>
                  <div className="flex flex-wrap gap-2">
                     {bgOptions.map(bg => (
                        <button
                          key={bg}
                          onClick={() => setBackground(bg)}
                          className={`text-xs py-2 px-3 rounded-lg border transition-all ${
                             background === bg 
                             ? 'bg-teal-50 border-teal-200 text-teal-700 font-bold' 
                             : 'bg-white border-stone-200 text-gray-500 hover:bg-stone-50'
                          }`}
                        >
                          {bg}
                        </button>
                     ))}
                  </div>
               </div>
               <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                    <Layout size={14} /> Rasio
                  </label>
                  <div className="flex gap-2">
                     {['1:1', '9:16', '16:9'].map(r => (
                       <button 
                         key={r}
                         onClick={() => setAspectRatio(r)}
                         className={`flex-1 py-2 text-xs font-bold rounded-lg border ${aspectRatio === r ? 'bg-teal-50 border-teal-200 text-teal-700' : 'bg-white border-stone-200 text-gray-400'}`}
                       >
                         {r}
                       </button>
                     ))}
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
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
            {loading ? 'Sedang Membuat Model...' : 'Buat 4 Foto Model'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Model</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-[9/16]">
                        <img src={img} alt={`Model ${idx}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-end justify-end p-2 opacity-0 group-hover:opacity-100">
                           <button className="p-1.5 bg-white rounded-lg text-teal-600 shadow-sm hover:bg-teal-50 transition-colors">
                             <Download size={16} />
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between items-center px-1">
                      <span className="text-xs text-gray-400">4 model berhasil dibuat</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Semua</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[500px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <User size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Model virtual Anda akan tampil di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default FotoModelView;