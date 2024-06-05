import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'

export interface IDrawerMakeBook {
  toggleDrawer: () => void
  typeOperation: number
  isOpenMakeDrawerBook: boolean
  companySelector: ICompaniesStoreSlice
}

export interface IDrawerMakeBookForm {
  year: number
  month: string
}
