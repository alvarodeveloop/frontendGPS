import { AxiosResponse } from "axios";
import AxiosInstance from "../axios.confg"
import { INavbarResources } from '@main/layouts/mainLayout/components/Navbar/types/Navbar.dto';

export default {
    getResource: (): Promise<AxiosResponse<INavbarResources[]>> => {
        return AxiosInstance.get(`acceso/recursos`);
    },
}