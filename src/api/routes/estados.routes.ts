import { IEstadosResult } from "@main/common/estados.dto";
import AxiosInstance from "../axios.confg"

export default {
    getEstados: (id?: number) => {
        const param = id ? `/${id}` : "";
        return AxiosInstance.get<IEstadosResult[]>(`estados${param}`);
    },
}