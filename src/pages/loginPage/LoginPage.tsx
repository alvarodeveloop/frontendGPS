import { useState, useMemo } from 'react'
import styles from './css/LoginPage.module.scss';
import FormLogin from './components/FormLogin/FormLogin';
import CustomButton from '@components/Buttons/Button';
import ExcelImg from '@assets/svg/excel-file-svgrepo-com.svg';
import { Link } from 'react-router-dom';
import FormRecover from './components/FormRecover/FormRecover';
import { Row, Col } from 'react-bootstrap';
import clsx from 'clsx';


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
        className={styles.divPills}
      >
          <CustomButton 
            type='button'
            color={optionButtonStyles.firstButtonColor}
            text='Sign In'
            className={styles.roundedFirstButton}
            onClick={() => isLoginHandler(true)}
          />
          <CustomButton 
            type='button'
            color={optionButtonStyles.secondButtonColor}
            text='Recover'
            className={styles.roundedSecondButton}
            onClick={() => isLoginHandler(false)}
          /> 
      </div>
      <Row className={styles.divExcelIcon}>
        <Col className=''>
          <Row>
            <Col>
              <div className={styles.divExcelImg}>
                <img src={ExcelImg} width={50} />
              </div>
              <h3 className='font-sans text-white mt-9 mb-6 text-center text-md-left'>
                  <span className={isLogin ? 'activeText' : 'notActiveText'}>Iniciar Sesion</span> 
                  <span className={clsx([styles.separador_texto,'d-none', 'd-xl-inline'])}>|</span> 
                  <span className={clsx([styles.separador_texto,'d-block', 'd-xl-none'])}>o</span> 
                  <span className={isLogin ? styles.notActiveText : styles.activeText}>Recuperar Contrasena</span>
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
          <Row className={styles.divLink}>
            <Col className='text-center'>
              {isLogin ? (
                  <Link to='/signup' className={styles.mainText}>Si no tienes una cuenta , puedes registrarte aqui</Link> 
                ) : (
                  <span className={styles.mainText}>Enviaremos una contrasena provisional a tu correo</span>
                )}
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  )
}

export default LoginPage;
