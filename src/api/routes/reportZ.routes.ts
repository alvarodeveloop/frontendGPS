import { GetPurchaseOperationsResult } from "@main/pages/BuySellBook/types/BuySellBook.dto";
import AxiosInstance from "../axios.confg"
import { buildQueryParams } from "@main/utils/buildQueryParams";
import { ICustomFiltersPurchaseReportZ, IGetPurchaseReportZResult } from "@main/pages/ReportZ/components/PurchaseReportZComponent/types/PurchaseReportZComponent.dto";

export default {
    getPurchases: (idPeriod: number, customFilters: ICustomFiltersPurchaseReportZ) => {
        const buildParams = buildQueryParams(customFilters);
        return AxiosInstance.get<IGetPurchaseReportZResult>(`reportZ/getPurchases/${idPeriod}?${buildParams}`);
    },
    getSumPurchases: (idPeriod: number, customFilters: ICustomFiltersPurchaseReportZ) => {
        const buildParams = buildQueryParams(customFilters);
        return AxiosInstance.get<GetPurchaseOperationsResult>(`reportZ/getPurchases/totalSumados/${idPeriod}?${buildParams}`);
    }
}