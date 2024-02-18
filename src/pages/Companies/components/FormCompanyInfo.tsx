import Input from '@main/components/Input/Input'
import SelectInput from '@main/components/SelectInput/SelectInput'
import React from 'react'
import { Col, Form, Row } from 'react-bootstrap'
import { ICompaniesForm, IFormCompanyInfo } from '../types/Companies.dto'
import { getCurrentDate } from '@main/utils/time'
import CustomButton from '@main/components/Buttons/Button'

const FormCompanyInfo: React.FC<IFormCompanyInfo<ICompaniesForm>> = ({
    errors,
    estados,
    handleStateChange,
    municipiosSelect,
    register,
    stepFormHandler,
    isValidPrincipalForm,
    cancelToggleDrawer,
    watch
}) => {
  return (
    <>
        <Row className=''>
            <Col xs={12} md={6} lg={6}>
                <Input 
                    errors={errors}
                    label='Razon Social'
                    name='razon_social'
                    required
                    register={register}
                    type='text'
                />
            </Col>
            <Col xs={12} md={6} lg={6}>
                <Input 
                    errors={errors}
                    label='Rif'
                    name='rif'
                    maxLength={10}
                    minLength={10}
                    required
                    register={register}
                    type='text'
                />
            </Col>
        </Row>
        <Row className=''>
            <Col xs={12} md={12}>
                <Input 
                    errors={errors}
                    label='Direccion'
                    name='direccion'
                    required
                    register={register}
                    type='text'
                />
            </Col>
        </Row>
        <Row>
            <Col xs={12} md={6} lg={6}>
                <SelectInput 
                    errors={errors}
                    label='Estado'
                    name='id_estado'
                    required
                    options={
                        estados.map(estado => ({
                            title: estado.estado,
                            value: estado.id_estado
                        }))
                    }
                    register={register}
                    onChange={handleStateChange}
                />
            </Col>
            <Col xs={12} md={6}  lg={6}>
                <SelectInput 
                    errors={errors}
                    label='Municipio'
                    name='id_municipio'
                    required
                    options={municipiosSelect ?? []}
                    register={register}
                />
            </Col>
        </Row>
        <Row className='mt-2'>
            <Col xs={12} lg={6}>
                <Input 
                    type='date'
                    errors={errors}
                    label='Fecha Impositiva'
                    register={register}
                    name='fecha_impositiva'
                    required
                    max={getCurrentDate().toDateString()}
                />
            </Col>
            <Col xs={12} lg={6}>
                <Row>
                    <Col>
                        <p className='text-center'>Tipo de Contribuyente</p>
                    </Col>
                </Row>
                <Row>
                    <Col className='text-center'>
                        <Form.Check // prettier-ignore
                            type={'radio'}
                            id={`contribuyente-radio-especial`}
                            label={`Especial`}
                            checked={!!watch('contribuyente_especial')}
                            {...register('contribuyente_especial',{required: true})}
                            value={1}
                        />
                    </Col>
                    <Col className='text-center'>
                        <Form.Check // prettier-ignore
                            type={'radio'}
                            id={`contribuyente-radio-ordinario`}
                            label={`Ordinario`}
                            checked={!!watch('contribuyente_especial')}
                            {...register('contribuyente_especial',{required: true})}
                            value={0}
                        />
                    </Col>
                </Row>
            </Col>
        </Row>
        <Row className='d-flex d-md-none justify-content-center mt-4'>
            <Col xs={10} sm={6}>
                <CustomButton 
                    type='button'
                    color='main'
                    text='Continuar'
                    block
                    isDisabled={!isValidPrincipalForm}
                    onClick={() => stepFormHandler(2)}
                />
            </Col>
            <Col xs={10} sm={6}>
                <CustomButton 
                    type='button'
                    color='secondary'
                    text='Cerrar'
                    block
                    onClick={cancelToggleDrawer}
                />
            </Col>
        </Row>
    </>
  )
}

export default FormCompanyInfo