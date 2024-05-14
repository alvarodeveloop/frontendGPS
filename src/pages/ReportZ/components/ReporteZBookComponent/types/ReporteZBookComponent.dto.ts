import { IInitalReducerReporteZBook } from '@main/pages/ReportZ/types/ReporteZ.dto'

export interface IReporteZBookDesktopComponent {
  idPeriod: number
  typeOperation: number
}

export interface ITableReporteZBookTotalComponent {
  state: IInitalReducerReporteZBook
  typeOperation: number
}
