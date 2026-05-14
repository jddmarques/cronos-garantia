import { useState, RefObject } from 'react'
import { exportAsPNG, exportAsPDF, getImageBlob } from '../utils/exportAsImage'

export const useExport = (elementRef: RefObject<HTMLDivElement>) => {
  const [isExporting, setIsExporting] = useState(false)

  const wrap = (fn: () => Promise<void>) => async () => {
    if (!elementRef.current) return
    setIsExporting(true)
    try {
      await fn()
    } finally {
      setIsExporting(false)
    }
  }

  const handleExportPNG = wrap(() => exportAsPNG(elementRef.current!))

  const handleExportPDF = wrap(() => exportAsPDF(elementRef.current!))

  const handleShareWhatsApp = wrap(async () => {
    const blob = await getImageBlob(elementRef.current!)
    if (!blob) return

    const file = new File([blob], 'certificado-cronos.png', { type: 'image/png' })

    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: 'Certificado de Garantia Cronos',
        text: 'Seu certificado de garantia oficial Cronos.',
      })
    } else {
      // Fallback: baixa a imagem e abre WhatsApp
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'certificado-cronos.png'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      setTimeout(() => window.open('https://wa.me/', '_blank'), 900)
    }
  })

  return { isExporting, handleExportPNG, handleExportPDF, handleShareWhatsApp }
}
