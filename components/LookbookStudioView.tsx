import React, { useState } from 'react';
import { 
  Shirt, 
  Loader2, 
  Menu, 
  Download, 
  Image as ImageIcon, 
  User,
  Sparkles,
  MapPin,
  Wand2,
  Footprints,
  Scissors,
  Camera,
  Smile,
  Eye,
  Palette,
  ChevronDown
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface LookbookStudioViewProps {
  onMenuClick: () => void;
}

type Category = 'Atasan (Top/Shirt)' | 'Bawahan (Pants/Skirt)' | 'Terusan (Dress/Jumpsuit)' | 'Luaran (Jacket/Coat)';
type BodyType = 'Slim/Petite' | 'Athletic/Standar' | 'Curvy/Plus Size';
type Pose = 'Standing Casual' | 'Walking Pose' | 'Sitting Pose' | 'Detail Shot';

const LookbookStudioView: React.FC<LookbookStudioViewProps> = ({ onMenuClick }) => {
  // Section 1: Garment
  const [garmentImage, setGarmentImage] = useState<File | null>(null);
  const [category, setCategory] = useState<Category>('Atasan (Top/Shirt)');

  // Section 2: Model
  const [gender, setGender] = useState('Wanita');
  const [age, setAge] = useState(24);
  const [ethnicity, setEthnicity] = useState('Asia Timur (Light)');
  const [bodyType, setBodyType] = useState<BodyType>('Athletic/Standar');
  
  // Section 2b: Detailed Appearance
  const [hairColor, setHairColor] = useState('Dark Brown');
  const [eyeColor, setEyeColor] = useState('Brown');
  const [expression, setExpression] = useState('Neutral');

  // Section 3: Pose & Styling
  const [pose, setPose] = useState<Pose>('Standing Casual');
  const [fit, setFit] = useState('Regular Fit');

  // Section 4: Location
  const [location, setLocation] = useState('Studio Cyclorama (Polos Bersih)');

  // Section 5: Custom
  const [instructions, setInstructions] = useState('');

  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  // Data
  const ethnicities = [
    { id: 'Asia Timur (Light)', color: '#FFE0BD' },
    { id: 'Asia Tenggara (Medium)', color: '#F3E5AB' },
    { id: 'Kaukasia (Fair)', color: '#FFE4C4' },
    { id: 'Latin/Timur Tengah (Olive)', color: '#D2B48C' },
    { id: 'Afrika (Dark)', color: '#8D5524' }
  ];

  const poses = [
    { id: 'Standing Casual', icon: <User size={16} />, desc: 'Berdiri santai' },
    { id: 'Walking Pose', icon: <Footprints size={16} />, desc: 'Dinamis' },
    { id: 'Sitting Pose', icon: <Smile size={16} />, desc: 'Duduk' },
    { id: 'Detail Shot', icon: <Camera size={16} />, desc: 'Close-up' },
  ];

  const locations = [
    'Studio Cyclorama (Polos Bersih)',
    'Luxury Boutique Interior',
    'Urban Street / Kota',
    'Resort / Pantai Mewah',
    'Apartemen Minimalis'
  ];

  const handleGenerate = () => {
    if (!garmentImage) {
      alert("Mohon unggah foto pakaian terlebih dahulu.");
      return;
    }

    setLoading(true);
    setGeneratedImages([]);

    setTimeout(() => {
      // Mock fashion images
      setGeneratedImages([
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&auto=format&fit=crop&q=60"
      ]);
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
            <Shirt className="text-teal-500" /> AI Lookbook Studio
          </h2>
          <p className="text-sm md:text-base text-gray-500">Buat katalog fashion profesional tanpa model fisik. Cukup unggah pakaian Anda.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-6 order-2 lg:order-1">
          
          {/* Info Banner */}
          <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4 flex gap-3 items-start">
             <div className="p-1.5 bg-teal-100 rounded-full text-teal-600 shrink-0 mt-0.5">
               <Sparkles size={16} />
             </div>
             <p className="text-sm text-teal-800 leading-relaxed">
               Hemat biaya photoshoot model. AI akan secara realistis "memakaikan" produk Anda ke model virtual pilihan.
             </p>
          </div>

          {/* Section 1: Input Produk */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Shirt className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">1. Input Produk Garmen</h3>
             </div>

             <UploadBox 
                label="" 
                icon={ImageIcon} 
                subText="Unggah Foto Pakaian (Flatlay/Gantung)" 
                selectedFile={garmentImage}
                onFileSelect={setGarmentImage}
             />

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Kategori Pakaian</label>
                <div className="relative">
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 cursor-pointer appearance-none"
                  >
                    <option>Atasan (Top/Shirt)</option>
                    <option>Bawahan (Pants/Skirt)</option>
                    <option>Terusan (Dress/Jumpsuit)</option>
                    <option>Luaran (Jacket/Coat)</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={18} />
                </div>
             </div>
          </div>

          {/* Section 2: Model Selection */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-5">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <User className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">2. Seleksi Model Virtual</h3>
             </div>

             <div className="flex gap-4 flex-col sm:flex-row">
                <div className="flex-1">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Gender</label>
                    <div className="flex bg-stone-100 p-1 rounded-xl">
                      {['Wanita', 'Pria'].map(g => (
                         <button
                           key={g}
                           onClick={() => setGender(g)}
                           className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                              gender === g 
                              ? 'bg-white text-teal-700 shadow-sm' 
                              : 'text-gray-500 hover:text-gray-700'
                           }`}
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
                      min="18" 
                      max="60" 
                      value={age} 
                      onChange={(e) => setAge(Number(e.target.value))}
                      className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-teal-400 mt-2"
                    />
                </div>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">Etnis & Warna Kulit</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                   {ethnicities.map(eth => (
                      <button
                        key={eth.id}
                        onClick={() => setEthnicity(eth.id)}
                        className={`flex items-center gap-2 p-2 rounded-xl border transition-all text-left ${
                           ethnicity === eth.id
                           ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200'
                           : 'bg-white border-stone-100 hover:bg-stone-50'
                        }`}
                      >
                         <div className="w-6 h-6 rounded-full border border-stone-200 shrink-0" style={{ backgroundColor: eth.color }} />
                         <span className={`text-[10px] font-bold leading-tight ${ethnicity === eth.id ? 'text-teal-800' : 'text-gray-600'}`}>
                            {eth.id.split(' (')[0]}
                         </span>
                      </button>
                   ))}
                </div>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Tipe Tubuh</label>
                <div className="flex flex-wrap gap-2">
                   {['Slim/Petite', 'Athletic/Standar', 'Curvy/Plus Size'].map(bt => (
                      <ToggleButton 
                        key={bt}
                        label={bt}
                        active={bodyType === bt}
                        onClick={() => setBodyType(bt as BodyType)}
                      />
                   ))}
                </div>
             </div>

             {/* Detailed Appearance: Hair, Eyes, Expression */}
             <div className="border-t border-stone-100 pt-4 mt-2 space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                       <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                         <Palette size={14} /> Warna Rambut
                       </label>
                       <div className="relative">
                         <select
                           value={hairColor}
                           onChange={(e) => setHairColor(e.target.value)}
                           className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 cursor-pointer appearance-none"
                         >
                           {['Black', 'Dark Brown', 'Light Brown', 'Blonde', 'Red/Ginger', 'Grey/Silver', 'White', 'Pastel Pink', 'Blue Dyed'].map(c => <option key={c} value={c}>{c}</option>)}
                         </select>
                         <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
                       </div>
                    </div>
                    <div>
                       <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                         <Eye size={14} /> Warna Mata
                       </label>
                       <div className="relative">
                         <select
                           value={eyeColor}
                           onChange={(e) => setEyeColor(e.target.value)}
                           className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 cursor-pointer appearance-none"
                         >
                           {['Brown', 'Blue', 'Green', 'Hazel', 'Grey', 'Amber'].map(c => <option key={c} value={c}>{c}</option>)}
                         </select>
                         <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
                       </div>
                    </div>
                </div>

                <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                      <Smile size={14} /> Ekspresi Wajah
                    </label>
                    <div className="flex flex-wrap gap-2">
                       {['Neutral', 'Smiling', 'Laughing', 'Serious/Fierce', 'Seductive', 'Surprised'].map(exp => (
                          <ToggleButton 
                            key={exp}
                            label={exp}
                            active={expression === exp}
                            onClick={() => setExpression(exp)}
                          />
                       ))}
                    </div>
                </div>
             </div>
          </div>

          {/* Section 3: Pose & Styling */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Camera className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">3. Pose & Styling</h3>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Pilihan Pose</label>
                <div className="grid grid-cols-2 gap-3">
                   {poses.map(p => (
                      <button
                        key={p.id}
                        onClick={() => setPose(p.id as Pose)}
                        className={`p-3 rounded-xl border text-left transition-all flex items-center gap-3 ${
                           pose === p.id
                           ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200'
                           : 'bg-stone-50 border-stone-100 hover:bg-white'
                        }`}
                      >
                         <div className={`p-2 rounded-full ${pose === p.id ? 'bg-teal-100 text-teal-600' : 'bg-white text-gray-400'}`}>
                            {p.icon}
                         </div>
                         <div>
                            <div className={`text-xs font-bold ${pose === p.id ? 'text-teal-800' : 'text-gray-700'}`}>{p.id}</div>
                            <div className="text-[10px] text-gray-400">{p.desc}</div>
                         </div>
                      </button>
                   ))}
                </div>
             </div>

             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Styling Fit</label>
                <div className="flex gap-2">
                   {['Regular Fit', 'Oversized/Loose', 'Tucked In'].map(f => (
                      <ToggleButton 
                        key={f}
                        label={f}
                        active={fit === f}
                        onClick={() => setFit(f)}
                        icon={<Scissors size={14} />}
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
                <div className="relative">
                  <select 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 cursor-pointer appearance-none"
                  >
                    {locations.map(loc => <option key={loc}>{loc}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
                </div>
             </div>
          </div>

          {/* Section 5: Custom Instruction */}
          <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm space-y-4">
             <div className="flex items-center gap-2 mb-1 border-b border-stone-50 pb-3">
                <Wand2 className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-gray-800">5. Instruksi Kustom (Opsional)</h3>
             </div>
             
             <div className="relative">
               <textarea
                  className="w-full p-4 pr-10 rounded-xl border border-stone-200 bg-stone-50 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 resize-none h-24"
                  placeholder="Contoh: Model rambut diikat, tambahkan tas tangan kulit cokelat, suasana golden hour, fokus pada tekstur rajut..."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                />
                <Wand2 className="absolute top-4 right-4 w-4 h-4 text-teal-400" />
             </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-lg shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Shirt className="w-6 h-6" />}
            {loading ? 'Sedang Fitting Virtual...' : 'Generate Lookbook (4 Variasi)'}
          </button>

        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full order-1 lg:order-2">
            <div className="sticky top-10 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">Hasil Lookbook</h3>
              
              {generatedImages.length > 0 ? (
                <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-xl shadow-stone-100 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    {generatedImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-[3/4] border border-stone-100">
                        <img src={img} alt={`Lookbook ${idx}`} className="w-full h-full object-cover" />
                        
                        {/* Info Badge */}
                        <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md">
                           <span className="text-[10px] font-bold text-white">
                             {category.split(' ')[0]}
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
                      <span className="text-xs text-gray-400">4 foto model virtual selesai</span>
                      <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg">Unduh Semua</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden min-h-[500px] lg:h-full">
                    <div className="text-center p-8 relative z-10">
                      <div className="w-24 h-24 bg-stone-50 rounded-full mx-auto mb-4 flex items-center justify-center text-stone-200">
                          <Shirt size={40} />
                      </div>
                      <p className="text-gray-400 font-medium text-sm">Hasil foto model akan muncul di sini.</p>
                    </div>
                </div>
              )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default LookbookStudioView;