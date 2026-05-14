import React from 'react'
import { CertificateFormData } from '../../types'

interface Props {
  data: CertificateFormData
}

const GOLD = '#C9A94A'
const GOLD_LIGHT = '#E8C97A'

// ── Logo oficial Cronos Exclusivo ──────────────────────────────────────────
// Recriada como JSX inline (sem assets externos) para garantir captura
// perfeita pelo html2canvas sem nenhum problema de CORS ou fontes externas.
const ClockFace: React.FC<{ size: number }> = ({ size }) => {
  const c = size / 2
  const rim = c - 1
  const inner = rim * 0.83

  // Ponteiros na posição 10:10 (posição clássica de relojoaria)
  const hourAngle = -60 * (Math.PI / 180) // 10h = -60° a partir do 12
  const minAngle = 60 * (Math.PI / 180)   // 2min = 60° a partir do 12
  const hLen = rim * 0.50
  const mLen = rim * 0.68

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
    >
      {/* Face escura */}
      <circle cx={c} cy={c} r={rim} fill="#080808" />
      {/* Aro dourado externo */}
      <circle cx={c} cy={c} r={rim} stroke={GOLD} strokeWidth={rim * 0.065} fill="none" />
      {/* Aro interno sutil */}
      <circle cx={c} cy={c} r={inner} stroke={GOLD} strokeWidth={rim * 0.02} fill="none" opacity="0.3" />
      {/* Marcações horárias */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30) * (Math.PI / 180)
        const isMajor = i % 3 === 0
        const len = isMajor ? rim * 0.13 : rim * 0.07
        return (
          <line
            key={i}
            x1={c + Math.sin(a) * inner}
            y1={c - Math.cos(a) * inner}
            x2={c + Math.sin(a) * (inner - len)}
            y2={c - Math.cos(a) * (inner - len)}
            stroke={GOLD}
            strokeWidth={isMajor ? rim * 0.05 : rim * 0.028}
          />
        )
      })}
      {/* Ponteiro hora */}
      <line
        x1={c} y1={c}
        x2={c + Math.sin(hourAngle) * hLen}
        y2={c - Math.cos(hourAngle) * hLen}
        stroke={GOLD} strokeWidth={rim * 0.1} strokeLinecap="round"
      />
      {/* Ponteiro minuto */}
      <line
        x1={c} y1={c}
        x2={c + Math.sin(minAngle) * mLen}
        y2={c - Math.cos(minAngle) * mLen}
        stroke={GOLD} strokeWidth={rim * 0.065} strokeLinecap="round"
      />
      {/* Centro */}
      <circle cx={c} cy={c} r={rim * 0.09} fill={GOLD} />
    </svg>
  )
}

const CronosExclusivoLogo: React.FC<{ fontSize?: number }> = ({ fontSize = 50 }) => {
  const clockSize = Math.round(fontSize * 0.96)
  const textStyle: React.CSSProperties = {
    fontFamily: "'Montserrat', sans-serif",
    fontSize: `${fontSize}px`,
    fontWeight: 900,
    color: GOLD,
    lineHeight: 1,
    display: 'inline-block',
    letterSpacing: '-0.01em',
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: `${Math.round(fontSize * 0.14)}px` }}>
      {/* CRONOS com O = relógio */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1px' }}>
        <span style={textStyle}>CR</span>
        <ClockFace size={clockSize} />
        <span style={textStyle}>NOS</span>
      </div>
      {/* EXCLUSIVO */}
      <div style={{
        fontFamily: "'Montserrat', sans-serif",
        fontSize: `${Math.round(fontSize * 0.26)}px`,
        fontWeight: 500,
        color: GOLD,
        letterSpacing: `${Math.round(fontSize * 0.13)}px`,
        paddingLeft: `${Math.round(fontSize * 0.13)}px`,
        textTransform: 'uppercase',
        opacity: 0.9,
      }}>
        EXCLUSIVO
      </div>
    </div>
  )
}

// ── Componentes internos do certificado ───────────────────────────────────

const WatchPlaceholder: React.FC = () => (
  <div style={{
    position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    background: 'linear-gradient(135deg, #151515 0%, #0e0e0e 50%, #151515 100%)',
  }}>
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" opacity="0.22">
      <rect x="28" y="3" width="16" height="10" rx="2" fill={GOLD} />
      <rect x="28" y="59" width="16" height="10" rx="2" fill={GOLD} />
      <circle cx="36" cy="36" r="24" stroke={GOLD} strokeWidth="2" />
      <circle cx="36" cy="36" r="18" stroke={GOLD} strokeWidth="0.8" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
        const a = deg * Math.PI / 180
        const len = i % 3 === 0 ? 4 : 2
        return (
          <line key={deg}
            x1={36 + Math.sin(a) * 22} y1={36 - Math.cos(a) * 22}
            x2={36 + Math.sin(a) * (22 - len)} y2={36 - Math.cos(a) * (22 - len)}
            stroke={GOLD} strokeWidth={i % 3 === 0 ? 1.5 : 0.8}
          />
        )
      })}
      <line x1="36" y1="36" x2="36" y2="22" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="36" y1="36" x2="47" y2="36" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="36" cy="36" r="2.5" fill={GOLD} />
    </svg>
    <p style={{ color: '#444', fontSize: '9px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', marginTop: '12px' }}>
      Foto do relógio
    </p>
  </div>
)

const OfficialSeal: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
    <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
      <circle cx="27" cy="27" r="25" stroke={GOLD} strokeWidth="1.2" strokeDasharray="3.5 2.2" />
      <circle cx="27" cy="27" r="19" stroke={GOLD} strokeWidth="0.5" opacity="0.35" />
      <path d="M18 27L24 33L37 21" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span style={{ fontSize: '7px', fontWeight: 700, color: '#999', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
      Garantia Oficial
    </span>
  </div>
)

interface InfoRowProps { label: string; value: string; bold?: boolean }

const InfoRow: React.FC<InfoRowProps> = ({ label, value, bold }) => (
  <div style={{
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
    padding: '6px 0', borderBottom: '1px solid #f0f0f0',
  }}>
    <span style={{
      fontSize: '9px', fontWeight: 600, color: '#aaa',
      textTransform: 'uppercase', letterSpacing: '0.08em',
      minWidth: '90px', flexShrink: 0,
    }}>
      {label}
    </span>
    <span style={{
      fontSize: bold ? '11px' : '10px',
      fontWeight: bold ? 700 : 500,
      color: bold ? '#111' : '#555',
      textAlign: 'right',
      maxWidth: '160px',
      wordBreak: 'break-word',
    }}>
      {value || '—'}
    </span>
  </div>
)

const GoldLine: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => (
  <div style={{
    height: '1px',
    background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
    opacity,
    width: '100%',
  }} />
)

// ── Componente principal (forwardRef para exportação via ref) ──────────────
const ReceiptPreview = React.forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  const today = new Date().toLocaleDateString('pt-BR')

  return (
    <div
      ref={ref}
      style={{
        width: '420px',
        background: 'linear-gradient(160deg, #080808 0%, #111111 55%, #0c0c0c 100%)',
        padding: '44px 20px 52px',
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Imagem desfocada de fundo (watch uploadada) */}
      {data.watchImage && (
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.08,
          backgroundImage: `url(${data.watchImage})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'blur(36px)', transform: 'scale(1.18)',
        }} />
      )}

      {/* Glow radial decorativo */}
      <div style={{
        position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)',
        width: '320px', height: '320px',
        background: `radial-gradient(ellipse, ${GOLD}12 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Linha dourada topo */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: `linear-gradient(90deg, transparent, ${GOLD}55, transparent)`,
      }} />

      {/* ── CABEÇALHO: Logo + sucesso ── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '32px' }}>
        <CronosExclusivoLogo fontSize={46} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '22px' }}>
          <div style={{ width: '28px', height: '1px', background: `linear-gradient(90deg, transparent, ${GOLD}55)` }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
            <div style={{
              width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0,
              background: `linear-gradient(135deg, ${GOLD}, ${GOLD_LIGHT})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                <path d="M1.5 4.5L3.5 6.5L7.5 2.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span style={{ color: '#ccc', fontSize: '11px', fontWeight: 500 }}>
              Garantia registrada com sucesso
            </span>
          </div>
          <div style={{ width: '28px', height: '1px', background: `linear-gradient(90deg, ${GOLD}55, transparent)` }} />
        </div>
      </div>

      {/* ── CARD CERTIFICADO ── */}
      <div style={{
        background: '#ffffff',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: `0 40px 80px -20px rgba(0,0,0,0.88), 0 0 0 1px rgba(201,169,74,0.18)`,
        position: 'relative',
      }}>

        {/* Foto do relógio */}
        <div style={{ position: 'relative', height: '224px', overflow: 'hidden' }}>
          {data.watchImage ? (
            <img
              src={data.watchImage}
              alt="Relógio"
              crossOrigin="anonymous"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          ) : (
            <WatchPlaceholder />
          )}

          {/* Gradiente overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.04) 20%, rgba(0,0,0,0.78) 100%)',
          }} />

          {/* Badge CRONOS EXCLUSIVO */}
          <div style={{
            position: 'absolute', top: '12px', right: '12px',
            padding: '4px 10px', borderRadius: '3px',
            background: 'rgba(0,0,0,0.75)',
            border: `0.5px solid ${GOLD}75`,
            color: GOLD, fontSize: '7.5px', fontWeight: 700,
            letterSpacing: '0.28em', textTransform: 'uppercase',
            fontFamily: "'Montserrat', sans-serif",
          }}>
            CRONOS
          </div>

          {/* Modelo do relógio */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 18px' }}>
            <div style={{ fontSize: '8px', color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 500, marginBottom: '3px' }}>
              Modelo
            </div>
            <div style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '17px', fontWeight: 700, color: '#fff',
              textShadow: '0 1px 8px rgba(0,0,0,0.6)', lineHeight: 1.2,
            }}>
              {data.watchModel || 'Cronos Classic'}
            </div>
          </div>
        </div>

        {/* Faixa dourada */}
        <div style={{
          height: '3px',
          background: `linear-gradient(90deg, #5a3a05, ${GOLD} 25%, ${GOLD_LIGHT} 50%, ${GOLD} 75%, #5a3a05)`,
        }} />

        {/* Corpo do certificado */}
        <div style={{ padding: '24px 28px 20px' }}>

          {/* Título */}
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ fontSize: '8px', fontWeight: 600, color: '#bbb', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '5px' }}>
              Documento Oficial
            </div>
            <div style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '13px', fontWeight: 800,
              letterSpacing: '0.16em', textTransform: 'uppercase', color: '#1a1a1a',
            }}>
              Certificado de Garantia
            </div>
            <div style={{ margin: '8px auto 0', width: '44px', height: '1.5px', background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
          </div>

          {/* Bloco proprietário */}
          <div style={{ background: '#F8F8F6', borderRadius: '10px', padding: '12px 14px', marginBottom: '14px' }}>
            <div style={{ fontSize: '7.5px', fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: '5px' }}>
              Proprietário
            </div>
            <div style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '16px', fontWeight: 700, color: '#111', lineHeight: 1.2,
            }}>
              {data.clientName || 'Nome do Cliente'}
            </div>
            {data.cpf && (
              <div style={{ fontSize: '10px', color: '#888', marginTop: '4px', fontFamily: 'monospace' }}>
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

          <GoldLine opacity={0.22} />

          {/* Dados da garantia */}
          <div style={{ margin: '14px 0' }}>
            <div style={{ fontSize: '7.5px', fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: '8px' }}>
              Dados da Garantia
            </div>
            <InfoRow label="Cód. Garantia" value={data.warrantyCode} bold />
            <InfoRow label="NF / COO" value={data.invoiceNumber} />
            <InfoRow label="Compra" value={data.purchaseDate} />
            <InfoRow label="Válido até" value={data.warrantyDate} bold />
            <InfoRow label="Prazo" value={data.extendedWarranty} />
          </div>

          <GoldLine />

          {/* Rodapé com selo */}
          <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '8px', color: '#aaa', lineHeight: 1.65, margin: 0, maxWidth: '158px' }}>
                Este certificado é o documento oficial de garantia do seu relógio Cronos Exclusivo.
              </p>
              <p style={{ fontSize: '8px', color: '#bbb', margin: '5px 0 0' }}>
                Emitido em <span style={{ fontWeight: 600, color: '#888' }}>{today}</span>
              </p>
            </div>
            <OfficialSeal />
          </div>
        </div>

        {/* Rodapé do card */}
        <div style={{
          padding: '10px 28px',
          background: '#F2F2EE',
          borderTop: '1px solid #EBEBEB',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '11px', fontWeight: 800,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: GOLD,
          }}>
            CRONOS
          </span>
          <span style={{ fontSize: '8px', color: '#bbb', letterSpacing: '0.1em' }}>
            cronos.exclusivo
          </span>
        </div>
      </div>

      {/* Linha dourada base */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
        background: `linear-gradient(90deg, transparent, ${GOLD}40, transparent)`,
      }} />
    </div>
  )
})

ReceiptPreview.displayName = 'ReceiptPreview'

export default ReceiptPreview
