import { useMemo, useState } from 'react'
import SignupForm from './components/SignupForm/SignupForm';
import { Col, Row } from 'react-bootstrap';
import './css/SignupPage.scss';
import UsersIcon from '../../assets/svg/users_signup.svg';
import { Link } from 'react-router-dom';
import ValidCodeField from './components/ValidCodeField/ValidCodeField';
import CheckValidationCode from './components/CheckValidationCode/CheckValidationCode';

const SignupPage = () => {

    const [isAbleToSignUp, setIsAbleToSignUp] = useState<boolean>(false);
    const [emailValidation, setEmailValidation] = useState<string>('');
    const [validationCode, setValidationCode] = useState<string>('');

    const DisplayValidationComponent = useMemo(() => {
        if(!emailValidation) return <ValidCodeField setEmailValidation={setEmailValidation} />

        return <CheckValidationCode
                    setIsAbleToSignUp={setIsAbleToSignUp}
                    emailValidation={emailValidation}
                    setValidationCode={setValidationCode}
                />
    },[emailValidation]) 

    return (
        <Row className='mainDiv'>
            <Col xs={12}>
                <Row className='mb-1'>
                    <Col>
                        <h3 className='text-center text-white mb-4'>Registro de usuario</h3>
                        <div className='divExcelImg'>
                            <img src={UsersIcon} width={50} />
                        </div>
                    </Col>
                </Row>
                <Row>
                        {isAbleToSignUp ? (
                            <Col className='containerForm'>
                                <SignupForm email={emailValidation} validationCode={validationCode} />
                            </Col>
                        ) : (
                            <Col className='containerSignUpForm'>
                                { DisplayValidationComponent } 
                            </Col>
                        )}
                </Row>
                <Row>
                    <Col className='text-center'>
                        <Link to='/login' className='mainText'>Si ya tienes cuenta , inicia sesion aqui</Link> 
                    </Col>
                </Row>
            </Col>
        </Row>
    )
}

export default SignupPage;
