import CustomButton from '@main/components/Buttons/Button';
import React from 'react'
import { Col } from 'react-bootstrap';
import { IResendCodeValidation } from './types/ResendCodeValidation.dto';
import registroRoutes from '@main/api/routes/registro.routes';
import { displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast';
import { AxiosError } from 'axios';
import { IErrorAxios } from '@main/common/errorAxios.dto';

const ResendCodeValidation : React.FunctionComponent<IResendCodeValidation> = ({email, setIsAbleToSendCode}) => {

    const resendCodeValidation = async () => {
        try {
            await registroRoutes.sendValidCode(email);
            displayToastSuccessMessages('Se ha reenviado el codigo a su correo con exito')
            setIsAbleToSendCode(false)
        } catch (error) {
            displayToastErrorMessages(error as AxiosError<IErrorAxios>);
        }
    }

  return (
    <Col xs={10} md={6}>
        <CustomButton 
            type='button'
            text='Re-enviar codigo'
            color='yellow'
            block
            onClick={resendCodeValidation}
        />
    </Col>
  )
}

export default ResendCodeValidation;
