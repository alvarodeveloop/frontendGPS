import { IInitalReducerPurchaseBook } from '@main/pages/BuySellBook/types/BuySellBook.dto'

export interface IPurchaseBookDesktopComponent {
  idPeriod: number
  isPurchase: boolean
}

export interface ITablePurchaseBookTotalComponent {
  state: IInitalReducerPurchaseBook
  isPurchase: boolean
}
