import CustomButton from '@main/components/Buttons/Button'
import Input from '@main/components/Input/Input'
import React, { useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { ISettlePassword } from './types/SettlePassword.dto'
import { ISignupForm } from '../../types/SignupForm.dto'
import './css/SettlePassword.scss'
import { passwordValidationRegex } from '@main/utils/regexValidations'

const  SettlePassword: React.FunctionComponent<ISettlePassword<ISignupForm>> = ({
    errors,
    register,
    isValid,
    isSubmitting,
    watch,
    setShowPasswordSection
}) => {

    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [showPasswordRepeat, setShowPasswordRepeat] = useState<boolean>(false);

    const isAbleShowPassword = () => {
        setShowPassword(!showPassword);
    }

    const isAbleShowPasswordRepeat = () => {
        setShowPasswordRepeat(!showPasswordRepeat);
    }

    const passwordIcon = showPassword ? 'fas fa-eye-slash' : 'fas fa-eye';
    const passwordIconRepeat = showPasswordRepeat ? 'fas fa-eye-slash' : 'fas fa-eye';

  return (
    <>
        <Row className='justify-content-center'>
            <Col xs={12} sm={6}>
                <Input 
                    type={showPassword ? 'text' : 'password'}
                    required
                    label='Contrasena'
                    name='password'
                    isDark
                    pattern={passwordValidationRegex}
                    errors={errors}
                    register={register}
                    icon={passwordIcon}
                    onClickIcon={isAbleShowPassword}
                    customErrorMessage='Formato incorrecto'
                />
            </Col>
        </Row>
        <Row className='justify-content-center'>
            <Col xs={12} sm={6}>
                <Input 
                    type={showPasswordRepeat ? 'text' : 'password'}
                    required
                    label='Repita la contrasena'
                    name='repeat_password'
                    isDark
                    errors={errors}
                    register={register}
                    icon={passwordIconRepeat}
                    onClickIcon={isAbleShowPasswordRepeat}
                    pattern={passwordValidationRegex}
                    customErrorMessage='Formato incorrecto'
                    validate={(value) =>{
                        if(value.toString() !== watch('password')) return 'Las contrasenas no coinciden'
                        return undefined
                    }}
                />
            </Col>
        </Row>
        <Row className='justify-content-center'>
            <Col xs={12} sm={6} className='textPasswordInfo'>
                <p className=''>*La contrasena debe tener al menos 1 mayuscula</p>
            </Col>
        </Row>
        <Row className='justify-content-center'>
            <Col xs={12} sm={6} className='textPasswordInfo'>
                <p className=''>*La contrasena debe tener al menos 1 minuscula</p>
            </Col>
        </Row>
        <Row className='justify-content-center'>
            <Col xs={12} sm={6} className='textPasswordInfo'>
                <p className=''>*La contrasena debe tener al menos 8 caracteres de longitud</p>
            </Col>
        </Row>
        <Row className='justify-content-center'>
            <Col xs={12} sm={6} className='textPasswordInfo'>
                <p className=''>*La contrasena debe tener al menos 1 caracter especial {"(-#?!@$%&*,.()+:;<>=[_`{}|~'/^)"} </p>
            </Col>
        </Row>
        <Row className='submitButtonContainer mt-sm-0 justify-content-center'>
            <Col xs={{span:10 , offset: 1}} sm={{ span: 7, offset: 0}} md={5} lg={5}>
                <CustomButton 
                    type='submit'
                    color='main'
                    text='Enviar'
                    block
                    isDisabled={!isValid}
                    isLoading={isSubmitting}

                />
            </Col>
        </Row>
        <Row className='mt-2'>
            <Col>
                <p className='text-center' onClick={() => setShowPasswordSection(false)}>
                    <span className='noPaddingBotton textVolverDatosGenerales'>Volver a datos generales</span>
                </p>
                <p className='textPasswordInfo text-center noPaddingBotton'>o</p>
            </Col>
        </Row>
    </>
  )
}

export default SettlePassword