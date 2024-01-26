import { GetPurchaseOperationsResult, GetSaleOperationsResult, ICustomFiltersPurchaseBook, ITotalSUmPurchaseBook } from "@main/pages/BuySellBook/types/BuySellBook.dto";
import AxiosInstance from "../axios.confg"
import { buildQueryParams } from "@main/utils/buildQueryParams";
import { IFormSaleBook } from "@main/pages/BuySellBook/components/sale/SaleFormComponent/types/SaleBookFormComponent.dto";
import { IFormPurchaseBook } from "@main/pages/BuySellBook/components/purchase/PurchaseFormComponent/types/PurchaseBookFormComponent.dto";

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

    getSales: (idPeriod: number, customFilters: ICustomFiltersPurchaseBook) => {
        const copyFilters: ICustomFiltersPurchaseBook = JSON.parse(JSON.stringify(customFilters));
        const buildParams = buildQueryParams(copyFilters);
        return AxiosInstance.get<GetSaleOperationsResult>(`buySellBook/getSales/${idPeriod}?${buildParams}`);
    },
    storeSales: (idPeriod: number, body: IFormSaleBook) => {
        return AxiosInstance.post(`buySellBook/sales/${idPeriod}`,body);
    },

    updateSales: (id: number, body: IFormSaleBook) => {
        return AxiosInstance.patch(`buySellBook/sales/${id}`,body);
    },

    deleteSales: (id: number) => {
        return AxiosInstance.delete(`buySellBook/sales/${id}`);
    },

    getSumTotalSales: (id: number, customFilters: ICustomFiltersPurchaseBook) => {
        const buildParams = buildQueryParams(customFilters);
        return AxiosInstance.get<ITotalSUmPurchaseBook>(`buySellBook/getSales/totalSumados/${id}?${buildParams}`);
    },
}