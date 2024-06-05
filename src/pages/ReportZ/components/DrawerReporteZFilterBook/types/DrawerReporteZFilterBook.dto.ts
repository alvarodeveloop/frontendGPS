import {
  IInitalReducerReporteZBook,
  IReporteZBookActionReducer,
} from '@main/pages/ReportZ/types/ReporteZ.dto'

export interface IDrawerReporteZFilterBook {
  toggleDrawer: () => void
  state: IInitalReducerReporteZBook
  dispatchInvoice: (action: IReporteZBookActionReducer) => void
  typeOperation: number
}

export interface IDrawerReporteZFilterFormBook {
  fromDate: string
  toDate: string
  begin_invoice_number: number
  until_invoice_number: number
  rif_provider: string
  type_transaction: string
}
