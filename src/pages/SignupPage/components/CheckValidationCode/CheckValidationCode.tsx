import { useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import Input from '@main/components/Input/Input'
import { useForm, SubmitHandler } from 'react-hook-form'
import CustomButton from '@main/components/Buttons/Button'
import '../ValidCodeField/css/ValidCodeField.scss';
import { ICheckValidationCode, IValidationCheckCode } from './types/CheckValidationCode.dto';
import registroRoutes from '@main/api/routes/registro.routes';
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast';
import { IErrorAxios } from '@main/common/errorAxios.dto';
import { AxiosError } from 'axios';
import AdviceSendCode from './components/AdviceSendCode/AdviceSendCode'
import ResendCodeValidation from './components/ResendCodeValidation/ResendCodeValidation'

const  CheckValidationCode : React.FC<ICheckValidationCode> = ({setIsAbleToSignUp, emailValidation, setValidationCode}) => {

    const [isAbleToSendCode, setIsAbleToSendCode] = useState<boolean>(false);

    const {register,handleSubmit, formState: { errors, isValid, isSubmitting}} = useForm<IValidationCheckCode>({
        mode:'onBlur'
    })

    const onSubmit : SubmitHandler<IValidationCheckCode> = async data => {
        try {
            await registroRoutes.checkValidCode(emailValidation,data.code);
            setIsAbleToSignUp(true);
            setValidationCode(data.code);
        } catch (error: unknown) {
            displayToastErrorMessages(error as AxiosError<IErrorAxios>);
        }
    }
    
    
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <Row>
            <Col className='text-center'>
                <span className='informative_text'>Introduzca su codigo de validacion</span>
            </Col>
        </Row>
        <Row className='justify-content-center'>
            <Col xs={10} sm={10} md={8} lg={6}>
                <Input 
                    type='text'
                    required
                    label='Codigo'
                    name='code'
                    isDark
                    minLength={7}
                    maxLength={7}
                    errors={errors}
                    register={register}
                />
            </Col>
        </Row>
        <Row className='justify-content-center'>
            <Col xs={10} md={6}>
                <CustomButton 
                    text='Enviar'
                    color='main'
                    type='submit'
                    block
                    isDisabled={!isValid}
                    isLoading={isSubmitting}
                />
            </Col>
        </Row>
        <Row className='mt-2 justify-content-center'>
                {isAbleToSendCode ? (
                    <ResendCodeValidation email={emailValidation} setIsAbleToSendCode={setIsAbleToSendCode} />
                ) : (
                    <AdviceSendCode setIsAbleToSendCode={setIsAbleToSendCode} />
                )}
                <p className='textPasswordInfo text-center noPaddingBotton'>o</p>
        </Row>
    </form>
  )
}

export default CheckValidationCode;