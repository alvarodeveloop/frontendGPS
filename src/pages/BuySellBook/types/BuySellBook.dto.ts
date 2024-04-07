import { IFormPurchaseBook } from '../components/purchase/PurchaseFormComponent/types/PurchaseBookFormComponent.dto'
import { IFormSaleBook } from '../components/sale/SaleFormComponent/types/SaleBookFormComponent.dto'
import { BUY_BOOK_ACTIONS } from '../reducer/buyBook.actions'
import { SELL_BOOK_ACTIONS } from '../reducer/sellBook.actions'

export type MainTabsBuySellBook = 'compras' | 'ventas'

export interface GetPurchaseOperationsResult {
  purchases: IPurchaseOperationsResult[]
  total?: number
}

export interface GetSaleOperationsResult {
  sales: ISaleOperationsResult[]
  total?: number
}

export interface IPurchaseOperationsResult {
  id: number
  invoice_date: string
  rif_provider: string
  nro_invoice: string
  nro_control: string
  base: number
  alicuota: number
  tax_iva: number
  total: number
  excempt_amount: number
  type_transaction: string
  iva_retained_amount: number
  iva_retained_percentage: number
  igtf_base: number
  igtf_total: number
  voucher: string
  razon_social: string
  phone: string
  address: string
  is_special: boolean
  islr_base_percentage: number
  islr_is_accumulated: number
  islr_payment_concept: string
  islr_sustrahend_amount: number
  islr_tax_percentage: number
  islr_total: number
  islr_type_payment: string
  islr_voucher: string
}

export interface ISaleOperationsResult {
  id: number
  invoice_date: string
  nro_rif: string
  razon_social: string
  nro_invoice_sale: string
  nro_control: string
  base: number
  alicuota: number
  tax_iva: number
  total_sales_with_iva: number
  exempt_sales: number
  iva_retained_buyer: number
  islr_retained_buyer: number
  type_transaction: string
}

export interface ICustomFiltersPurchaseBook {
  offset: number
  limit: number
  nroInvoice: string
  nroControl: string
  fromDate: string
  toDate: string
  isFullFetched: number
  type_transaction: string
}

export interface ITotalSUmPurchaseBook {
  total_without_iva: number | undefined
  total_base: number | undefined
  total_iva: number | undefined
}

export interface IDeleteRecordPurchaseBook {
  id: number
  nroInvoice: string
}

export interface IModalNotes {
  isOpen: boolean
  idInvoice: number
}

export interface IInitalReducerPurchaseBook {
  purchases: IPurchaseOperationsResult[]
  isLoading: boolean
  isOpenDrawePurchase: boolean
  isOpenDrawerNotesPurchase: boolean
  shouldFetchPurchases: boolean
  editPurchaseRecord: IFormPurchaseBook
  customFilters: ICustomFiltersPurchaseBook
  totalPurchases: number
  graphicResults: ITotalSUmPurchaseBook
  isOpenDrawerFilterPurchase: boolean
  deleteRecord: IDeleteRecordPurchaseBook
  lastMonthRecords: ILastMonthRecords[]
  modalNotes: IModalNotes
}

export interface IInitalReducerSaleBook {
  sales: ISaleOperationsResult[]
  isLoading: boolean
  isOpenDrawerSale: boolean
  shouldFetchSales: boolean
  editSaleRecord: IFormSaleBook
  customFilters: ICustomFiltersPurchaseBook
  totalSales: number
  graphicResults: ITotalSUmPurchaseBook
  isOpenDrawerFilterSale: boolean
  deleteRecord: IDeleteRecordPurchaseBook
}

export interface IPurchaseBookActionReducer {
  type: BUY_BOOK_ACTIONS
  payload?: Partial<IInitalReducerPurchaseBook>
}

export interface ISaleBookActionReducer {
  type: SELL_BOOK_ACTIONS
  payload?: Partial<IInitalReducerSaleBook>
}

export interface ILastMonthRecords {
  invoice: string
  id: number
  is_special: boolean
}
