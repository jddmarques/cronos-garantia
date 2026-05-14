import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

async function captureToCanvas(element: HTMLElement, scale: number): Promise<HTMLCanvasElement> {
  // Garantir que as fontes estejam carregadas antes de capturar
  await document.fonts.ready

  // Pequeno delay para garantir que o layout finalizou o render
  await new Promise(r => setTimeout(r, 200))

  return html2canvas(element, {
    scale,
    useCORS: true,
    // allowTaint DEVE ser false quando useCORS é true — combinação errada corrompe o canvas
    allowTaint: false,
    logging: false,
    backgroundColor: '#0D0D0D',
    // imageTimeout: 0 = aguarda indefinidamente pelas imagens (default 15000ms pode expirar)
    imageTimeout: 0,
    removeContainer: true,
    onclone: (_clonedDoc, clonedElement) => {
      // Força crossOrigin em todas as imagens do clone para evitar taint
      clonedElement.querySelectorAll('img').forEach(img => {
        img.crossOrigin = 'anonymous'
      })
      // Remove transform scale do wrapper para capturar em tamanho nativo
      clonedElement.style.transform = 'none'
      clonedElement.style.transformOrigin = 'unset'
    },
  })
}

export async function exportAsPNG(element: HTMLElement, filename = 'certificado-cronos'): Promise<void> {
  const canvas = await captureToCanvas(element, 3)
  const dataURL = canvas.toDataURL('image/png', 1.0)
  const a = document.createElement('a')
  a.href = dataURL
  a.download = `${filename}.png`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

export async function exportAsPDF(element: HTMLElement, filename = 'certificado-cronos'): Promise<void> {
  // Escala 2 para PDF (scale 3 gera arquivo enorme)
  const canvas = await captureToCanvas(element, 2)
  const imgData = canvas.toDataURL('image/png', 1.0)

  // canvas está em scale 2 → dividir por 2 para obter px reais → converter para mm
  const pxToMm = 0.264583
  const w = (canvas.width / 2) * pxToMm
  const h = (canvas.height / 2) * pxToMm

  const pdf = new jsPDF({
    orientation: w > h ? 'landscape' : 'portrait',
    unit: 'mm',
    format: [w, h],
    compress: true,
  })

  pdf.addImage(imgData, 'PNG', 0, 0, w, h, undefined, 'FAST')
  pdf.save(`${filename}.pdf`)
}

export async function getImageBlob(element: HTMLElement): Promise<Blob | null> {
  const canvas = await captureToCanvas(element, 3)
  return new Promise(resolve => canvas.toBlob(resolve, 'image/png', 1.0))
}
