import { IFormReporteZBook } from '../components/ReporteZFormComponent/types/ReporteZBookFormComponent.dto'
import { REPORT_Z_ACTIONS } from '../reducers/reporteZ.actions'

export type MainTabsReporteZBook = 'compras' | 'ventas'

export interface GetReporteZOperationsResult {
  results: IReporteZOperationsResult[]
  total?: number
}

export interface IReporteZOperationsResult {
  id: number
  invoice_date: string
  rif_provider: string
  quantity_invoices: number
  begin_invoice_number: number
  until_invoice_number: number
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
  islr_seniat_code: string
  alcaldia_tax_total: number
  alcaldia_tax_percentage: number
}

export interface ICustomFiltersReporteZBook {
  offset: number
  limit: number
  until_invoice_number: number
  begin_invoice_number: number
  fromDate: string
  toDate: string
  rif_provider: string
  isFullFetched: number
  type_transaction: string
}

export interface ITotalSumReporteZBook {
  total_without_iva: number | undefined
  total_base: number | undefined
  total_iva: number | undefined
}

export interface IDeleteRecordReporteZBook {
  id: number
}

export interface IModalReporteZNotes {
  isOpen: boolean
  idInvoice: number
}

export interface IInitalReducerReporteZBook {
  data: IReporteZOperationsResult[]
  isLoading: boolean
  isOpenDrawerReporteZ: boolean
  isOpenDrawerNotesReporteZ: boolean
  shouldFetchData: boolean
  editReporteZRecord: IFormReporteZBook
  customFilters: ICustomFiltersReporteZBook
  totalReporteZ: number
  graphicResults: ITotalSumReporteZBook
  isOpenDrawerFilterReporteZ: boolean
  deleteRecord: IDeleteRecordReporteZBook
  lastMonthRecords: ILastMonthRecordsReporteZ[]
  modalNotes: IModalReporteZNotes
}

export interface IReporteZBookActionReducer {
  type: REPORT_Z_ACTIONS
  payload?: Partial<IInitalReducerReporteZBook>
}

export interface ILastMonthRecordsReporteZ {
  invoice: string
  id: number
  is_special: boolean
}
