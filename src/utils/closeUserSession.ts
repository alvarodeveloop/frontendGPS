import AxiosInstance from "@main/api/axios.confg";
import { displayToastErrorMessages } from "./generalConfigsToast";

export default async () => {
    const authToken = localStorage.getItem('Authorization');
    if(authToken){
        try {
            await AxiosInstance.post('/session/logout');
            localStorage.clear()
            setTimeout(() => {
                window.location.replace('/');
            },250)
        } catch (error) {
            displayToastErrorMessages('Ocurrio un error cerrando la sesion , notifique al administrador');
        }
    }
    
}