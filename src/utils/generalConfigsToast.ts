import { IErrorAxios } from '@main/common/errorAxios.dto';
import { AxiosError } from 'axios';
import { type ToastOptions, toast } from 'react-toastify';

export const toastConfig: ToastOptions = {
	closeOnClick: true,
	pauseOnHover: true,
	draggable: true,
	progress: undefined,
	theme: 'colored',
	style: { textAlign: 'left' },
	position: 'top-right',
	autoClose: 4000,
	hideProgressBar: true,
};

const parseErrorMessages = (message: [] | string) : string => {
	if(typeof message === 'object'){
		let parseMessage = '';
		message.forEach((text) => {
			parseMessage+=`\n${text}`;
		})

		return parseMessage;
	}

	return message
}
export const displayToastErrorMessages = (error: AxiosError<IErrorAxios> | string) => {

	if(typeof error === 'string') return toast.error(error,toastConfig);	

	if(error.response){

		return toast.error(parseErrorMessages(error.response.data.message),toastConfig);	
	} 

	return toast.error('Ha ocurrido un error en la peticion',toastConfig);	
}

export const displayToastSuccessMessages = (message: string) => {
	toast.success(message,toastConfig);	
}

export const displayToastInfoMessages = (message: string) => {
	toast.info(message,toastConfig);	
}

export const GENERAL_TOAST_ERROR_MESSAGE = 'No se puedo realizar la acción, puede levantar un ticket si el problema persiste';