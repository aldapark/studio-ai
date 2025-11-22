import React, { useState } from 'react';
import { 
  Clapperboard, 
  Loader2, 
  Menu, 
  Download, 
  Image as ImageIcon,
  Film,
  Move,
  Music,
  Scissors,
  Play,
  ChevronDown,
  Video,
  MonitorPlay,
  Clock,
  Zap
} from 'lucide-react';
import UploadBox from './UploadBox';
import ToggleButton from './ToggleButton';

interface VideoComposerViewProps {
  onMenuClick: () => void;
}

interface Scene {
  id: number;
  title: string;
  image: File | null;
  cameraMove: string;
  prompt: string;
}

const VideoComposerView: React.FC<VideoComposerViewProps> = ({ onMenuClick }) => {
  // Project Settings
  const [projectName, setProjectName] = useState('');
  const [duration, setDuration] = useState('15s');
  const [ratio, setRatio] = useState('9:16 (Vertical)');

  // Storyboard Scenes
  const [scenes, setScenes] = useState<Scene[]>([
    { id: 1, title: 'Scene 1: The Hook', image: null, cameraMove: 'Static/Diam', prompt: '' },
    { id: 2, title: 'Scene 2: Product Reveal', image: null, cameraMove: 'Slow Zoom In', prompt: '' },
    { id: 3, title: 'Scene 3: Detail/Feature', image: null, cameraMove: 'Pan Right', prompt: '' },
    { id: 4, title: 'Scene 4: Lifestyle/Use', image: null, cameraMove: 'Orbit/Putar', prompt: '' },
    { id: 5, title: 'Scene 5: Call to Action', image: null, cameraMove: 'Static/Diam', prompt: '' },
  ]);

  // Atmosphere
  const [transition, setTransition] = useState('Crossfade (Halus)');
  const [bgMusic, setBgMusic] = useState('Lo-Fi Beat');

  // UI State
  const [loading, setLoading] = useState(false);
  const [resultVideo, setResultVideo] = useState<boolean>(false);

  const cameraOptions = [
    'Static/Diam',
    'Slow Zoom In (Dolly In)',
    'Slow Zoom Out (Dolly Out)',
    'Pan Left',
    'Pan Right',
    'Orbit/Putar',
    'Tilt Up',
    'Tilt Down'
  ];

  const updateScene = (id: number, field: keyof Scene, value: any) => {
    setScenes(prev => prev.map(scene => scene.id === id ? { ...scene, [field]: value } : scene));
  };

  const handleGenerate = () => {
    if (!projectName) {
      alert("Mohon isi nama proyek video Anda.");
      return;
    }

    setLoading(true);
    setResultVideo(false);

    setTimeout(() => {
      setLoading(false);
      setResultVideo(true);
    }, 4000); // Slightly longer loading for "video rendering"
  };

  return (
    <div className="max-w-7xl mx-auto pb-20">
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
            <Clapperboard className="text-teal-500" /> AI Video Composer Pro
          </h2>
          <p className="text-sm md:text-base text-gray-500">Rakit video produk sinematik. Atur urutan visual, tentukan pergerakan kamera per scene, dan gabungkan dengan transisi mulus.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        
        {/* Section 1: Project Settings */}
        <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm">
           <div className="flex items-center gap-2 mb-4 border-b border-stone-50 pb-3">
              <Film className="w-5 h-5 text-rose-400" />
              <h3 className="text-base font-bold text-gray-800">1. Pengaturan Proyek</h3>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                 <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Nama Produk / Proyek</label>
                 <input 
                   type="text"
                   value={projectName}
                   onChange={(e) => setProjectName(e.target.value)}
                   placeholder="Contoh: Parfum Elegan V2"
                   className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 font-medium"
                 />
              </div>
              <div>
                 <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Total Durasi</label>
                 <div className="flex gap-2 bg-stone-100 p-1 rounded-xl">
                   {['15s', '30s', '60s'].map(d => (
                     <button
                       key={d}
                       onClick={() => setDuration(d)}
                       className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${duration === d ? 'bg-white text-teal-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                     >
                       {d}
                     </button>
                   ))}
                 </div>
              </div>
              <div>
                 <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Rasio Aspek</label>
                 <div className="flex gap-2 bg-stone-100 p-1 rounded-xl">
                   {['9:16 (Vertical)', '16:9 (Horizontal)', '1:1'].map(r => (
                     <button
                       key={r}
                       onClick={() => setRatio(r)}
                       className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${ratio === r ? 'bg-white text-teal-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                     >
                       {r.split(' ')[0]}
                     </button>
                   ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Section 2: Visual Storyboard (Horizontal Scroll) */}
        <div className="bg-stone-50/50 p-1 rounded-3xl">
           <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                  <Video className="w-5 h-5 text-rose-400" />
                  <h3 className="text-base font-bold text-gray-800">2. Visual Storyboard & Camera Control</h3>
                  <span className="text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full font-bold">5 Scenes</span>
              </div>

              <div className="flex gap-6 overflow-x-auto pb-8 pt-2 px-2 -mx-2 snap-x scrollbar-hide">
                 {scenes.map((scene) => (
                    <div key={scene.id} className="snap-center shrink-0 w-[300px] bg-stone-50 rounded-2xl border border-stone-200 p-4 flex flex-col gap-4 hover:shadow-md transition-all">
                       {/* Card Header */}
                       <div className="flex justify-between items-center">
                          <span className="text-xs font-bold bg-rose-100 text-rose-700 px-2 py-1 rounded-md">{scene.title}</span>
                          <span className="text-[10px] text-gray-400 font-mono">SCENE {scene.id}</span>
                       </div>

                       {/* Image Placeholder */}
                       <div className="w-full aspect-square bg-white rounded-xl border-2 border-dashed border-stone-200 overflow-hidden relative group">
                          <UploadBox 
                             label="" 
                             icon={ImageIcon} 
                             subText="Visual Utama" 
                             selectedFile={scene.image}
                             onFileSelect={(f) => updateScene(scene.id, 'image', f)}
                          />
                       </div>

                       {/* Camera Control */}
                       <div>
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                             <Move size={10} /> Gerakan Kamera
                          </label>
                          <div className="relative">
                             <select 
                                value={scene.cameraMove}
                                onChange={(e) => updateScene(scene.id, 'cameraMove', e.target.value)}
                                className="w-full p-2.5 pl-3 pr-8 rounded-lg bg-white border border-stone-200 text-xs font-bold text-gray-700 appearance-none focus:ring-2 focus:ring-teal-100 focus:border-teal-300 cursor-pointer shadow-sm"
                             >
                                {cameraOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                             </select>
                             <ChevronDown className="absolute right-2.5 top-2.5 text-gray-400 pointer-events-none" size={14} />
                          </div>
                       </div>

                       {/* Prompt */}
                       <div>
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Deskripsi Visual & Aksi (Opsional)</label>
                          <textarea 
                             value={scene.prompt}
                             onChange={(e) => updateScene(scene.id, 'prompt', e.target.value)}
                             placeholder="Cth: Produk berputar perlahan, partikel air melayang..."
                             className="w-full p-3 rounded-lg bg-white border border-stone-200 text-xs text-gray-600 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-teal-100"
                          />
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Section 3: Atmosphere */}
        <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm">
           <div className="flex items-center gap-2 mb-4 border-b border-stone-50 pb-3">
              <Zap className="w-5 h-5 text-rose-400" />
              <h3 className="text-base font-bold text-gray-800">3. Atmosfer & Finalisasi</h3>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                 <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                    <Scissors size={14} /> Transisi Antar-Scene
                 </label>
                 <div className="relative">
                    <select 
                       value={transition}
                       onChange={(e) => setTransition(e.target.value)}
                       className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-100 cursor-pointer"
                    >
                       <option>Cut (Langsung)</option>
                       <option>Crossfade (Halus)</option>
                       <option>Flash (Cepat)</option>
                       <option>Zoom Transition</option>
                    </select>
                 </div>
              </div>

              <div>
                 <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                    <Music size={14} /> Background Music
                 </label>
                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['Lo-Fi Beat', 'Upbeat Pop', 'Elegant Acoustic', 'None'].map(m => (
                       <button
                         key={m}
                         onClick={() => setBgMusic(m)}
                         className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                            bgMusic === m
                            ? 'bg-teal-50 border-teal-200 text-teal-700'
                            : 'bg-stone-50 border-stone-100 text-gray-500 hover:bg-white'
                         }`}
                       >
                          {m}
                       </button>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Section 4: Timeline Preview Bar */}
        <div className="relative h-8 bg-stone-100 rounded-full flex overflow-hidden border border-stone-200">
           {scenes.map((scene, index) => (
              <div 
                key={scene.id} 
                className="flex-1 flex items-center justify-center text-[10px] font-bold border-r border-white/20 transition-colors hover:bg-opacity-90 cursor-pointer"
                style={{ 
                   backgroundColor: index % 2 === 0 ? '#ccfbf1' : '#ffe4e6', // alternating teal-100 and rose-100
                   color: index % 2 === 0 ? '#115e59' : '#9f1239' 
                }}
              >
                 S{scene.id}: {scene.cameraMove.split('/')[0]}
              </div>
           ))}
        </div>

        {/* Action & Result */}
        <div>
           {!resultVideo ? (
              <button 
                onClick={handleGenerate}
                disabled={loading}
                className="w-full py-5 rounded-2xl bg-gradient-to-r from-teal-300 to-emerald-300 hover:from-teal-400 hover:to-emerald-400 text-white font-bold text-xl shadow-lg shadow-teal-200/50 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                 {loading ? <Loader2 className="animate-spin w-7 h-7" /> : <Play className="w-7 h-7 fill-current" />}
                 {loading ? 'Sedang Merender Video (40%)...' : 'Render Full Cinematic Video'}
              </button>
           ) : (
              <div className="bg-stone-900 rounded-3xl overflow-hidden shadow-2xl relative aspect-video animate-in fade-in slide-in-from-bottom-4 duration-700">
                 {/* Mock Video Player */}
                 <img 
                    src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&auto=format&fit=crop&q=80" 
                    alt="Video Thumbnail" 
                    className="w-full h-full object-cover opacity-50"
                 />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <button className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all hover:scale-110 shadow-xl border border-white/30">
                       <Play size={32} className="fill-current ml-1" />
                    </button>
                 </div>
                 <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="flex justify-between items-end">
                       <div>
                          <h3 className="text-white font-bold text-xl mb-1">{projectName} - Final Render</h3>
                          <p className="text-stone-300 text-sm">{ratio} • {duration} • {bgMusic}</p>
                       </div>
                       <div className="flex gap-3">
                          <button 
                            onClick={() => setResultVideo(false)}
                            className="px-4 py-2 bg-white/10 backdrop-blur text-white text-sm font-bold rounded-lg hover:bg-white/20"
                          >
                             Edit Ulang
                          </button>
                          <button className="px-4 py-2 bg-teal-500 text-white text-sm font-bold rounded-lg hover:bg-teal-400 shadow-lg flex items-center gap-2">
                             <Download size={16} /> Download Video
                          </button>
                       </div>
                    </div>
                 </div>
              </div>
           )}
        </div>

      </div>
    </div>
  );
};

export default VideoComposerView;