import { useState, useMemo } from 'react'
import './css/LoginPage.scss';
import FormLogin from './components/FormLogin/FormLogin';
import CustomButton from '../../components/Buttons/Button';
import ExcelImg from '../../assets/svg/excel-file-svgrepo-com.svg';
import { Link } from 'react-router-dom';
import FormRecover from './components/FormRecover/FormRecover';
import { Row, Col } from 'react-bootstrap';


const LoginPage = () => {

  const [isLogin, setIsLogin] = useState<boolean>(true)

  const isLoginHandler = (value: boolean) => {
    setIsLogin(value);
  }

  const optionButtonStyles = useMemo(() => {

    const values = {
      firstButtonColor: 'dark',
      secondButtonColor: 'main',
    }
    
    if(isLogin){
      values.firstButtonColor = 'main'
      values.secondButtonColor = 'dark'
    }else{
      values.firstButtonColor = 'dark'
      values.secondButtonColor = 'main'
    }

    return values;
  },[isLogin])


  return (
    <>
      <div
        className="divPills"
      >
          <CustomButton 
            type='button'
            color={optionButtonStyles.firstButtonColor}
            text='Sign In'
            className={'roundedFirstButton'}
            onClick={() => isLoginHandler(true)}
          />
          <CustomButton 
            type='button'
            color={optionButtonStyles.secondButtonColor}
            text='Recover'
            className={'roundedSecondButton'}
            onClick={() => isLoginHandler(false)}
          /> 
      </div>
      <Row className='divExcelIcon'>
        <Col className=''>
          <Row>
            <Col>
              <div className='divExcelImg'>
                <img src={ExcelImg} width={50} />
              </div>
              <h3 className='font-sans text-white mt-9 mb-6 text-center text-md-left'>
                  <span className={isLogin ? 'activeText' : 'notActiveText'}>Iniciar Sesion</span> 
                  <span className='separador_texto d-none d-xl-inline'>|</span> 
                  <span className='separador_texto d-block d-xl-none'>o</span> 
                  <span className={isLogin ? 'notActiveText' : 'activeText'}>Recuperar Contrasena</span>
              </h3>
            </Col>
          </Row>
          <Row className=''>
            <Col 
              xs={{span:10, offset: 1}} 
              md={{span: 8, offset: 2}} 
              xl={{span: 8, offset: 1}} 
              xxl={{span: 6, offset: 2}}>
              {isLogin ? <FormLogin /> : <FormRecover />}
            </Col>
          </Row>
          <Row className='divLink'>
            <Col className='text-center'>
              {isLogin ? (
                  <Link to='/login/signup' className='mainText'>Si no tienes una cuenta , puedes registrarte aqui</Link> 
                ) : (
                  <span className='mainText'>Enviaremos una contrasena provisional a tu correo</span>
                )}
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  )
}

export default LoginPage;
