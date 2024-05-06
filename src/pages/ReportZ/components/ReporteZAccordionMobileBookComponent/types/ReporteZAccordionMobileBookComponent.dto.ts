import {
  IDeleteRecordReporteZBook,
  IInitalReducerReporteZBook,
  IReporteZOperationsResult,
} from '@main/pages/ReportZ/types/ReporteZ.dto'

export interface IReporteZAccordionMobileBookComponent {
  state: IInitalReducerReporteZBook
  editInvoice: (param: IReporteZOperationsResult) => void
  deleteInvoiceHandler: (record: IDeleteRecordReporteZBook) => void
  handleChangePagination: (offset: number) => void
  openModalNotesHandler: (idInvoice: number) => void
}
