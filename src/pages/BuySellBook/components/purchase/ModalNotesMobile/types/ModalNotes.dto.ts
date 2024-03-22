import { IModalNotes } from '@main/pages/BuySellBook/types/BuySellBook.dto'

export interface IModalNotesMobile {
  modalNotes: IModalNotes
  onCloseModal: (idInvoice: number) => void
}
