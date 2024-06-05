/* eslint-disable @typescript-eslint/no-explicit-any */
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'

export interface IBookPurchasePdf {
  typeOperation: number
  companySelector: ICompaniesStoreSlice
}

export interface ITableHeaderBookPurchasePdf {
  styles: any
}
