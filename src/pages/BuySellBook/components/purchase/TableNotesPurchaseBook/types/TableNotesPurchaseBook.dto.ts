import { ICustomFiltersPurchaseBook } from '@main/pages/BuySellBook/types/BuySellBook.dto'

export interface ITableNotesPurchaseBook {
  customFilters: ICustomFiltersPurchaseBook
  downloadVoucherRetainedPdfByNote: (
    idInvoice: number,
    creditNote: string
  ) => void
  typeOperation: number
}
