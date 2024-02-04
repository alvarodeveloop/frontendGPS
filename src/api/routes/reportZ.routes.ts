import { GetPurchaseOperationsResult } from "@main/pages/BuySellBook/types/BuySellBook.dto";
import AxiosInstance from "../axios.confg"
import { buildQueryParams } from "@main/utils/buildQueryParams";
import { ICustomFiltersPurchaseReportZ, IFormPurchaseReportZ, IGetPurchaseReportZResult } from "@main/pages/ReportZ/components/PurchaseReportZComponent/types/PurchaseReportZComponent.dto";

export default {
    getPurchases: (customFilters: ICustomFiltersPurchaseReportZ) => {
        const buildParams = buildQueryParams(customFilters);
        return AxiosInstance.get<IGetPurchaseReportZResult>(`report-z/getPurchases?${buildParams}`);
    },
    getSumPurchases: (customFilters: ICustomFiltersPurchaseReportZ) => {
        const buildParams = buildQueryParams(customFilters);
        return AxiosInstance.get<GetPurchaseOperationsResult>(`report-z/getPurchases/totalSumados?${buildParams}`);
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
}