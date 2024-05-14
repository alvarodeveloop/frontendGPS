import { useReducer } from 'react'
import {
  PurchaseReportZReducer,
  ReportZInitialState,
} from '../reducers/purchaseReporteZ.reducer'
import { SaleReportZReducer } from '../reducers/saleReporteZ.reducer'

export const GetReducerReporteZ = (typeOperation: number) => {
  const reducer =
    typeOperation === 0 ? PurchaseReportZReducer : SaleReportZReducer
  return useReducer(reducer, ReportZInitialState)
}
