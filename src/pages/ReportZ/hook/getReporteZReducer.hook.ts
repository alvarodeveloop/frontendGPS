import { useReducer } from 'react'
import {
  PurchaseReportZReducer,
  ReportZInitialState,
} from '../reducers/purchaseReporteZ.reducer'
import { SaleReportZReducer } from '../reducers/saleReporteZ.reducer'

export const GetReducerReporteZ = (isPurchase: boolean) => {
  const reducer = isPurchase ? PurchaseReportZReducer : SaleReportZReducer
  return useReducer(reducer, ReportZInitialState)
}
