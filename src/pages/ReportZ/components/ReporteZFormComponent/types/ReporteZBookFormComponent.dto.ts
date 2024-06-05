import { IPurchaseReportZActionReducer } from '@main/pages/ReportZ/reducers/purchaseReporteZ.reducer'

export interface IFormReporteZBook {
  id?: number
  invoice_date: string
  nro_rif: string
  razon_social: string
  quantity_invoices: number
  base: number
  alicuota: number
  tax_iva: number
  total: number
  excempt_amount: number
  iva_retained_amount: number
  iva_retained_percentage: number
  voucher: string
  type_transaction: string
  phone_provider: string
  address_provider: string
  is_special_provider: number
  isRegisteredProvider?: boolean
  igtf_base: number
  igtf_total: number
  islr_type_payment: string
  islr_payment_concept: string
  islr_base_percentage: number
  islr_tax_percentage: number
  islr_sustrahend_amount: number
  islr_is_accumulated: number
  islr_total: number
  islr_voucher: string
  islr_seniat_code: string
  alcaldia_tax_percentage: number
  alcaldia_tax_total: number
}

export interface IReporteZBookFormComponet {
  toggleDrawer: () => void
  isOpenDrawer: boolean
  dispatchInvoice: (action: IPurchaseReportZActionReducer) => void
  editInvoice: IFormReporteZBook
  typeOperation: number
}
