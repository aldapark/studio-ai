import React, { useState } from 'react';
import { 
  Bell, 
  Zap, 
  Search, 
  Send, 
  Image as ImageIcon, 
  Sparkles, 
  Wand2, 
  ShoppingBag,
  ArrowRight,
  Download,
  Clock,
  Menu,
  MoreHorizontal
} from 'lucide-react';

interface HomeDashboardViewProps {
  onMenuClick: () => void;
}

const HomeDashboardView: React.FC<HomeDashboardViewProps> = ({ onMenuClick }) => {
  const [prompt, setPrompt] = useState('');

  const recentProjects = [
    { id: 1, title: 'Summer Fashion', status: 'Selesai', time: '2m lalu', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=60' },
    { id: 2, title: 'Product Glow', status: 'Selesai', time: '1j lalu', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=60' },
    { id: 3, title: 'Wedding Vow', status: 'Processing', time: 'Sedang jalan...', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500&q=60' },
    { id: 4, title: 'Neon Cyber', status: 'Draft', time: '1h lalu', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=60' },
  ];

  const trendingStyles = [
    { title: 'Cyberpunk Portrait', img: 'https://images.unsplash.com/photo-1635326444826-06c8f6f30b88?w=500&q=60', prompt: 'Cyberpunk style portrait with neon lights...' },
    { title: 'Minimalist Product', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=60', prompt: 'Minimalist product photography on white podium...' },
    { title: 'Watercolor Scenery', img: 'https://images.unsplash.com/photo-1579783902614-a3fb39279c15?w=500&q=60', prompt: 'Watercolor painting of a serene lake...' },
    { title: '3D Character', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=60', prompt: 'Cute 3D character in Pixar style...' },
  ];

  const handleQuickAction = (actionPrompt: string) => {
    setPrompt(actionPrompt);
  };

  return (
    <div className="max-w-7xl mx-auto pb-20">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 md:mb-10">
            <div className="flex items-center gap-4">
                 <button 
                  onClick={onMenuClick}
                  className="md:hidden p-2 bg-white rounded-xl shadow-sm border border-rose-100 text-gray-600 hover:bg-rose-50"
                >
                  <Menu size={24} />
                </button>
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Halo, Alda! 👋</h1>
                    <p className="text-gray-500">Siap berkreasi hari ini?</p>
                </div>
            </div>
            
            <div className="flex items-center gap-3 self-end md:self-auto">
                <div className="bg-teal-50 border border-teal-100 text-teal-700 px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
                    <Zap size={16} className="fill-teal-500 text-teal-500" />
                    <span className="font-bold text-sm">240 Credits</span>
                </div>
                <button className="p-2.5 bg-white rounded-full border border-stone-100 text-gray-600 shadow-sm hover:bg-stone-50 relative">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
                </button>
                <div className="w-10 h-10 rounded-full bg-stone-200 border-2 border-white shadow-sm overflow-hidden">
                     <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=60" alt="Profile" className="w-full h-full object-cover" />
                </div>
            </div>
        </div>

        {/* Hero Section */}
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl shadow-rose-100/50 border border-white relative overflow-hidden mb-10">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-rose-100/50 to-transparent rounded-bl-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-teal-100/50 to-transparent rounded-tr-full pointer-events-none"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-6 leading-tight">
                    Wujudkan Imajinasi Liar Anda <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-rose-400">Dengan Kekuatan AI</span>
                </h2>

                {/* Input Area */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-teal-200 to-rose-200 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                    <div className="relative flex items-center bg-white rounded-2xl shadow-sm border border-stone-200 p-2 pl-5 transition-all focus-within:border-teal-300 focus-within:ring-4 focus-within:ring-teal-50">
                        <Sparkles className="text-teal-400 mr-3 animate-pulse" size={20} />
                        <input 
                            type="text" 
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Jelaskan ide Anda atau ketik '/' untuk perintah cepat..."
                            className="flex-1 py-3 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
                        />
                        <button className="p-3 bg-gradient-to-r from-teal-400 to-teal-500 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all">
                            <Send size={20} />
                        </button>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap justify-center gap-3 mt-6">
                    {[
                        { label: 'Hapus Background', icon: <Wand2 size={14} />, prompt: '/remove-bg' },
                        { label: 'Upscale HD', icon: <Search size={14} />, prompt: '/upscale' },
                        { label: 'Ubah ke Kartun', icon: <ImageIcon size={14} />, prompt: '/cartoon' },
                        { label: 'Foto Produk', icon: <ShoppingBag size={14} />, prompt: '/product-photo' },
                    ].map((action, idx) => (
                        <button 
                            key={idx}
                            onClick={() => handleQuickAction(action.prompt)}
                            className="px-4 py-2 bg-stone-50 hover:bg-white border border-stone-100 hover:border-teal-200 rounded-full text-sm font-semibold text-gray-600 hover:text-teal-700 transition-all shadow-sm flex items-center gap-2"
                        >
                            {action.icon} {action.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>

        {/* Section 2: Recent Works */}
        <div className="mb-10">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <Clock size={20} className="text-rose-400" /> Aktivitas Terakhir
                </h3>
                <button className="text-sm font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1">
                    Lihat Semua <ArrowRight size={16} />
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {recentProjects.map((project) => (
                    <div key={project.id} className="group relative bg-white rounded-2xl p-2 shadow-sm border border-stone-100 hover:shadow-md transition-all">
                        <div className="relative aspect-square rounded-xl overflow-hidden bg-stone-100 mb-3">
                            <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                            
                            {/* Status Badge */}
                            <div className={`absolute top-2 left-2 px-2 py-1 rounded-lg text-[10px] font-bold backdrop-blur-md
                                ${project.status === 'Selesai' ? 'bg-teal-500/90 text-white' : 
                                  project.status === 'Processing' ? 'bg-amber-500/90 text-white' : 
                                  'bg-gray-500/90 text-white'}
                            `}>
                                {project.status}
                            </div>

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <button className="p-2 bg-white rounded-full text-gray-700 hover:text-teal-600 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                    <Download size={18} />
                                </button>
                            </div>
                        </div>
                        <div className="px-1">
                            <h4 className="font-bold text-gray-800 text-sm truncate">{project.title}</h4>
                            <p className="text-xs text-gray-400 mt-0.5">{project.time}</p>
                        </div>
                        <button className="absolute top-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md">
                            <MoreHorizontal size={20} />
                        </button>
                    </div>
                ))}
            </div>
        </div>

        {/* Section 3: Inspiration */}
        <div>
            <div className="flex items-center gap-2 mb-6">
                <Sparkles size={20} className="text-amber-400 fill-amber-100" />
                <h3 className="text-xl font-bold text-gray-800">Sedang Tren Minggu Ini</h3>
            </div>

            <div className="overflow-x-auto pb-6 -mx-4 px-4 md:mx-0 md:px-0">
                <div className="flex gap-4 min-w-max">
                    {trendingStyles.map((style, idx) => (
                        <div 
                            key={idx}
                            onClick={() => setPrompt(style.prompt)}
                            className="relative w-64 h-80 rounded-2xl overflow-hidden cursor-pointer group shadow-md hover:shadow-xl transition-all"
                        >
                            <img src={style.img} alt={style.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                            
                            <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                <span className="inline-block px-2 py-1 bg-white/20 backdrop-blur-md rounded-md text-[10px] text-white font-bold mb-2 border border-white/10">Trending</span>
                                <h4 className="text-lg font-bold text-white mb-1">{style.title}</h4>
                                <div className="flex items-center gap-2 text-teal-200 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                                    <span>Coba Style Ini</span> <ArrowRight size={12} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};

export default HomeDashboardView;