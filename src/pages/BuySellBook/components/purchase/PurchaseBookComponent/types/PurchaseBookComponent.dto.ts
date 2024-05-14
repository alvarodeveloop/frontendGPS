import { IInitalReducerPurchaseBook } from '@main/pages/BuySellBook/types/BuySellBook.dto'

export interface IPurchaseBookDesktopComponent {
  idPeriod: number
  typeOperation: number //0 compras, 1 ventas , 2 gastos
}

export interface ITablePurchaseBookTotalComponent {
  state: IInitalReducerPurchaseBook
  typeOperation: number //0 compras, 1 ventas , 2 gastos
}
