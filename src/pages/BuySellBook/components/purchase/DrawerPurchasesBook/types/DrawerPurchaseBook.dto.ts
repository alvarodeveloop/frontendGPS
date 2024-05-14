import {
  ILastMonthRecords,
  IPurchaseBookActionReducer,
} from '@main/pages/BuySellBook/types/BuySellBook.dto'
import { IFormPurchaseBook } from '../../PurchaseFormComponent/types/PurchaseBookFormComponent.dto'

export interface IDrawerPurchaseBook {
  isOpen: boolean
  toggleDrawer: () => void
  dispatchPurchase: (value: IPurchaseBookActionReducer) => void
  editPurchase: IFormPurchaseBook
  lastMonthRecords: ILastMonthRecords[]
  typeOperation: number
}
