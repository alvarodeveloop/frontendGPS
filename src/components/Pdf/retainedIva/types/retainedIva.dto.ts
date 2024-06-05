/* eslint-disable @typescript-eslint/no-explicit-any */
import { IPurchaseOperationsResult } from '@main/pages/BuySellBook/types/BuySellBook.dto'
//import { IReporteZOperationsResult } from '@main/pages/ReportZ/types/ReporteZ.dto'
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'

export interface IRetainedIvaPdf {
  isReportZ?: boolean
  body: IPurchaseOperationsResult
  typeOperation: number
  companySelector: ICompaniesStoreSlice
}

export interface IBodyTableIvaRetainedPdf {
  body: IPurchaseOperationsResult
  styles: any
  isReportZ?: boolean
}

export interface IHeaderTableIvaRetainedPdf {
  styles: any
}

export interface IRetainedIvaInformationPdf {
  firstTitle: string
  firstContent: string
  secondTitle: string
  secontContent: string
  isPeriodoFiscal?: boolean
  companySelector: ICompaniesStoreSlice
}

export interface ITitleHeaderTableRetainedIvaPdf {
  styles: any
}

export interface ITotalTdTableIvaRetainedPdf {
  styles: any
  body: IPurchaseOperationsResult
}
