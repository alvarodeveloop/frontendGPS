import Input from '../../../../components/Input/Input';
import CustomButton from '../../../../components/Buttons/Button';
import { useForm, SubmitHandler } from "react-hook-form";
import { ILoginForm } from './types/FormLogin.dto';
import { Col, Row } from 'react-bootstrap';
import sessionRoutes from '@main/api/routes/session.routes';
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast';
import { AxiosError } from 'axios';
import { IErrorAxios } from '@main/common/errorAxios.dto';
import { useNavigate } from 'react-router-dom';

const FormLogin = () =>{

  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors, isValid, isSubmitting } } = useForm<ILoginForm>({
    mode: 'onBlur'
  });

  const onSubmit: SubmitHandler<ILoginForm> = async data => {
    try {
      const result = await sessionRoutes.signIn(data);
      localStorage.setItem('Authorization',result.data.authorization);
      navigate('/internal',{
        replace: true
      })
      
    } catch (error) {
      displayToastErrorMessages(error as AxiosError<IErrorAxios>);
    }
  }
  
  return (
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label='Usuario'
          name='usuario'
          type='text'
          placeholder=''
          isDark
          required
          errors={errors}
          register={register}
        />
        <Input 
          label='Contrasena'
          name='password'
          type='text'
          placeholder=''
          isDark
          required
          minLength={6}
          errors={errors}
          register={register}
        />
        <Row className='justify-content-center justify-content-md-start'>
          <Col xs={10} sm={10} md={7} lg={5}>
            <CustomButton
              color='main'
              text='Enviar'
              type='submit'
              block
              isDisabled={!isValid || isSubmitting}
              isLoading={isSubmitting}
            />
          </Col>
        </Row>
      </form>
  )
}

export default FormLogin;
