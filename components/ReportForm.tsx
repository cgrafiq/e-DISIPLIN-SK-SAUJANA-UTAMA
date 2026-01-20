import React, { ChangeEvent } from 'react';
import { ReportData } from '../types';

interface ReportFormProps {
  data: ReportData;
  onChange: (data: ReportData) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export const ReportForm: React.FC<ReportFormProps> = ({ data, onChange, onGenerate, isGenerating }) => {
  
  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const remainingSlots = 6 - data.images.length;
    const fileArray = (Array.from(files) as File[]).slice(0, remainingSlots);
    
    const promises = fileArray.map(file => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          resolve(event.target?.result as string);
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(promises).then(newImages => {
      onChange({ ...data, images: [...data.images, ...newImages] });
    });
  };

  const removeImage = (index: number) => {
    const updatedImages = data.images.filter((_, i) => i !== index);
    onChange({ ...data, images: updatedImages });
  };

  const inputClass = "w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none text-gray-700 bg-gray-50";
  const labelClass = "block text-sm font-bold text-gray-600 mb-1.5 ml-1";

  return (
    <div className="space-y-8">
      {/* Field Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
        <div className="md:col-span-2">
          <label className={labelClass}>Tajuk Kes</label>
          <input 
            type="text" 
            name="tajukKes" 
            value={data.tajukKes} 
            onChange={handleInputChange} 
            className={inputClass} 
            placeholder="Contoh: Salah laku disiplin di perpustakaan"
          />
        </div>
        
        <div>
          <label className={labelClass}>Tarikh Kejadian</label>
          <input 
            type="date" 
            name="tarikh" 
            value={data.tarikh} 
            onChange={handleInputChange} 
            className={inputClass} 
          />
        </div>

        <div>
          <label className={labelClass}>Masa</label>
          <input 
            type="time" 
            name="masa" 
            value={data.masa} 
            onChange={handleInputChange} 
            className={inputClass} 
          />
        </div>

        <div>
          <label className={labelClass}>Lokasi</label>
          <input 
            type="text" 
            name="lokasi" 
            value={data.lokasi} 
            onChange={handleInputChange} 
            className={inputClass}
            placeholder="Kantin / Padang / Kelas"
          />
        </div>

        <div>
          <label className={labelClass}>Nama Pengadu</label>
          <input 
            type="text" 
            name="namaPengadu" 
            value={data.namaPengadu} 
            onChange={handleInputChange} 
            className={inputClass}
            placeholder="Nama Penuh Guru"
          />
        </div>

        <div>
          <label className={labelClass}>Kelas / Unit</label>
          <input 
            type="text" 
            name="kelas" 
            value={data.kelas} 
            onChange={handleInputChange} 
            className={inputClass}
            placeholder="6 Al-Ghazali / Unit Sukan"
          />
        </div>

        <div>
          <label className={labelClass}>Tarikh Laporan Dibuat</label>
          <input 
            type="date" 
            name="tarikhLaporan" 
            value={data.tarikhLaporan} 
            onChange={handleInputChange} 
            className={inputClass} 
          />
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className={labelClass}>Keterangan Ringkas Kes</label>
          <textarea 
            name="keteranganKes" 
            value={data.keteranganKes} 
            onChange={handleInputChange} 
            rows={4}
            className={inputClass}
            placeholder="Berikan perincian apa yang telah berlaku..."
          />
        </div>

        <div>
          <label className={labelClass}>Tindakan Sekolah</label>
          <textarea 
            name="tindakanSekolah" 
            value={data.tindakanSekolah} 
            onChange={handleInputChange} 
            rows={4}
            className={inputClass}
            placeholder="Langkah-langkah yang telah diambil oleh pihak sekolah..."
          />
        </div>
      </div>

      {/* Image Upload Area */}
      <div>
        <label className={labelClass}>Muat Naik Gambar (Evidens - Maksimum 6)</label>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <label className={`flex flex-col items-center justify-center h-40 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-all ${data.images.length >= 6 ? 'opacity-50 cursor-not-allowed' : ''}`}>
            <div className="flex flex-col items-center justify-center p-4">
              <svg className="w-10 h-10 mb-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              <p className="text-sm font-bold text-gray-500">Tambah Gambar</p>
              <p className="text-xs text-gray-400 mt-1">{data.images.length}/6 keping</p>
            </div>
            <input 
              type="file" 
              className="hidden" 
              multiple 
              accept="image/*" 
              onChange={handleImageUpload}
              disabled={data.images.length >= 6}
            />
          </label>

          {data.images.map((img, idx) => (
            <div key={idx} className="relative group h-40 bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">
              <img src={img} className="w-full h-full object-cover" alt={`Preview ${idx}`} />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button 
                  onClick={() => removeImage(idx)}
                  className="bg-white text-red-600 p-2 rounded-full shadow-lg hover:bg-red-50 transition-colors"
                  title="Buang gambar"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-8 border-t">
        <button
          onClick={onGenerate}
          disabled={isGenerating}
          className={`group relative w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-black text-white text-xl shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95 ${
            isGenerating 
            ? 'bg-gray-400 cursor-not-allowed' 
            : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Sedang Menjana Fail Word...</span>
            </>
          ) : (
            <>
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
              </svg>
              <span>JANA LAPORAN (OPR)</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};