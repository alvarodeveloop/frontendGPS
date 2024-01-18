import { ICompaniesSlice } from "@main/redux-store/companiesSlice/companies.slice.dto";
import AxiosInstance from "../axios.confg"
import { ICompaniesForm, ICompanyFilters, ICompanyPeriod, IGetCompaniesResult, IRepresentantesLegal } from "@main/pages/Companies/types/Companies.dto";
import { buildQueryParams } from "@main/utils/buildQueryParams";

export default {
    getCompanies: (params: ICompanyFilters) => {
        return AxiosInstance.get<IGetCompaniesResult>(`companies?${buildQueryParams<ICompanyFilters>(params)}`);
    },

    getAllCompanies: () => {
        return AxiosInstance.get<ICompaniesSlice>(`companies/all`);
    },

    getRrll: (idCompany: number) => {
        return AxiosInstance.get<IRepresentantesLegal[]>(`companies/rrll/${idCompany}`);
    },

    getPeriodFiscal: (idCompany: number) => {
        return AxiosInstance.get<ICompanyPeriod[]>(`companies/periodFiscal/${idCompany}`);
    },

    storeCompany: (body: ICompaniesForm) => {
        return AxiosInstance.post(`companies`,body);
    },
    
    updateCompany: (body: ICompaniesForm, idCompany : number) => {
        return AxiosInstance.put(`companies/${idCompany}`,body);
    },

    removeCompany: (idCompany: number) => {
        return AxiosInstance.delete(`companies/${idCompany}`);
    }
}