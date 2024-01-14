import { ICompanySice, ICurrentCompanySlice } from "@main/redux-store/companiesSlice/companies.slice.dto";

export interface IMainFooter{
    companies: ICompanySice[],
    currentCompany: ICurrentCompanySlice
}