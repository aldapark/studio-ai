import React, { useRef } from 'react';
import { LucideIcon, X } from 'lucide-react';

interface UploadBoxProps {
  label: string;
  icon: LucideIcon;
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
  subText: string;
}

const UploadBox: React.FC<UploadBoxProps> = ({ label, icon: Icon, onFileSelect, selectedFile, subText }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDivClick = () => {
    if (!selectedFile) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <h3 className="text-sm font-semibold text-gray-700 ml-1">{label}</h3>
      <div
        onClick={handleDivClick}
        className={`
          group relative h-40 w-full rounded-3xl border-2 border-dashed 
          flex flex-col items-center justify-center cursor-pointer transition-all duration-300 overflow-hidden
          ${selectedFile 
            ? 'border-teal-300 bg-teal-50/50' 
            : 'border-gray-300 bg-white hover:border-teal-200 hover:bg-teal-50/30'
          }
        `}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
        />
        
        {selectedFile ? (
           <div className="relative w-full h-full p-2">
              <img 
                src={URL.createObjectURL(selectedFile)} 
                alt="Uploaded" 
                className="w-full h-full object-contain rounded-2xl opacity-100"
              />
              
              {/* Remove Button */}
              <button 
                onClick={handleRemove}
                className="absolute top-3 right-3 p-1.5 bg-white rounded-full shadow-md text-rose-500 hover:bg-rose-50 hover:text-rose-600 transition-colors z-10"
              >
                <X size={14} />
              </button>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/10 rounded-2xl transition-all pointer-events-none">
                  <span className="bg-white/80 text-xs py-1 px-3 rounded-full text-gray-700 font-medium shadow-sm backdrop-blur-sm">Ganti</span>
              </div>
           </div>
        ) : (
          <>
            <div className="p-3 bg-stone-100 rounded-full text-gray-400 group-hover:text-teal-500 group-hover:bg-teal-100 transition-colors duration-300 mb-2">
              <Icon className="w-6 h-6" />
            </div>
            <span className="text-sm text-gray-400 font-medium group-hover:text-teal-600 transition-colors">{subText}</span>
          </>
        )}
      </div>
    </div>
  );
};

export default UploadBox;