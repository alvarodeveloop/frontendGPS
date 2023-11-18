
import { ISignupForm } from "@main/pages/SignupPage/components/SignupForm/types/SignupForm.dto"
import AxiosInstance from "../axios.confg"

export default {
    sendValidCode: (email: string) => {
        return AxiosInstance.get(`registro/sendValidCode/${email}`)
    },
    checkValidCode: (email: string, code: string) => {
        return AxiosInstance.get(`registro/checkValidCode/${email}/${code}`)
    },
    signUp: (body: ISignupForm, code: string) => {
        return AxiosInstance.post(`registro/sign_up`,body, {headers: {
            validationCode: code
        }})
    },
}