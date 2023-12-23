import AxiosInstance from "../axios.confg"
import { ILoginForm, ILoginResponse } from "@main/pages/loginPage/components/FormLogin/types/FormLogin.dto"

export default {
    signIn: (data: ILoginForm) => {
        return AxiosInstance.post<ILoginResponse>(`/session/sign_in`,data)
    },
    refreshToken: () => {
        return AxiosInstance.post<ILoginResponse>(`/session/refresh`)
    },
    logout: () => {
        return AxiosInstance.post<ILoginResponse>(`/session/logout`)
    },
}