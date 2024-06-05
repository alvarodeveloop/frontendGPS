import {
  IInitalReducerPurchaseBook,
  IPurchaseBookActionReducer,
} from '@main/pages/BuySellBook/types/BuySellBook.dto'

export interface IDrawerPurchaseFilterBook {
  toggleDrawer: () => void
  state: IInitalReducerPurchaseBook
  dispatchPurchase: (action: IPurchaseBookActionReducer) => void
  typeOperation: number
}

export interface IDrawerPurchaseFilterFormBook {
  fromDate: string
  toDate: string
  nroControl: string
  nroInvoice: string
  type_transaction: string
}
