import { IProviderResult } from "@main/common/commonInterfaces";
import AxiosInstance from "../axios.confg"

export default {
    findOneProvider: (rif: string) => {
        return AxiosInstance.get<IProviderResult>(`provider/${rif}`);
    },
}