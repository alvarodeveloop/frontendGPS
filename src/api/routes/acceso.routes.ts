import AxiosInstance from "../axios.confg"
import { INavbarResources } from '@main/layouts/mainLayout/components/Navbar/types/Navbar.dto';

export default {
    getResource: () => {
        return AxiosInstance.get<INavbarResources[]>(`acceso/recursos`);
    },
}