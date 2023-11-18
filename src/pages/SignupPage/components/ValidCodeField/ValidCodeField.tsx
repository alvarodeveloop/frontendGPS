import { Col, Row } from 'react-bootstrap'
import Input from '@main/components/Input/Input'
import { useForm, SubmitHandler } from 'react-hook-form'
import { IValidCodeField, IValidCodeFieldComponent } from './types/ValidCodeField.dto'
import CustomButton from '@main/components/Buttons/Button'
import './css/ValidCodeField.scss';
import registroRoutes from '@main/api/routes/registro.routes'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import { AxiosError } from 'axios'

const  ValidCodeField : React.FC<IValidCodeFieldComponent> = ({setEmailValidation}) => {


    const {register,handleSubmit, formState: { errors, isValid, isSubmitting}} = useForm<IValidCodeField>({
        mode:'onBlur'
    })

    const onSubmit : SubmitHandler<IValidCodeField> = async data => {
        try {
            await registroRoutes.sendValidCode(data.email)
            setEmailValidation(data.email)
        } catch (error) {
            displayToastErrorMessages(error as AxiosError<IErrorAxios>);
        }
    }
    
    
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <Row>
            <Col className='text-center'>
                <span className='informative_text'>Enviaremos un codigo de validacion a tu correo</span>
            </Col>
        </Row>
        <Row className='justify-content-center'>
            <Col xs={10} sm={10} md={8} lg={6}>
                <Input 
                    type='email'
                    required
                    label='Email'
                    name='email'
                    isDark
                    errors={errors}
                    register={register}
                />
            </Col>
        </Row>
        <Row className='justify-content-center marginSignInLink'>
            <Col xs={10} md={6}>
                <CustomButton 
                    text='Enviar'
                    color='main'
                    type='submit'
                    block
                    isDisabled={isValid && isSubmitting}
                    isLoading={isSubmitting}
                />
            </Col>
        </Row>
    </form>
  )
}

export default ValidCodeField;