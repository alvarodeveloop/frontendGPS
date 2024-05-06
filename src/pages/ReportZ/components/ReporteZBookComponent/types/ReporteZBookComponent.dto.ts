import { IInitalReducerReporteZBook } from '@main/pages/ReportZ/types/ReporteZ.dto'

export interface IReporteZBookDesktopComponent {
  idPeriod: number
  isPurchase: boolean
}

export interface ITableReporteZBookTotalComponent {
  state: IInitalReducerReporteZBook
  isPurchase: boolean
}
