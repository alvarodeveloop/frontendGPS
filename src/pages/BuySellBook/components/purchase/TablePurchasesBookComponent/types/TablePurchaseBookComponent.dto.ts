import {
  IDeleteRecordPurchaseBook,
  IInitalReducerPurchaseBook,
  IPurchaseOperationsResult,
} from '@main/pages/BuySellBook/types/BuySellBook.dto'
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'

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
  typeOperation: number
  companySelector: ICompaniesStoreSlice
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
  typeOperation: number
  companySelector: ICompaniesStoreSlice
}
