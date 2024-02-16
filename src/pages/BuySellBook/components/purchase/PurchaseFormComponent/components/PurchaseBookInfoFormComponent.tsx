import Input from '@main/components/Input/Input'
import { getValueDateToForms } from '@main/utils/time'
import React from 'react'
import { Col, Row } from 'react-bootstrap'
import { IPurchaseBookInfoFormComponent } from './types/PurchaseBookInfoFormComponent.dto'
import { IFormPurchaseBook } from '../types/PurchaseBookFormComponent.dto'
import SelectInput from '@main/components/SelectInput/SelectInput'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'

const PurchaseBookInfoFormComponent: React.FC<IPurchaseBookInfoFormComponent<IFormPurchaseBook>> = ({
    currentDate,
    errors,
    register,
    setTotalIvaByPurchaseWithoutCredit,
    changeBaseHandler
}) => {
  return (
    <>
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
            <Col xs={12} md={6} lg={6}>
                <Input 
                    errors={errors}
                    label='Rif'
                    name='nro_rif'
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
                    label='Nro Factura'
                    name='nro_invoice_purchase'
                    maxLength={8}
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
    </>
  )
}

export default PurchaseBookInfoFormComponent