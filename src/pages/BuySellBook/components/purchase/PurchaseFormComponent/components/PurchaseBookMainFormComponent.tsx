import Input from '@main/components/Input/Input'
import { getValueDateToForms } from '@main/utils/time'
import React from 'react'
import { Accordion, Col, Form, Row } from 'react-bootstrap'
import { PurchaseBookMainFormComponent } from './types/PurchaseBookMainFormComponent.dto'
import { IFormPurchaseBook } from '../types/PurchaseBookFormComponent.dto'
import SelectInput from '@main/components/SelectInput/SelectInput'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'

const PurchaseBookMainFormComponent: React.FC<PurchaseBookMainFormComponent<IFormPurchaseBook>> = ({
    currentDate,
    errors,
    register,
    setTotalIvaByPurchaseWithoutCredit,
    changeBaseHandler,
    readonlyProviderFields,
    watchIsSpecial
}) => {
  return (
    <>
        <Accordion defaultActiveKey="0">
            <Accordion.Item className='accordionCompany' eventKey="0">
                <Accordion.Header className='headerCompanyAccordion'>
                    Datos del proveedor
                </Accordion.Header>
                <Accordion.Body className='accordionCompanyBody'>
                    <Row className=''>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Rif'
                                name='nro_rif'
                                minLength={10}
                                maxLength={10}
                                required
                                register={register}
                                type='text'
                            />
                        </Col>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Razon Social'
                                name='razon_social'
                                required
                                readonly={readonlyProviderFields}
                                register={register}
                                type='text'
                            />
                        </Col>
                    </Row>
                    <Row className=''>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Telefono'
                                name='phone_provider'
                                maxLength={11}
                                required
                                readonly={readonlyProviderFields}
                                register={register}
                                type='text'
                            />
                        </Col>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Dirección'
                                name='address_provider'
                                required
                                readonly={readonlyProviderFields}
                                register={register}
                                type='text'
                            />
                        </Col>
                    </Row>
                    <Row>
                        <Col xs={12} md={6}>
                            <p className='text-center'>Tipo de Contribuyente</p>
                        </Col>
                    </Row>
                    <Row>
                        <Col xs={6} md={3} className='text-center'>
                            <Form.Check // prettier-ignore
                                type={'radio'}
                                id={`contribuyente-radio-especial`}
                                label={`Especial`}
                                checked={+watchIsSpecial === 1}
                                {...register('is_special_provider',{required: true, disabled: readonlyProviderFields})}
                                value={1}
                            />
                        </Col>
                        <Col xs={6} md={3} className='text-center'>
                            <Form.Check // prettier-ignore
                                type={'radio'}
                                id={`contribuyente-radio-ordinario`}
                                label={`Ordinario`}
                                checked={+watchIsSpecial === 0}
                                {...register('is_special_provider',{required: true, disabled: readonlyProviderFields})}
                                value={0}
                            />
                        </Col>
                    </Row>
                </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item className='accordionCompany' eventKey="1">
                <Accordion.Header className='headerCompanyAccordion'>
                    Datos de la compra
                </Accordion.Header>
                <Accordion.Body className='accordionCompanyBody'>
                    <Row className=''>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Fecha Factura'
                                name='invoice_date'
                                required
                                register={register}
                                type='date'
                                max={getValueDateToForms(currentDate)}
                            />
                        </Col>
                    </Row>
                    <Row>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Nro Factura'
                                name='nro_invoice_purchase'
                                maxLength={20}
                                required
                                register={register}
                                type='text'
                            />
                        </Col>
                    </Row>
                    <Row className=''>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Nro Control'
                                name='nro_control'
                                required
                                register={register}
                                type='text'
                                maxLength={11}
                            />
                        </Col>
                        <Col xs={12} md={6} lg={6}>
                            <SelectInput
                                errors={errors}
                                register={register}
                                label='Tipo Transacción'
                                name='type_transaction'
                                required
                                options={commonTypeTransactions.map(type => ({
                                    title: type,
                                    value: type
                                }))}
                            />
                        </Col>
                    </Row>
                    <Row className=''>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Base'
                                name='base'
                                required
                                register={register}
                                type='number'
                                min={0}
                                step='0.01'
                                onChange={changeBaseHandler}
                            />
                        </Col>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Compras sin derecho a Crédito'
                                name='purchases_without_credits_right'
                                step='0.01'
                                register={register}
                                type='number'
                                min={0}
                                required
                                onChange={setTotalIvaByPurchaseWithoutCredit}
                            />
                        </Col>
                    </Row>
                    <Row className=''>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Alicuota'
                                name='alicuota'
                                required
                                register={register}
                                type='number'
                                readonly
                            />
                        </Col>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Impuesto Iva'
                                name='tax_iva'
                                required
                                register={register}
                                type='number'
                                readonly
                            />
                        </Col>
                    </Row>
                    <Row className=''>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Total con Iva'
                                name='total_purchases_with_iva'
                                required
                                register={register}
                                type='number'
                                readonly
                            />
                        </Col>
                    </Row>
                </Accordion.Body>
            </Accordion.Item>    
        </Accordion>
    </>
  )
}

export default PurchaseBookMainFormComponent