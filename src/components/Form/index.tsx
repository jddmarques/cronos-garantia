import React, { useRef } from 'react'
import FormField from './FormField'
import FormSection from './FormSection'
import { CertificateFormData } from '../../types'

const inputClass =
  'w-full bg-white/5 border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-gray-600 ' +
  'focus:outline-none focus:border-cronos-gold/60 focus:bg-white/8 transition-all duration-200'

const selectClass =
  'w-full bg-white/5 border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white ' +
  'focus:outline-none focus:border-cronos-gold/60 transition-all duration-200 appearance-none'

interface Props {
  formData: CertificateFormData
  onChange: (field: keyof CertificateFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void
  onGenerateCode: () => void
  onClearImage: () => void
}

const UserIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
)

const ShieldIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
)

const WatchIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <circle cx="12" cy="12" r="7" /><polyline points="12 9 12 12 13.5 13.5" />
    <path d="M16.51 17.35l-.35 3.83a2 2 0 0 1-2 1.82H9.83a2 2 0 0 1-2-1.82l-.35-3.83m.01-10.7.35-3.83A2 2 0 0 1 9.83 1h4.35a2 2 0 0 1 2 1.82l.35 3.83" />
  </svg>
)

const CameraIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
)

const Form: React.FC<Props> = ({ formData, onChange, onImageUpload, onGenerateCode, onClearImage }) => {
  const fileRef = useRef<HTMLInputElement>(null)

  return (
    <div className="space-y-8 p-6">
      {/* Cliente */}
      <FormSection title="Cliente" icon={<UserIcon />}>
        <FormField label="Nome completo" required className="sm:col-span-2">
          <input
            className={inputClass}
            placeholder="João da Silva"
            value={formData.clientName}
            onChange={onChange('clientName')}
          />
        </FormField>

        <FormField label="CPF">
          <input
            className={inputClass}
            placeholder="000.000.000-00"
            value={formData.cpf}
            onChange={onChange('cpf')}
            inputMode="numeric"
          />
        </FormField>

        <FormField label="Celular">
          <input
            className={inputClass}
            placeholder="(85) 99999-9999"
            value={formData.phone}
            onChange={onChange('phone')}
            inputMode="tel"
          />
        </FormField>

        <FormField label="E-mail" className="sm:col-span-2">
          <input
            className={inputClass}
            placeholder="cliente@email.com"
            type="email"
            value={formData.email}
            onChange={onChange('email')}
          />
        </FormField>
      </FormSection>

      {/* Garantia */}
      <FormSection title="Garantia" icon={<ShieldIcon />}>
        <FormField label="Código de garantia" required className="sm:col-span-2">
          <div className="flex gap-2">
            <input
              className={inputClass}
              placeholder="CRN-2026-XXXXX"
              value={formData.warrantyCode}
              onChange={onChange('warrantyCode')}
            />
            <button
              type="button"
              onClick={onGenerateCode}
              className="px-3 py-2 rounded-lg bg-cronos-gold/15 border border-cronos-gold/30 text-cronos-gold text-xs font-semibold whitespace-nowrap hover:bg-cronos-gold/25 transition-colors"
              title="Gerar código automático"
            >
              Gerar
            </button>
          </div>
        </FormField>

        <FormField label="NF / COO">
          <input
            className={inputClass}
            placeholder="000000"
            value={formData.invoiceNumber}
            onChange={onChange('invoiceNumber')}
          />
        </FormField>

        <FormField label="Garantia estendida">
          <select className={selectClass} value={formData.extendedWarranty} onChange={onChange('extendedWarranty')}>
            <option value="6 meses">6 meses</option>
            <option value="12 meses">12 meses</option>
            <option value="18 meses">18 meses</option>
            <option value="24 meses">24 meses</option>
            <option value="36 meses">36 meses</option>
          </select>
        </FormField>

        <FormField label="Data da compra">
          <input
            className={inputClass}
            placeholder="DD/MM/AAAA"
            value={formData.purchaseDate}
            onChange={onChange('purchaseDate')}
            inputMode="numeric"
          />
        </FormField>

        <FormField label="Garantia até">
          <input
            className={inputClass}
            placeholder="DD/MM/AAAA"
            value={formData.warrantyDate}
            onChange={onChange('warrantyDate')}
            inputMode="numeric"
          />
        </FormField>
      </FormSection>

      {/* Produto */}
      <FormSection title="Produto" icon={<WatchIcon />}>
        <FormField label="Modelo do relógio" required className="sm:col-span-2">
          <input
            className={inputClass}
            placeholder="Cronos Elegance Pro"
            value={formData.watchModel}
            onChange={onChange('watchModel')}
          />
        </FormField>

        <FormField label="Foto do relógio" className="sm:col-span-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={onImageUpload}
          />
          {formData.watchImage ? (
            <div className="relative rounded-lg overflow-hidden border border-cronos-gold/30">
              <img
                src={formData.watchImage}
                alt="Preview"
                className="w-full h-32 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 right-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="px-2.5 py-1 rounded-md bg-black/60 border border-white/20 text-white text-[10px] font-medium backdrop-blur-sm hover:bg-black/80 transition-colors"
                >
                  Trocar
                </button>
                <button
                  type="button"
                  onClick={onClearImage}
                  className="px-2.5 py-1 rounded-md bg-red-500/70 border border-red-400/30 text-white text-[10px] font-medium backdrop-blur-sm hover:bg-red-500 transition-colors"
                >
                  Remover
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full h-24 rounded-lg border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-2 text-gray-500 hover:border-cronos-gold/40 hover:text-cronos-gold/60 transition-all duration-200 group"
            >
              <span className="group-hover:scale-110 transition-transform">
                <CameraIcon />
              </span>
              <span className="text-xs font-medium">Clique para fazer upload</span>
            </button>
          )}
        </FormField>
      </FormSection>
    </div>
  )
}

export default Form
