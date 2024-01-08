import AxiosInstance from "../axios.confg"
import { ICompaniesForm, ICompanyFilters, IGetCompaniesResult } from "@main/pages/Companies/types/Companies.dto";

export default {
    getCompanies: (params: ICompanyFilters) => {
        return AxiosInstance.get<IGetCompaniesResult>(`companies?${buildQueryFilters(params)}`);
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

const buildQueryFilters = (params: ICompanyFilters) => {
    let queryString = '';
    console.log(params,'AQUI MENOR');
    
    Object.keys(params).forEach((key) => {
        queryString+=`${key}=${params[key as keyof ICompanyFilters]}&`
    });
    
    return queryString.substring(0, queryString.length - 1);
}