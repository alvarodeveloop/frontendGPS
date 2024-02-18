import CustomButton from '@main/components/Buttons/Button'
import React from 'react'
import { Accordion, Col, Row } from 'react-bootstrap'
import { PencilFill, XCircle } from 'react-bootstrap-icons'
import { IPurchaseAccordionMobileBookComponent } from './types/PurchaseAccordionMobileBookComponent.dto'
import { getValueDateToDisplay } from '@main/utils/time'
import './css/PurchaseAccordionMobileBookComponent.scss';

export const PurchaseAccordionMobileBookComponent: React.FC<IPurchaseAccordionMobileBookComponent> = ({
    editPurchase,
    state,
    deletePurchaseHandler
}) => {

    const getAccordionClass = (typeTransaction: string) => {
        if(typeTransaction === '01-Reg') return 'accordionCompany'
        return 'accordionPurchaseBookAnulated';
    }

    return (
        <Row className='justify-content-center mt-4 d-flex d-lg-none'>
            <Col xs={12}>
                <Accordion defaultActiveKey="0-purchase">
                    {state.purchases.map((purchase, index: number) => (
                        <Accordion.Item 
                            className={getAccordionClass(purchase.type_transaction)} 
                            eventKey={`${index.toString()}-purchase`} 
                            key={`${index}-${purchase.nro_invoice_purchase}`}
                        >
                            <Accordion.Header className='headerPurchaseBuySellBookAccordion'>
                                <span>Factura: {purchase.nro_invoice_purchase}</span>
                                <span>Empresa: {purchase.razon_social}</span> 
                            </Accordion.Header>
                            <Accordion.Body className='accordionCompanyBody'>
                                <Row>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Fecha</p>
                                        {getValueDateToDisplay(purchase.invoice_date)}
                                    </Col>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Tipo Transacción</p>
                                        {purchase.type_transaction}
                                    </Col>
                                </Row>
                                <Row className='mt-4'>
                                    <Col className='text-center' xs={6}>
                                        <p className='labelInfoAccordion'>Empresa</p>
                                        <div>
                                            {purchase.razon_social}
                                        </div>
                                        <div className='divRif mt-2'>
                                            <span>{purchase.rif_provider}</span>
                                        </div>
                                    </Col>
                                </Row>
                                <Row className='mt-4'>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Base</p>
                                        {purchase.base}
                                    </Col>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Iva - Alicuota</p>
                                        {purchase.tax_iva} - {purchase.alicuota}%
                                    </Col>
                                </Row>
                                <Row className='mt-4'>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Total sin derecho Iva</p>
                                        {purchase.purchases_without_credits_right}
                                    </Col>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Total con Iva</p>
                                        {purchase.total_purchases_with_iva}
                                    </Col>
                                </Row>
                                <Row className='mt-4 justify-content-center'>
                                    <Col xs={10}>
                                        <CustomButton
                                            type='button'
                                            color='secondary'
                                            text={<span>Editar <PencilFill /></span>}
                                            onClick={() => editPurchase(purchase)}
                                            block
                                        />
                                    </Col>
                                    <Col xs={10}>
                                        <CustomButton
                                            type='button'
                                            color='red'
                                            text={<span>Eliminar <XCircle /></span>}
                                            onClick={() => deletePurchaseHandler({
                                                id: purchase.id,
                                                nroInvoice: purchase.nro_invoice_purchase
                                            })}
                                            block
                                        />
                                    </Col>
                                </Row>
                            </Accordion.Body>
                        </Accordion.Item>
                    ))}
                </Accordion>
            </Col>
        </Row>
    )
}
