import { useState, useCallback } from 'react'
import { CertificateFormData, initialFormData } from '../types'
import { maskCPF, maskPhone, maskDate } from '../utils/masks'

type MaskedKey = 'cpf' | 'phone' | 'purchaseDate' | 'warrantyDate'

const maskMap: Record<MaskedKey, (v: string) => string> = {
  cpf: maskCPF,
  phone: maskPhone,
  purchaseDate: maskDate,
  warrantyDate: maskDate,
}

export const useFormData = () => {
  const [formData, setFormData] = useState<CertificateFormData>(initialFormData)

  const handleChange = useCallback(
    (field: keyof CertificateFormData) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        let value = e.target.value
        if (field in maskMap) value = maskMap[field as MaskedKey](value)
        setFormData(prev => ({ ...prev, [field]: value }))
      },
    []
  )

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => {
      setFormData(prev => ({ ...prev, watchImage: ev.target?.result as string }))
    }
    reader.readAsDataURL(file)
  }, [])

  const generateWarrantyCode = useCallback(() => {
    const year = new Date().getFullYear()
    const rand = Math.random().toString(36).substring(2, 7).toUpperCase()
    setFormData(prev => ({ ...prev, warrantyCode: `CRN-${year}-${rand}` }))
  }, [])

  const clearImage = useCallback(() => {
    setFormData(prev => ({ ...prev, watchImage: null }))
  }, [])

  return { formData, handleChange, handleImageUpload, generateWarrantyCode, clearImage }
}
