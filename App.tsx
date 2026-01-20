import React, { useState } from 'react';
import { ReportForm } from './components/ReportForm';
import { ReportPreview } from './components/ReportPreview';
import { ReportData } from './types';
import { 
  Document, 
  Packer, 
  Paragraph, 
  TextRun, 
  Table, 
  TableRow, 
  TableCell, 
  WidthType, 
  BorderStyle, 
  ImageRun, 
  AlignmentType,
  VerticalAlign,
  Header,
  Footer
} from 'docx';
import saveAs from 'file-saver';

const LOGO_URL = "https://lh3.googleusercontent.com/d/1wARAHMs8uKQJJ4C-RQIVXLLoki1rSMgn";
const DRIVE_FOLDER_URL = "https://drive.google.com/drive/folders/1RHPeTAuCJTc8W1vNZljNrfEBmQ1A_UAG?usp=sharing";

const App: React.FC = () => {
  const [formData, setFormData] = useState<ReportData>({
    tajukKes: '',
    tarikh: '',
    lokasi: '',
    masa: '',
    namaPengadu: '',
    kelas: '',
    tarikhLaporan: new Date().toISOString().split('T')[0],
    keteranganKes: '',
    tindakanSekolah: '',
    images: []
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Helper to convert images to Uint8Array for docx (more stable than ArrayBuffer)
  const urlToUint8Array = async (url: string): Promise<Uint8Array> => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch image: ${response.statusText}`);
    const buffer = await response.arrayBuffer();
    return new Uint8Array(buffer);
  };

  const handleGenerateWord = async () => {
    if (!formData.tajukKes) {
      alert("Sila masukkan Tajuk Kes sebelum menjana laporan.");
      return;
    }
    
    setIsGenerating(true);
    setShowSuccess(false);
    
    try {
      // 1. Prepare Logo and Images
      const logoBuffer = await urlToUint8Array(LOGO_URL);
      const imageBuffers = await Promise.all(
        formData.images.map(img => urlToUint8Array(img))
      );

      // 2. Create Document
      const doc = new Document({
        sections: [{
          properties: {
            page: {
              margin: { top: 720, right: 720, bottom: 720, left: 720 },
            },
          },
          headers: {
            default: new Header({
              children: [
                new Table({
                  width: { size: 100, type: WidthType.PERCENTAGE },
                  borders: {
                    top: { style: BorderStyle.NONE },
                    bottom: { style: BorderStyle.DOUBLE, size: 6, color: "000000" },
                    left: { style: BorderStyle.NONE },
                    right: { style: BorderStyle.NONE },
                    insideHorizontal: { style: BorderStyle.NONE },
                    insideVertical: { style: BorderStyle.NONE },
                  },
                  rows: [
                    new TableRow({
                      children: [
                        new TableCell({
                          width: { size: 15, type: WidthType.PERCENTAGE },
                          children: [
                            new Paragraph({
                              children: [
                                new ImageRun({
                                  data: logoBuffer,
                                  transformation: { width: 60, height: 60 },
                                }),
                              ],
                            }),
                          ],
                        }),
                        new TableCell({
                          width: { size: 65, type: WidthType.PERCENTAGE },
                          verticalAlign: VerticalAlign.CENTER,
                          children: [
                            new Paragraph({
                              alignment: AlignmentType.LEFT,
                              children: [
                                new TextRun({ text: "SK SAUJANA UTAMA", bold: true, size: 28 }),
                                new TextRun({ text: "SISTEM e-DISIPLIN", bold: true, size: 18, color: "1E3A8A", break: 1 }),
                                new TextRun({ text: "Kod Sekolah: BBA3034 | Tel: 03-60384388", size: 14, break: 1 }),
                              ],
                            }),
                          ],
                        }),
                        new TableCell({
                          width: { size: 20, type: WidthType.PERCENTAGE },
                          verticalAlign: VerticalAlign.CENTER,
                          children: [
                            new Paragraph({
                              alignment: AlignmentType.RIGHT,
                              children: [
                                new TextRun({ text: "OPR DISIPLIN", bold: true, size: 16 }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          },
          footers: {
            default: new Footer({
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new TextRun({ text: "Laporan ini dijana secara digital melalui Sistem e-Disiplin SK Saujana Utama", italic: true, size: 12, color: "888888" }),
                  ],
                }),
              ],
            }),
          },
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 100, after: 200 },
              children: [
                new TextRun({ text: "ONE PAGE REPORT (OPR)", bold: true, size: 24, underline: {} }),
              ],
            }),

            // Data Table
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              rows: [
                ...[
                  ["TAJUK KES", formData.tajukKes.toUpperCase()],
                  ["TARIKH & MASA", `${formData.tarikh} | ${formData.masa}`],
                  ["LOKASI", formData.lokasi.toUpperCase()],
                  ["PENGADU", formData.namaPengadu.toUpperCase()],
                  ["KELAS / UNIT", formData.kelas.toUpperCase()],
                  ["TARIKH LAPORAN", formData.tarikhLaporan],
                ].map(([label, value]) => (
                  new TableRow({
                    children: [
                      new TableCell({
                        width: { size: 30, type: WidthType.PERCENTAGE },
                        shading: { fill: "F1F5F9" },
                        children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, size: 18 })] })],
                      }),
                      new TableCell({
                        width: { size: 70, type: WidthType.PERCENTAGE },
                        children: [new Paragraph({ children: [new TextRun({ text: String(value || "-"), size: 18 })] })],
                      }),
                    ],
                  })
                )),
              ],
            }),

            new Paragraph({ spacing: { before: 200 } }),

            // Section 1: Keterangan
            new Paragraph({
              shading: { fill: "E2E8F0" },
              border: { bottom: { style: BorderStyle.SINGLE }, top: { style: BorderStyle.SINGLE }, left: { style: BorderStyle.SINGLE }, right: { style: BorderStyle.SINGLE } },
              children: [new TextRun({ text: " 1. KETERANGAN RINGKAS KES", bold: true, size: 18 })],
            }),
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              rows: [
                new TableRow({
                  children: [new TableCell({
                    children: [new Paragraph({ spacing: { before: 80, after: 80 }, children: [new TextRun({ text: formData.keteranganKes || "Tiada keterangan disediakan.", size: 18 })] })],
                  })],
                }),
              ],
            }),

            new Paragraph({ spacing: { before: 200 } }),

            // Section 2: Tindakan
            new Paragraph({
              shading: { fill: "E2E8F0" },
              border: { bottom: { style: BorderStyle.SINGLE }, top: { style: BorderStyle.SINGLE }, left: { style: BorderStyle.SINGLE }, right: { style: BorderStyle.SINGLE } },
              children: [new TextRun({ text: " 2. TINDAKAN SEKOLAH", bold: true, size: 18 })],
            }),
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              rows: [
                new TableRow({
                  children: [new TableCell({
                    children: [new Paragraph({ spacing: { before: 80, after: 80 }, children: [new TextRun({ text: formData.tindakanSekolah || "Tiada tindakan direkodkan.", size: 18 })] })],
                  })],
                }),
              ],
            }),

            new Paragraph({ spacing: { before: 200 } }),

            // Section 3: Images
            new Paragraph({
              shading: { fill: "E2E8F0" },
              border: { bottom: { style: BorderStyle.SINGLE }, top: { style: BorderStyle.SINGLE }, left: { style: BorderStyle.SINGLE }, right: { style: BorderStyle.SINGLE } },
              children: [new TextRun({ text: " 3. LAMPIRAN GAMBAR (EVIDENS)", bold: true, size: 18 })],
            }),
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              rows: [
                new TableRow({
                  children: [0, 1, 2].map(idx => (
                    new TableCell({
                      width: { size: 33.3, type: WidthType.PERCENTAGE },
                      verticalAlign: VerticalAlign.CENTER,
                      children: imageBuffers[idx] ? [
                        new Paragraph({
                          alignment: AlignmentType.CENTER,
                          spacing: { before: 50, after: 50 },
                          children: [new ImageRun({ data: imageBuffers[idx], transformation: { width: 145, height: 108 } })],
                        }),
                      ] : [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Tiada Gambar", color: "BBBBBB", size: 14 })] })],
                    })
                  )),
                }),
                new TableRow({
                  children: [3, 4, 5].map(idx => (
                    new TableCell({
                      width: { size: 33.3, type: WidthType.PERCENTAGE },
                      verticalAlign: VerticalAlign.CENTER,
                      children: imageBuffers[idx] ? [
                        new Paragraph({
                          alignment: AlignmentType.CENTER,
                          spacing: { before: 50, after: 50 },
                          children: [new ImageRun({ data: imageBuffers[idx], transformation: { width: 145, height: 108 } })],
                        }),
                      ] : [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Tiada Gambar", color: "BBBBBB", size: 14 })] })],
                    })
                  )),
                }),
              ],
            }),

            new Paragraph({ spacing: { before: 400 } }),

            // Signatures
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              borders: {
                top: { style: BorderStyle.NONE },
                bottom: { style: BorderStyle.NONE },
                left: { style: BorderStyle.NONE },
                right: { style: BorderStyle.NONE },
                insideHorizontal: { style: BorderStyle.NONE },
                insideVertical: { style: BorderStyle.NONE },
              },
              rows: [
                new TableRow({
                  children: [
                    new TableCell({
                      children: [
                        new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Disediakan Oleh:", bold: true, size: 18 })] }),
                        new Paragraph({ spacing: { before: 600 } }),
                        new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `(${formData.namaPengadu.toUpperCase() || "................................"})`, bold: true, size: 16, underline: {} })] }),
                        new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Guru / Pengadu", size: 16 })] }),
                      ],
                    }),
                    new TableCell({
                      children: [
                        new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Disahkan Oleh:", bold: true, size: 18 })] }),
                        new Paragraph({ spacing: { before: 600 } }),
                        new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "GURU BESAR / PK HEM", bold: true, size: 16, underline: {} })] }),
                        new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "SK Saujana Utama", size: 16 })] }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }],
      });

      // 3. Generate Blob and Download
      const blob = await Packer.toBlob(doc);
      const safeTitle = formData.tajukKes.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      saveAs(blob, `OPR_eDisiplin_${safeTitle || 'Laporan'}.docx`);
      
      setTimeout(() => setShowSuccess(true), 500);

    } catch (error) {
      console.error("Word Generation failed", error);
      alert("Gagal menjana laporan Word. Sila pastikan format gambar adalah betul.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pb-12 flex flex-col lg:flex-row relative">
      <div className="flex-1">
        <header className="bg-white border-b shadow-sm sticky top-0 z-10 p-4">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img 
                src={LOGO_URL} 
                alt="Logo SKSU" 
                className="h-16 w-auto object-contain"
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/80?text=LOGO'; }}
              />
              <div>
                <h1 className="text-xl font-extrabold text-blue-900 uppercase tracking-tight leading-none">e-DISIPLIN</h1>
                <p className="text-xs font-bold text-gray-500 mt-1 uppercase">SK SAUJANA UTAMA</p>
              </div>
            </div>
            <a 
              href={DRIVE_FOLDER_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-xs font-bold border border-slate-200 transition-colors shadow-sm"
            >
              <svg className="w-5 h-5 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.74 3.522l-.005-.011L1.222 14.793a.968.968 0 000 .963l3.26 5.646a.96.96 0 00.825.476h13.013c.348 0 .667-.18.825-.476l3.259-5.646a.968.968 0 000-.963L16.265 3.51a.96.96 0 00-.825-.476H8.565a.96.96 0 00-.825.476L7.74 3.522zm1.652.964h6.002l6.002 10.395-3.001 5.197H5.391l-3.001-5.197 6.002-10.395z"/>
              </svg>
              FOLDER GOOGLE DRIVE
            </a>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 mt-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="bg-blue-900 p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-2xl font-bold">Borang Pelaporan Digital</h2>
                <p className="opacity-80 text-sm mt-1">Isi maklumat untuk menjana fail Microsoft Word (DOCX).</p>
              </div>
              <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-blue-800 rounded-full opacity-50 blur-2xl"></div>
            </div>
            <div className="p-8">
              <ReportForm 
                data={formData} 
                onChange={setFormData} 
                onGenerate={handleGenerateWord}
                isGenerating={isGenerating}
              />
            </div>
          </div>
        </main>
      </div>

      <div id="report-preview-container" className="hidden lg:block w-[450px] bg-slate-200 border-l border-slate-300 overflow-y-auto">
        <div className="p-4 sticky top-0 bg-slate-300/80 backdrop-blur-sm z-20 border-b border-slate-400">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
            PREVIU LAPORAN
          </h3>
        </div>
        <div className="p-8">
            <ReportPreview data={formData} logoUrl={LOGO_URL} />
        </div>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="bg-green-600 p-8 text-center text-white">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-black">Berjaya Dijana!</h3>
              <p className="mt-2 text-green-50 font-medium">Fail Word boleh dibaca dan diedit sepenuhnya.</p>
            </div>
            <div className="p-8 text-center">
              <p className="text-gray-600 mb-6 font-medium">Muat naik fail ke folder Google Drive rasmi:</p>
              <div className="space-y-3">
                <a 
                  href={DRIVE_FOLDER_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-3"
                >
                  MUAT NAIK KE DRIVE
                </a>
                <button 
                  onClick={() => setShowSuccess(false)}
                  className="block w-full py-3 text-gray-400 font-bold hover:text-gray-600 transition-colors"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="mt-12 text-center text-gray-400 text-xs w-full lg:absolute lg:bottom-4">
        &copy; {new Date().getFullYear()} SK Saujana Utama.
      </footer>
    </div>
  );
};

export default App;