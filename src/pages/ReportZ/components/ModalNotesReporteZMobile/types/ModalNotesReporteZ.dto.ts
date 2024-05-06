import { IModalNotes } from '@main/pages/BuySellBook/types/BuySellBook.dto'

export interface IModalNotesReporteZMobile {
  modalNotes: IModalNotes
  onCloseModal: (idInvoice: number) => void
  downloadVoucherRetainedPdfByNote: (idNote: number, creditNote: string) => void
}
