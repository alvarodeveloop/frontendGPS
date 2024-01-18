import { GetPurchaseOperationsResult } from "@main/pages/BuySellBook/types/BuySellBook.dto";
import AxiosInstance from "../axios.confg"

export default {
    getPurchases: (idPeriod: number) => {
        return AxiosInstance.get<GetPurchaseOperationsResult[]>(`buySellBook/getPurchases/${idPeriod}`);
    },
}