export interface ICompaniesSlice {
  companies: ICompanySice[]
}

export interface ICompanySice {
  razon_social: string
  contribuyente_especial: boolean
  periods: ICompanyPeriodSlice[]
}

export interface ICompanyPeriodSlice {
  id: number
  period: number
}

export interface ICurrentCompanySlice {
  idPeriod: number
  razon_social: string
  period: number
  is_special: boolean
}

export interface ICompaniesStoreSlice extends ICompaniesSlice {
  loading: boolean
  error: boolean
  currentCompany: ICurrentCompanySlice
}
