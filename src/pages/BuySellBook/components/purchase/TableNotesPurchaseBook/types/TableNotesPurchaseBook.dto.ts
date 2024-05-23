import { ICustomFiltersPurchaseBook } from '@main/pages/BuySellBook/types/BuySellBook.dto'

export interface ITableNotesPurchaseBook {
  customFilters: ICustomFiltersPurchaseBook
  typeOperation: number
  fetchNoteDataToPdf: (idNote: number) => void
}
