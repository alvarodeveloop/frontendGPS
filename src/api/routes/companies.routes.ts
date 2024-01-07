import AxiosInstance from "../axios.confg"
import { ICompaniesForm, ICompaniesTable } from "@main/pages/Companies/types/Companies.dto";

export default {
    getCompanies: () => {
        return AxiosInstance.get<ICompaniesTable[]>(`companies`);
    },

    storeCompany: (body: ICompaniesForm) => {
        return AxiosInstance.post(`companies`,body);
    },
}