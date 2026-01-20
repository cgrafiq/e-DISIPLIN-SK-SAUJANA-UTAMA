import React, { forwardRef } from 'react';
import { ReportData } from '../types';

interface ReportPreviewProps {
  data: ReportData;
  logoUrl: string;
}

export const ReportPreview = forwardRef<HTMLDivElement, ReportPreviewProps>(({ data, logoUrl }, ref) => {
  return (
    <div ref={ref} className="pdf-report">
      {/* Header Section */}
      <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-3">
        <div className="flex items-center gap-3">
          <img 
            src={logoUrl} 
            alt="Logo" 
            className="w-16 h-16 object-contain"
            crossOrigin="anonymous"
          />
          <div className="leading-tight">
            <h1 className="text-base font-bold uppercase">SK SAUJANA UTAMA</h1>
            <p className="text-[9pt] font-semibold text-blue-900">SISTEM e-DISIPLIN</p>
            <p className="text-[7pt]">Sungai Buloh, 47000 Selangor Darul Ehsan</p>
            <p className="text-[7pt]">Kod Sekolah: BBA3034 | Tel: 03-60384388</p>
          </div>
        </div>
        <div className="text-right flex flex-col items-end">
          <div className="border-2 border-black px-2 py-0.5 text-[9pt] font-black uppercase">
            OPR DISIPLIN
          </div>
          <p className="text-[7pt] mt-0.5 font-bold">Kod Dokumen: SKSU/DISP/2024</p>
        </div>
      </div>

      <div className="text-center mb-3">
        <h2 className="text-[12pt] font-black underline uppercase">ONE PAGE REPORT (OPR)</h2>
      </div>

      {/* Info Table */}
      <div className="mb-3">
        <table className="report-table">
          <tbody>
            <tr>
              <th>TAJUK KES</th>
              <td className="uppercase font-bold text-blue-900">{data.tajukKes || '-'}</td>
            </tr>
            <tr>
              <th>TARIKH & MASA KEJADIAN</th>
              <td>{data.tarikh || '-'} | {data.masa || '-'}</td>
            </tr>
            <tr>
              <th>LOKASI KEJADIAN</th>
              <td className="uppercase">{data.lokasi || '-'}</td>
            </tr>
            <tr>
              <th>NAMA PENGADU / GURU</th>
              <td className="uppercase font-medium">{data.namaPengadu || '-'}</td>
            </tr>
            <tr>
              <th>KELAS / UNIT TERLIBAT</th>
              <td className="uppercase">{data.kelas || '-'}</td>
            </tr>
            <tr>
              <th>TARIKH LAPORAN DIBUAT</th>
              <td>{data.tarikhLaporan || '-'}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Narrative Section 1 */}
      <div className="mb-3">
        <div className="section-title">1. KETERANGAN RINGKAS KES</div>
        <div className="section-box whitespace-pre-wrap">
          {data.keteranganKes || 'Tiada keterangan disediakan.'}
        </div>
      </div>

      {/* Narrative Section 2 */}
      <div className="mb-3">
        <div className="section-title">2. TINDAKAN SEKOLAH</div>
        <div className="section-box whitespace-pre-wrap">
          {data.tindakanSekolah || 'Tiada tindakan direkodkan.'}
        </div>
      </div>

      {/* Image Evidence Section */}
      <div className="flex-grow">
        <div className="section-title">3. LAMPIRAN GAMBAR (EVIDENS)</div>
        <div className="border border-black p-2 bg-gray-50 h-full max-h-[220px]">
          <div className="image-grid">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <div key={index} className="image-container">
                {data.images[index] ? (
                  <img src={data.images[index]} alt={`Evidens ${index + 1}`} crossOrigin="anonymous" />
                ) : (
                  <span className="text-gray-300 text-[7pt] uppercase italic font-medium">Tiada Gambar</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer / Signature */}
      <div className="mt-4 pt-4 border-t border-dotted border-gray-400 grid grid-cols-2 gap-10">
        <div className="text-center">
          <p className="text-[8pt] font-bold mb-8">Disediakan Oleh:</p>
          <div className="border-b border-black w-36 mx-auto"></div>
          <p className="text-[7.5pt] mt-1 font-bold uppercase">({data.namaPengadu || '................................'})</p>
          <p className="text-[7pt]">Guru / Pengadu</p>
        </div>
        <div className="text-center">
          <p className="text-[8pt] font-bold mb-8">Disahkan Oleh:</p>
          <div className="border-b border-black w-36 mx-auto"></div>
          <p className="text-[7.5pt] mt-1 font-bold uppercase">GURU BESAR / PK HEM</p>
          <p className="text-[7pt]">SK Saujana Utama</p>
        </div>
      </div>

      <div className="absolute bottom-2 left-0 right-0 text-center">
        <div className="flex items-center justify-center gap-2 opacity-50">
          <div className="h-px w-8 bg-gray-400"></div>
          <p className="text-[6.5pt] text-gray-400 italic font-bold tracking-[0.2em] uppercase">
            Peneraju Kecemerlangan Disiplin Digital
          </p>
          <div className="h-px w-8 bg-gray-400"></div>
        </div>
      </div>
    </div>
  );
});

ReportPreview.displayName = 'ReportPreview';