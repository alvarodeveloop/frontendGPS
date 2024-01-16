import { ICurrentCompanySlice } from "@main/redux-store/companiesSlice/companies.slice.dto";

export interface IMainFooter{
    currentCompany: ICurrentCompanySlice
    toggleModalCompanies: () => void
}