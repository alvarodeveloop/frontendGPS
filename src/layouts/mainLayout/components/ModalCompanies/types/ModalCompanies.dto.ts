import { ICompanySice, ICurrentCompanySlice } from "@main/redux-store/companiesSlice/companies.slice.dto";

export interface IModalCompanies{
    isOpen: boolean;
    companies: ICompanySice[];
    toggleModalCompanies: () => void
    currentCompany: ICurrentCompanySlice
}