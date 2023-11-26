import AxiosInstance from "../axios.confg"
import { ILoginForm, ILoginResponse } from "@main/pages/loginPage/components/FormLogin/types/FormLogin.dto"

export default {
    signIn: (data: ILoginForm) => {
        return AxiosInstance.post<ILoginResponse>(`/login/sign_in`,data)
    },
}