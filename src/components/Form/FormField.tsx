import React from 'react'

interface Props {
  label: string
  required?: boolean
  children: React.ReactNode
  className?: string
}

const FormField: React.FC<Props> = ({ label, required, children, className = '' }) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-[0.12em]">
      {label}
      {required && <span className="text-cronos-gold ml-0.5">*</span>}
    </label>
    {children}
  </div>
)

export default FormField
