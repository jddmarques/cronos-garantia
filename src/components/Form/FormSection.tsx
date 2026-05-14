import React from 'react'

interface Props {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
}

const FormSection: React.FC<Props> = ({ title, icon, children }) => (
  <div className="space-y-4">
    <div className="flex items-center gap-2.5">
      <div className="w-6 h-6 rounded-md flex items-center justify-center bg-cronos-gold/10 text-cronos-gold flex-shrink-0">
        {icon}
      </div>
      <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em]">{title}</h3>
      <div className="flex-1 h-px bg-white/5" />
    </div>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{children}</div>
  </div>
)

export default FormSection
