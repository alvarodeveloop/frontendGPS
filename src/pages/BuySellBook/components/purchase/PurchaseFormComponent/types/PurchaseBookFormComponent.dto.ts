import {
  ILastMonthRecords,
  IPurchaseBookActionReducer,
} from '@main/pages/BuySellBook/types/BuySellBook.dto'

export interface IFormPurchaseBook {
  id?: number
  invoice_date: string
  nro_rif: string
  razon_social: string
  nro_invoice_purchase: string
  nro_control: string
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
}

export interface IPurchaseBookFormComponet {
  toggleDrawer: () => void
  isOpenDrawer: boolean
  dispatchPurchase: (action: IPurchaseBookActionReducer) => void
  editPurchase: IFormPurchaseBook
  lastMonthRecords: ILastMonthRecords[]
}
