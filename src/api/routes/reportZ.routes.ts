import AxiosInstance from "../axios.confg"
import { buildQueryParams } from "@main/utils/buildQueryParams";
import { ICustomFiltersPurchaseReportZ, IFormPurchaseReportZ, IGetPurchaseReportZResult } from "@main/pages/ReportZ/components/PurchaseReportZComponent/types/PurchaseReportZComponent.dto";
import { ITotalGraphicResults } from "@main/common/commonInterfaces";
import { ICustomFiltersSaleReportZ, IFormSaleReportZ, IGetSaleReportZResult } from "@main/pages/ReportZ/components/SalesReportZComponent/types/SaleReportZComponent.dto";

export default {
    getPurchases: (customFilters: ICustomFiltersPurchaseReportZ) => {
        const buildParams = buildQueryParams(customFilters);
        return AxiosInstance.get<IGetPurchaseReportZResult>(`report-z/getPurchases?${buildParams}`);
    },
    getSumPurchases: (customFilters: ICustomFiltersPurchaseReportZ) => {
        const buildParams = buildQueryParams(customFilters);
        return AxiosInstance.get<ITotalGraphicResults>(`report-z/getPurchases/totalSumados?${buildParams}`);
    },
    storePurchase: (body: IFormPurchaseReportZ) => {
        return AxiosInstance.post(`report-z/storePurchase`,body);
    },

    updatePurchase: (id: number, body: IFormPurchaseReportZ) => {
        return AxiosInstance.patch(`report-z/updatePurchase/${id}`,body);
    },
    deletePurchase: (id: number) => {
        return AxiosInstance.delete(`report-z/deletePurchase/${id}`);
    },
    getSales: (customFilters: ICustomFiltersSaleReportZ) => {
        const buildParams = buildQueryParams(customFilters);
        return AxiosInstance.get<IGetSaleReportZResult>(`report-z/getSales?${buildParams}`);
    },
    getSumSales: (customFilters: ICustomFiltersSaleReportZ) => {
        const buildParams = buildQueryParams(customFilters);
        return AxiosInstance.get<ITotalGraphicResults>(`report-z/getSales/totalSumados?${buildParams}`);
    },
    storeSale: (body: IFormSaleReportZ) => {
        return AxiosInstance.post(`report-z/storeSale`,body);
    },

    updateSale: (id: number, body: IFormSaleReportZ) => {
        return AxiosInstance.patch(`report-z/updateSale/${id}`,body);
    },
    deleteSale: (id: number) => {
        return AxiosInstance.delete(`report-z/deleteSale/${id}`);
    },
}