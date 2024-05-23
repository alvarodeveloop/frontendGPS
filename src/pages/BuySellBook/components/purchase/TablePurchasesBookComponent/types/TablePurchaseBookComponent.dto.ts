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
  typeOperation: number
  companySelector: ICompaniesStoreSlice
}

export interface ITablePurchaseBookRowComponent {
  editPurchase: (param: IPurchaseOperationsResult) => void
  deletePurchaseHandler: (record: IDeleteRecordPurchaseBook) => void
  purchase: IPurchaseOperationsResult
  index: number
  changeByPagination: boolean
  typeOperation: number
  companySelector: ICompaniesStoreSlice
}
