import { IFormReporteZBook } from '../../ReporteZFormComponent/types/ReporteZBookFormComponent.dto'
import { IPurchaseReportZActionReducer } from '@main/pages/ReportZ/reducers/purchaseReporteZ.reducer'

export interface IDrawerReporteZBook {
  isOpen: boolean
  toggleDrawer: () => void
  dispatchInvoice: (value: IPurchaseReportZActionReducer) => void
  editInvoice: IFormReporteZBook
  typeOperation: number
}
