import {
  IDeleteRecordPurchaseBook,
  IInitalReducerPurchaseBook,
  IPurchaseOperationsResult,
} from '@main/pages/BuySellBook/types/BuySellBook.dto'

export interface IPurchaseAccordionMobileBookComponent {
  state: IInitalReducerPurchaseBook
  editPurchase: (param: IPurchaseOperationsResult) => void
  deletePurchaseHandler: (record: IDeleteRecordPurchaseBook) => void
  handleChangePagination: (offset: number) => void
  openModalNotesHandler: (idInvoice: number) => void
}
