import { GetPurchaseOperationsResult } from "@main/pages/BuySellBook/types/BuySellBook.dto";
import AxiosInstance from "../axios.confg"
import { IFormPurchaseBook } from "@main/pages/BuySellBook/components/PurchaseFormComponent/types/PurchaseBookFormComponent.dto";

export default {
    getPurchases: (idPeriod: number) => {
        return AxiosInstance.get<GetPurchaseOperationsResult[]>(`buySellBook/getPurchases/${idPeriod}`);
    },
    storePurchase: (idPeriod: number, body: IFormPurchaseBook) => {
        return AxiosInstance.post(`buySellBook/${idPeriod}`,body);
    },

    updatePurchase: (id: number, body: IFormPurchaseBook) => {
        return AxiosInstance.patch(`buySellBook/${id}`,body);
    },
}