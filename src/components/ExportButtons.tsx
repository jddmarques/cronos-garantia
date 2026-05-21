import React, { RefObject } from 'react'
import { useExport } from '../hooks/useExport'

const DownloadIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
)

const PdfIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </svg>
)

const WhatsAppIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const SpinnerIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-spin">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
)

interface Props {
  receiptRef: RefObject<HTMLDivElement>
}

const ExportButtons: React.FC<Props> = ({ receiptRef }) => {
  const { isExporting, handleExportPNG, handleExportPDF, handleShareWhatsApp } = useExport(receiptRef)

  return (
    <div className="p-6 pt-4 space-y-3">
      <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-[0.2em] mb-4">
        Exportar certificado
      </p>

      {/* PNG — CTA principal verde */}
      <button
        onClick={handleExportPNG}
        disabled={isExporting}
        className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl font-bold text-sm
                   disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200
                   hover:brightness-110 active:scale-[0.98]"
        style={{
          background: '#3DFF5E',
          color: '#0A0A0A',
          boxShadow: '0 4px 20px rgba(61,255,94,0.3)',
          fontFamily: "'Montserrat', sans-serif",
          letterSpacing: '0.04em',
        }}
      >
        {isExporting ? <SpinnerIcon /> : <DownloadIcon />}
        {isExporting ? 'Gerando…' : 'BAIXAR PNG'}
      </button>

      {/* PDF */}
      <button
        onClick={handleExportPDF}
        disabled={isExporting}
        className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl font-semibold text-sm
                   text-white border border-white/10 bg-white/5
                   hover:bg-white/10 hover:border-white/20
                   disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200
                   active:scale-[0.98]"
      >
        {isExporting ? <SpinnerIcon /> : <PdfIcon />}
        {isExporting ? 'Gerando…' : 'Baixar PDF'}
      </button>

      {/* WhatsApp */}
      <button
        onClick={handleShareWhatsApp}
        disabled={isExporting}
        className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl font-semibold text-sm
                   text-white bg-green-700/90 hover:bg-green-700
                   disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200
                   active:scale-[0.98]"
        style={{ boxShadow: '0 4px 16px rgba(22,163,74,0.2)' }}
      >
        {isExporting ? <SpinnerIcon /> : <WhatsAppIcon />}
        {isExporting ? 'Preparando…' : 'Enviar no WhatsApp'}
      </button>
    </div>
  )
}

export default ExportButtons
