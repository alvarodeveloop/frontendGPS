import { GetPurchaseOperationsResult, ICustomFiltersPurchaseBook, ITotalSUmPurchaseBook } from "@main/pages/BuySellBook/types/BuySellBook.dto";
import AxiosInstance from "../axios.confg"
import { IFormPurchaseBook } from "@main/pages/BuySellBook/components/PurchaseFormComponent/types/PurchaseBookFormComponent.dto";
import { buildQueryParams } from "@main/utils/buildQueryParams";

export default {
    getPurchases: (idPeriod: number, customFilters: ICustomFiltersPurchaseBook) => {
        const copyFilters: ICustomFiltersPurchaseBook = JSON.parse(JSON.stringify(customFilters));
        const buildParams = buildQueryParams(copyFilters);
        return AxiosInstance.get<GetPurchaseOperationsResult>(`buySellBook/getPurchases/${idPeriod}?${buildParams}`);
    },
    storePurchase: (idPeriod: number, body: IFormPurchaseBook) => {
        return AxiosInstance.post(`buySellBook/${idPeriod}`,body);
    },

    updatePurchase: (id: number, body: IFormPurchaseBook) => {
        return AxiosInstance.patch(`buySellBook/${id}`,body);
    },

    deletePurchase: (id: number) => {
        return AxiosInstance.delete(`buySellBook/${id}`);
    },

    getSumTotalPurchase: (id: number, customFilters: ICustomFiltersPurchaseBook) => {
        const buildParams = buildQueryParams(customFilters);
        return AxiosInstance.get<ITotalSUmPurchaseBook>(`buySellBook/getPurchases/totalSumados/${id}?${buildParams}`);
    },
}