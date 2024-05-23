/* eslint-disable @typescript-eslint/no-explicit-any */
import { IPurchaseOperationsResult } from '@main/pages/BuySellBook/types/BuySellBook.dto'
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'

export interface IIslrRetainedPdf {
  body: IPurchaseOperationsResult
  typeOperation: number
  companySelector: ICompaniesStoreSlice
}

export interface IBodyTableIslrRetainedPdf {
  body: IPurchaseOperationsResult
  styles: any
  baseIslr: number
}

export interface IHeaderTableIslrRetainedPdf {
  styles: any
}

export interface IIslrRetainedInformationPdf {
  firstTitle: string
  firstContent: string
  isFirstDiv?: boolean
}

export interface ITitleHeaderTableIslrRetainedPdf {
  styles: any
}

export interface ITotalTdTableIslrRetainedPdf {
  styles: any
  body: IPurchaseOperationsResult
  baseIslr: number
}
