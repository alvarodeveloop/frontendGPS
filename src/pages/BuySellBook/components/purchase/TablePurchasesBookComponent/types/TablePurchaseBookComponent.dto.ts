import {
  IDeleteRecordPurchaseBook,
  IInitalReducerPurchaseBook,
  IPurchaseOperationsResult,
} from '@main/pages/BuySellBook/types/BuySellBook.dto'

export interface ITablePurchaseBookComponent {
  state: IInitalReducerPurchaseBook
  editPurchase: (param: IPurchaseOperationsResult) => void
  deletePurchaseHandler: (record: IDeleteRecordPurchaseBook) => void
  changeByPagination: boolean
  handleChangePagination: (offset: number) => void
  downloadVoucherRetainedPdf: (
    id: number,
    nroInvoice: string,
    isIva: boolean
  ) => Promise<void>
}

export interface ITablePurchaseBookRowComponent {
  editPurchase: (param: IPurchaseOperationsResult) => void
  deletePurchaseHandler: (record: IDeleteRecordPurchaseBook) => void
  purchase: IPurchaseOperationsResult
  index: number
  changeByPagination: boolean
  downloadVoucherRetainedPdf: (
    id: number,
    nroInvoice: string,
    isIva: boolean
  ) => Promise<void>
}
