import CustomButton from '@components/Buttons/Button';
import Input from '@components/Input/Input';
import { SubmitHandler, useForm } from 'react-hook-form';
import { IFormRecover } from './types/FormRecover.dto';
import { emailValidation } from '@utils/regexValidations';
import { toastConfig } from '@utils/generalConfigsToast';
import { Col, Row } from 'react-bootstrap';
import { toast } from 'react-toastify';

const FormRecover = () => {

    const { register, handleSubmit, formState: { errors, isValid, isSubmitting } } = useForm<IFormRecover>();

    const onSubmit: SubmitHandler<IFormRecover> = (data) : void => {
        
        if(!emailValidation.test(data.email)){
            toast.error('El correo no tiene un formato correcto',toastConfig)
        }
    }

    return (
        <div className='mt-10'>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Input 
                    label='Introduce tu correo electronico'
                    name='email'
                    type='email'
                    register={register}
                    errors={errors}
                    required
                    isDark
                />
                <Row className='justify-content-center justify-content-md-start'>
                    <Col xs={10} sm={7} md={5} lg={5}>
                        <CustomButton
                            type='submit'
                            color='main'
                            text='Enviar'
                            block
                            isDisabled={isValid}
                            isLoading={isSubmitting}
                        />
                    </Col>
                </Row>
            </form>
        </div>
    )
}

export default FormRecover;
