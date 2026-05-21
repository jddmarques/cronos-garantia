import React from 'react'
import { CertificateFormData } from '../../types'

interface Props {
  data: CertificateFormData
}

// ── Paleta Dando La Hora ───────────────────────────────────────────────────
const GREEN       = '#3DFF5E'
const GREEN_LIGHT = '#7BFF9A'
const CARD_BG     = '#181818'

// ── Logo DANDO LA HORA ─────────────────────────────────────────────────────
// Recriada como JSX inline — garante render perfeito no html2canvas
const DandoLaHoraLogo: React.FC<{ size?: number }> = ({ size = 58 }) => {
  const lineStyle: React.CSSProperties = {
    fontFamily: "'Montserrat', sans-serif",
    fontSize: `${size}px`,
    fontWeight: 900,
    color: GREEN,
    letterSpacing: '-0.025em',
    lineHeight: 0.86,
    textTransform: 'uppercase' as const,
    display: 'block',
    textAlign: 'center' as const,
  }
  return (
    <div style={{ textAlign: 'center' }}>
      <span style={lineStyle}>DANDO</span>
      <span style={lineStyle}>LA HORA</span>
    </div>
  )
}

// ── Watch placeholder ──────────────────────────────────────────────────────
const WatchPlaceholder: React.FC = () => (
  <div style={{
    position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    background: 'linear-gradient(135deg, #131313 0%, #0d0d0d 50%, #131313 100%)',
  }}>
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" opacity="0.18">
      <rect x="28" y="3" width="16" height="10" rx="2" fill={GREEN} />
      <rect x="28" y="59" width="16" height="10" rx="2" fill={GREEN} />
      <circle cx="36" cy="36" r="24" stroke={GREEN} strokeWidth="2" />
      <circle cx="36" cy="36" r="18" stroke={GREEN} strokeWidth="0.8" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
        const a = deg * Math.PI / 180
        const len = i % 3 === 0 ? 4 : 2
        return (
          <line key={deg}
            x1={36 + Math.sin(a) * 22} y1={36 - Math.cos(a) * 22}
            x2={36 + Math.sin(a) * (22 - len)} y2={36 - Math.cos(a) * (22 - len)}
            stroke={GREEN} strokeWidth={i % 3 === 0 ? 1.5 : 0.8}
          />
        )
      })}
      <line x1="36" y1="36" x2="36" y2="22" stroke={GREEN} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="36" y1="36" x2="47" y2="36" stroke={GREEN} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="36" cy="36" r="2.5" fill={GREEN} />
    </svg>
    <p style={{ color: 'rgba(255,255,255,0.18)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', marginTop: '12px' }}>
      Foto do relógio
    </p>
  </div>
)

// ── Selo oficial ───────────────────────────────────────────────────────────
const OfficialSeal: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
    <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
      <circle cx="27" cy="27" r="25" stroke={GREEN} strokeWidth="1.2" strokeDasharray="3.5 2.2" />
      <circle cx="27" cy="27" r="19" stroke={GREEN} strokeWidth="0.5" opacity="0.3" />
      <path d="M18 27L24 33L37 21" stroke={GREEN} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span style={{ fontSize: '7px', fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
      Garantia Oficial
    </span>
  </div>
)

// ── Info row ───────────────────────────────────────────────────────────────
interface InfoRowProps { label: string; value: string; bold?: boolean }

const InfoRow: React.FC<InfoRowProps> = ({ label, value, bold }) => (
  <div style={{
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
    padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.06)',
  }}>
    <span style={{
      fontSize: '9px', fontWeight: 600, color: 'rgba(255,255,255,0.35)',
      textTransform: 'uppercase', letterSpacing: '0.1em',
      minWidth: '90px', flexShrink: 0,
    }}>
      {label}
    </span>
    <span style={{
      fontSize: bold ? '11px' : '10px',
      fontWeight: bold ? 700 : 500,
      color: bold ? GREEN : 'rgba(255,255,255,0.75)',
      textAlign: 'right', maxWidth: '160px', wordBreak: 'break-word',
    }}>
      {value || '—'}
    </span>
  </div>
)

// ── Linha separadora verde ─────────────────────────────────────────────────
const GreenLine: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => (
  <div style={{
    height: '1px',
    background: `linear-gradient(90deg, transparent, ${GREEN}, transparent)`,
    opacity, width: '100%',
  }} />
)

// ── Preview principal (forwardRef para exportação) ─────────────────────────
const ReceiptPreview = React.forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  const today = new Date().toLocaleDateString('pt-BR')

  return (
    <div
      ref={ref}
      style={{
        width: '420px',
        background: '#0A0A0A',
        padding: '44px 20px 52px',
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Fundo desfocado com foto do relógio */}
      {data.watchImage && (
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.05,
          backgroundImage: `url(${data.watchImage})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'blur(40px)', transform: 'scale(1.2)',
        }} />
      )}

      {/* Glow verde no topo */}
      <div style={{
        position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)',
        width: '300px', height: '300px',
        background: `radial-gradient(ellipse, rgba(61,255,94,0.07) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Linha verde topo */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: `linear-gradient(90deg, transparent, ${GREEN}70, transparent)`,
      }} />

      {/* ── HEADER: Logo + badge de sucesso ── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '30px' }}>
        <DandoLaHoraLogo size={54} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '22px' }}>
          <div style={{ width: '24px', height: '1px', background: `rgba(61,255,94,0.45)` }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0,
              background: GREEN,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                <path d="M1.5 4.5L3.5 6.5L7.5 2.5" stroke="#0A0A0A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '11px', fontWeight: 500 }}>
              Garantia registrada com sucesso
            </span>
          </div>
          <div style={{ width: '24px', height: '1px', background: `rgba(61,255,94,0.45)` }} />
        </div>
      </div>

      {/* ── CARD CERTIFICADO ── */}
      <div style={{
        background: CARD_BG,
        borderRadius: '16px',
        overflow: 'hidden',
        border: `1px solid rgba(61,255,94,0.15)`,
        boxShadow: `0 40px 80px -20px rgba(0,0,0,0.95), 0 0 0 1px rgba(61,255,94,0.06), 0 0 50px -10px rgba(61,255,94,0.07)`,
        position: 'relative',
      }}>

        {/* Foto do relógio */}
        <div style={{ position: 'relative', height: '224px', overflow: 'hidden' }}>
          {data.watchImage
            ? <img src={data.watchImage} alt="Relógio" crossOrigin="anonymous"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            : <WatchPlaceholder />
          }
          {/* Gradient overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0) 15%, rgba(0,0,0,0.88) 100%)',
          }} />
          {/* Badge DLH */}
          <div style={{
            position: 'absolute', top: '12px', right: '12px',
            padding: '4px 12px', borderRadius: '3px',
            background: GREEN, color: '#0A0A0A',
            fontSize: '7.5px', fontWeight: 900, letterSpacing: '0.2em',
            textTransform: 'uppercase', fontFamily: "'Montserrat', sans-serif",
          }}>
            DLH
          </div>
          {/* Modelo */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 18px' }}>
            <div style={{ fontSize: '8px', color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 500, marginBottom: '3px' }}>
              Modelo
            </div>
            <div style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '17px', fontWeight: 700, color: '#fff',
              textShadow: '0 1px 8px rgba(0,0,0,0.8)', lineHeight: 1.2,
            }}>
              {data.watchModel || 'Modelo do Relógio'}
            </div>
          </div>
        </div>

        {/* Faixa verde */}
        <div style={{
          height: '3px',
          background: `linear-gradient(90deg, #1A5C28, ${GREEN} 30%, ${GREEN_LIGHT} 50%, ${GREEN} 70%, #1A5C28)`,
        }} />

        {/* Corpo do certificado */}
        <div style={{ padding: '24px 28px 20px' }}>

          {/* Título */}
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ fontSize: '8px', fontWeight: 600, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '5px' }}>
              Documento Oficial
            </div>
            <div style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '13px', fontWeight: 800,
              letterSpacing: '0.15em', textTransform: 'uppercase', color: '#ffffff',
            }}>
              Certificado de Garantia
            </div>
            <div style={{ margin: '8px auto 0', width: '44px', height: '1.5px', background: `linear-gradient(90deg, transparent, ${GREEN}, transparent)` }} />
          </div>

          {/* Bloco proprietário */}
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.07)',
            padding: '12px 14px', marginBottom: '14px',
          }}>
            <div style={{ fontSize: '7.5px', fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: '5px' }}>
              Proprietário
            </div>
            <div style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '16px', fontWeight: 700, color: '#ffffff', lineHeight: 1.2,
            }}>
              {data.clientName || 'Nome do Cliente'}
            </div>
            {data.cpf && (
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', marginTop: '4px', fontFamily: 'monospace' }}>
                CPF: {data.cpf}
              </div>
            )}
          </div>

          {/* Contato */}
          {(data.email || data.phone) && (
            <div style={{ marginBottom: '14px' }}>
              {data.email && <InfoRow label="E-mail" value={data.email} />}
              {data.phone && <InfoRow label="Celular" value={data.phone} />}
            </div>
          )}

          <GreenLine opacity={0.2} />

          {/* Dados da garantia */}
          <div style={{ margin: '14px 0' }}>
            <div style={{ fontSize: '7.5px', fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: '8px' }}>
              Dados da Garantia
            </div>
            <InfoRow label="Cód. Garantia" value={data.warrantyCode} bold />
            <InfoRow label="NF / COO" value={data.invoiceNumber} />
            <InfoRow label="Compra" value={data.purchaseDate} />
            <InfoRow label="Válido até" value={data.warrantyDate} bold />
            <InfoRow label="Prazo" value={data.extendedWarranty} />
          </div>

          <GreenLine />

          {/* Rodapé com selo */}
          <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '8px', color: 'rgba(255,255,255,0.28)', lineHeight: 1.65, margin: 0, maxWidth: '158px' }}>
                Este certificado é o documento oficial de garantia do seu relógio adquirido na Dando La Hora.
              </p>
              <p style={{ fontSize: '8px', color: 'rgba(255,255,255,0.22)', margin: '5px 0 0' }}>
                Emitido em <span style={{ fontWeight: 600, color: 'rgba(255,255,255,0.4)' }}>{today}</span>
              </p>
            </div>
            <OfficialSeal />
          </div>
        </div>

        {/* Rodapé do card */}
        <div style={{
          padding: '10px 28px',
          background: '#0f0f0f',
          borderTop: `1px solid rgba(61,255,94,0.08)`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '10px', fontWeight: 900,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            color: GREEN,
          }}>
            DANDO LA HORA
          </span>
          <span style={{ fontSize: '8px', color: 'rgba(255,255,255,0.22)', letterSpacing: '0.1em' }}>
            dandolahora.cl
          </span>
        </div>
      </div>

      {/* Linha verde base */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px',
        background: `linear-gradient(90deg, transparent, ${GREEN}55, transparent)`,
      }} />
    </div>
  )
})

ReceiptPreview.displayName = 'ReceiptPreview'

export default ReceiptPreview
