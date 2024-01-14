export interface ICompaniesSlice {
  companies: ICompanySice[]
}

export interface ICompanySice {
  razon_social: string
  periods: ICompanyPeriodSlice[]
}

export interface ICompanyPeriodSlice {
  id: number
  period: number
}

export interface ICurrentCompanySlice{
    idPeriod: number;
    razon_social: string;
    period: number;
}

export interface ICompaniesStoreSlice  extends ICompaniesSlice{
  loading: boolean;
  error: boolean;
  currentCompany: ICurrentCompanySlice
}
