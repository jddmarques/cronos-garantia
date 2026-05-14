import React, { useState, useRef, useEffect } from 'react'
import Form from './components/Form'
import ReceiptPreview from './components/Receipt'
import ExportButtons from './components/ExportButtons'
import { useFormData } from './hooks/useFormData'

type Tab = 'form' | 'preview'

const App: React.FC = () => {
  const { formData, handleChange, handleImageUpload, generateWarrantyCode, clearImage } = useFormData()
  const [activeTab, setActiveTab] = useState<Tab>('form')

  // Ref aponta diretamente para o div interno do ReceiptPreview (via forwardRef)
  // É este elemento — sem transform scale — que o html2canvas vai capturar
  const receiptRef = useRef<HTMLDivElement>(null)

  // Escala CSS do preview para caber na tela (não afeta a exportação)
  const [previewScale, setPreviewScale] = useState(1)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => {
      if (!containerRef.current) return
      const available = containerRef.current.clientWidth - 40
      setPreviewScale(Math.min(1, available / 420))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const tabBtn = (tab: Tab, label: string) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 relative ${
        activeTab === tab ? 'text-cronos-gold' : 'text-gray-500 hover:text-gray-300'
      }`}
    >
      {label}
      {activeTab === tab && (
        <div
          className="absolute bottom-0 left-0 right-0 h-0.5"
          style={{ background: 'linear-gradient(90deg, transparent, #C9A94A, transparent)' }}
        />
      )}
    </button>
  )

  return (
    <div className="min-h-screen bg-cronos-black text-white" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── HEADER ── */}
      <header className="border-b border-white/5 sticky top-0 z-30 bg-cronos-black/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #C9A94A, #E8C97A)' }}
            >
              <svg width="13" height="13" viewBox="0 0 26 26" fill="none">
                <circle cx="13" cy="13" r="11" stroke="rgba(0,0,0,0.7)" strokeWidth="2" />
                <line x1="13" y1="13" x2="13" y2="6" stroke="rgba(0,0,0,0.85)" strokeWidth="2" strokeLinecap="round" />
                <line x1="13" y1="13" x2="18" y2="13" stroke="rgba(0,0,0,0.85)" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="13" cy="13" r="1.5" fill="rgba(0,0,0,0.85)" />
              </svg>
            </div>
            <div>
              <span
                className="font-black text-sm tracking-[0.28em] uppercase text-cronos-gold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Cronos Exclusivo
              </span>
              <span className="text-gray-600 text-xs ml-3 hidden sm:inline">
                Certificados de Garantia
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <span className="text-[10px] text-gray-500 font-medium">Sistema ativo</span>
          </div>
        </div>
      </header>

      {/* ── TABS MOBILE ── */}
      <div className="lg:hidden border-b border-white/5 bg-cronos-dark">
        <div className="flex">
          {tabBtn('form', 'Dados')}
          {tabBtn('preview', 'Certificado')}
        </div>
      </div>

      {/* ── LAYOUT PRINCIPAL ── */}
      <div className="max-w-6xl mx-auto lg:flex lg:min-h-[calc(100vh-56px)]">

        {/* ── PAINEL ESQUERDO: Formulário ── */}
        <div className={`lg:w-[460px] lg:flex-shrink-0 lg:border-r lg:border-white/5 lg:block ${activeTab === 'form' ? 'block' : 'hidden'}`}>
          <div className="lg:sticky lg:top-14 lg:max-h-[calc(100vh-56px)] lg:overflow-y-auto">
            <Form
              formData={formData}
              onChange={handleChange}
              onImageUpload={handleImageUpload}
              onGenerateCode={generateWarrantyCode}
              onClearImage={clearImage}
            />
            {/* Botões de exportação na sidebar (desktop) */}
            <div className="border-t border-white/5">
              <ExportButtons receiptRef={receiptRef} />
            </div>
          </div>
        </div>

        {/* ── PAINEL DIREITO: Preview ── */}
        <div
          ref={containerRef}
          className={`flex-1 lg:flex lg:flex-col lg:items-center lg:justify-start lg:py-10 ${activeTab === 'preview' ? 'flex flex-col items-center py-8 px-4' : 'hidden lg:flex'}`}
          style={{ background: 'linear-gradient(160deg, #0e0e0e 0%, #111111 100%)' }}
        >
          <p className="hidden lg:block text-[10px] font-semibold text-gray-600 uppercase tracking-[0.25em] mb-6">
            Preview em tempo real
          </p>

          {/*
            O wrapper tem transform: scale() apenas para exibição visual.
            receiptRef aponta para o div INTERNO do ReceiptPreview (via forwardRef),
            que está sempre no tamanho real (420px) — é o que o html2canvas captura.
          */}
          <div
            style={{
              transform: `scale(${previewScale})`,
              transformOrigin: 'top center',
              // Compensa o espaço "virtual" que o elemento escalado libera
              marginBottom: previewScale < 1 ? `calc((${previewScale} - 1) * 100%)` : '0',
            }}
          >
            <ReceiptPreview ref={receiptRef} data={formData} />
          </div>

          {/* Botões de exportação abaixo do preview (mobile) */}
          <div className="lg:hidden w-full max-w-[420px] mt-6 bg-cronos-dark-2 rounded-2xl border border-white/5">
            <ExportButtons receiptRef={receiptRef} />
          </div>

          <p className="text-[9px] text-gray-700 mt-10 text-center hidden lg:block">
            A exportação captura o certificado exatamente como exibido acima
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
