import { ICustomFiltersReporteZBook } from '@main/pages/ReportZ/types/ReporteZ.dto'

export interface ITableNotesReporteZ {
  customFilters: ICustomFiltersReporteZBook
  downloadVoucherRetainedPdfByNote: (
    idInvoice: number,
    creditNote: string
  ) => void
  typeOperation: number
}
