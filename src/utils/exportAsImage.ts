import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

async function captureToCanvas(element: HTMLElement, scale: number): Promise<HTMLCanvasElement> {
  await document.fonts.ready

  // Delay maior para garantir que flex layouts com height explícito
  // sejam completamente calculados pelo browser antes da captura
  await new Promise(r => setTimeout(r, 350))

  return html2canvas(element, {
    scale,
    useCORS: true,
    allowTaint: false,
    logging: false,
    backgroundColor: '#0D0D0D',
    imageTimeout: 0,
    removeContainer: true,
    // windowWidth/windowHeight forçam o layout a ser calculado
    // no tamanho real do elemento, evitando reflows no clone
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
    onclone: (_clonedDoc, clonedElement) => {
      clonedElement.querySelectorAll('img').forEach(img => {
        img.crossOrigin = 'anonymous'
      })
      // Garante que não há transform herdado do wrapper de escala
      clonedElement.style.transform = 'none'
      clonedElement.style.transformOrigin = 'unset'
      clonedElement.style.margin = '0'
      clonedElement.style.padding = clonedElement.style.padding || '44px 20px 52px'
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
