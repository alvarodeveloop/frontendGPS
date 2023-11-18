import CustomButton from '@main/components/Buttons/Button'
import Input from '@main/components/Input/Input'
import { emailValidation } from '@main/utils/regexValidations'
import React from 'react'
import { Col, Row } from 'react-bootstrap'
import { IInfoDataComponent } from './types/InfoDataComponent.dto'
import { ISignupForm } from '../../types/SignupForm.dto'
import './css/InfoData.scss';

const  InfoDataComponent: React.FunctionComponent<IInfoDataComponent<ISignupForm>> = ({
    errors,
    register,
    setShowPasswordSection
}) => {
    return (
        <>
            <Row>
                <Col xs={12} sm={6}>
                    <Input 
                        type='number'
                        required
                        label='Cedula'
                        name='cedula'
                        minLength={7}
                        maxLength={8}
                        isDark
                        errors={errors}
                        register={register}
                    />
                </Col>
            </Row>
            <Row>
                <Col xs={12} sm={6}>
                    <Input 
                        type='text'
                        required
                        label='Primer Nombre'
                        name='firstName'
                        isDark
                        errors={errors}
                        register={register}
                    />
                </Col>
                <Col xs={12} sm={6}>
                    <Input 
                        type='text'
                        label='Segundo Nombre'
                        name='middleName'
                        isDark
                        errors={errors}
                        register={register}
                    />
                </Col>
            </Row>
            <Row>
                <Col xs={12} sm={6}>
                    <Input 
                        type='text'
                        required
                        label='Primer Apellido'
                        name='lastName'
                        errors={errors}
                        isDark
                        register={register}
                    />
                </Col>
                <Col xs={12} sm={6}>
                    <Input 
                        type='text'
                        label='Segundo Apellido'
                        name='secondLastName'
                        errors={errors}
                        isDark
                        register={register}
                    />
                </Col>
            </Row>
            <Row>
                <Col xs={12} sm={6}>
                    <Input 
                        type='text'
                        label='Telefono'
                        name='phone'
                        minLength={11}
                        maxLength={11}
                        isDark
                        errors={errors}
                        register={register}
                    />
                </Col>
                <Col xs={12} sm={6}>
                    <Input 
                        type='email'
                        required
                        label='Email'
                        name='email'
                        isDark
                        errors={errors}
                        pattern={emailValidation}
                        customErrorMessage='No ha ingresado un email valido'
                        register={register}
                    />
                </Col>
            </Row>
            <Row className='mt-4 mt-sm-0 marginSignInButton'>
                <Col xs={{span:10 , offset: 1}} sm={{ span: 5, offset: 0}} lg={5}>
                    <CustomButton 
                        type='button'
                        color='main'
                        text='Continuar'
                        block
                        onClick={() => setShowPasswordSection(true)}
                    />
                </Col>
            </Row>
        </>
    )
}

export default InfoDataComponent