export interface CertificateFormData {
  clientName: string
  cpf: string
  email: string
  phone: string
  warrantyCode: string
  invoiceNumber: string
  purchaseDate: string
  warrantyDate: string
  extendedWarranty: string
  watchModel: string
  watchImage: string | null
}

export const initialFormData: CertificateFormData = {
  clientName: '',
  cpf: '',
  email: '',
  phone: '',
  warrantyCode: '',
  invoiceNumber: '',
  purchaseDate: '',
  warrantyDate: '',
  extendedWarranty: '12 meses',
  watchModel: '',
  watchImage: null,
}
