import { displayToastErrorMessages } from "./generalConfigsToast";
import { jwtDecode } from "jwt-decode";
import { ITokenPayload } from "@main/common/jwtPayload.dto";
import { dateDiffInDays, getCurrentDate } from "./time";
import sessionRoutes from "@main/api/routes/session.routes";
import Cookies from 'js-cookie'

const clearAllCookies = async () => {
    if (Object.keys(Cookies.get()).length !== 0) {
      for (const key in Cookies.get()) {
        Cookies.remove(key)
      }
    }
}

export const closeSession = async () => {
    const authToken = localStorage.getItem('Authorization');
    if(authToken){
        try {
            await sessionRoutes.logout()    
            localStorage.clear()
            clearAllCookies();
            sessionStorage.clear()
            setTimeout(() => {
                window.location.replace('/');
            },250)
        } catch (error) {
            displayToastErrorMessages('Ocurrio un error cerrando la sesion , notifique al administrador');
        }
    }
}

export const refreshTokenSession = (token: string) => {
    const currentDate = getCurrentDate();

    const payload: ITokenPayload = jwtDecode(token);

    const currentDateExp = new Date(payload.exp * 1000);
    const miliSecondsToExpire = dateDiffInDays(currentDate, currentDateExp);
    
    if(miliSecondsToExpire <= 0){
        closeSession();
    }else if(miliSecondsToExpire > 0 && miliSecondsToExpire <= (60 * 1000)){
        refreshTokenRequest()
    }else{
        setTimeout(() => {
            refreshTokenRequest()
        },miliSecondsToExpire)
    }
}

const refreshTokenRequest = () => {
    return sessionRoutes.refreshToken().then((response) => {
        localStorage.setItem('Authorization',response.data.authorization)
        refreshTokenSession(response.data.authorization);
    }).catch(err => console.log(err));
}