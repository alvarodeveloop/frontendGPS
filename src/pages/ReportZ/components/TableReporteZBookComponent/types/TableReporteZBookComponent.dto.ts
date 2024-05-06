import {
  IDeleteRecordReporteZBook,
  IInitalReducerReporteZBook,
  IReporteZOperationsResult,
} from '@main/pages/ReportZ/types/ReporteZ.dto'

export interface ITableReporteZBookComponent {
  state: IInitalReducerReporteZBook
  editInvoice: (param: IReporteZOperationsResult) => void
  deleteInvoiceHandler: (record: IDeleteRecordReporteZBook) => void
  changeByPagination: boolean
  handleChangePagination: (offset: number) => void
  downloadVoucherRetainedPdf: (
    id: number,
    nroInvoice: string,
    isIva: boolean
  ) => Promise<void>
}

export interface ITableReporteZBookRowComponent {
  editInvoice: (param: IReporteZOperationsResult) => void
  deleteInvoiceHandler: (record: IDeleteRecordReporteZBook) => void
  invoice: IReporteZOperationsResult
  index: number
  changeByPagination: boolean
  downloadVoucherRetainedPdf: (
    id: number,
    nroInvoice: string,
    isIva: boolean
  ) => Promise<void>
}
