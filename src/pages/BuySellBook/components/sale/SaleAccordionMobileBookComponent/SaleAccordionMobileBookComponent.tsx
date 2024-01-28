import CustomButton from '@main/components/Buttons/Button'
import React from 'react'
import { Accordion, Col, Row } from 'react-bootstrap'
import { PencilFill, XCircle } from 'react-bootstrap-icons'
import { ISaleAccordionMobileBookComponent } from './types/SaleAccordionMobileBookComponent.dto'
import { getValueDateToDisplay } from '@main/utils/time'
import './css/SaleAccordionMobileBookComponent.scss';

export const SaleAccordionMobileBookComponent: React.FC<ISaleAccordionMobileBookComponent> = ({
    editSale,
    state,
    deleteSaleHandler
}) => {

    const getAccordionClass = (typeTransaction: string) => {
        if(typeTransaction === '01-Reg') return 'accordionCompany'
        return 'accordionPurchaseBookAnulated';
    }

    return (
        <Row className='justify-content-center mt-4 d-flex d-lg-none'>
            <Col xs={12}>
                <Accordion defaultActiveKey="0-sale">
                    {state.sales.map((sale, index: number) => (
                        <Accordion.Item 
                            className={getAccordionClass(sale.type_transaction)} 
                            eventKey={`${index.toString()}-sale`} 
                            key={`${index}-${sale.nro_invoice_sale}`}
                        >
                            <Accordion.Header className='headerSaleBuySellBookAccordion'>
                                <span className='separateHeaderTextSaleInvoiceMobile'>Factura: {sale.nro_invoice_sale}</span> 
                                <span>Empresa: {sale.razon_social}</span>
                            </Accordion.Header>
                            <Accordion.Body className='accordionCompanyBody'>
                                <Row>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Fecha</p>
                                        {getValueDateToDisplay(sale.invoice_date)}
                                    </Col>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Tipo Transacción</p>
                                        {sale.type_transaction}
                                    </Col>
                                </Row>
                                <Row className='mt-4'>
                                    <Col className='text-center' xs={6}>
                                        <p className='labelInfoAccordion'>Nro Rif</p>
                                        {sale.nro_rif}
                                    </Col>
                                </Row>
                                <Row className='mt-4'>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Islr retenido (Comprador)</p>
                                        {sale.islr_retained_buyer}
                                    </Col>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Iva retenido (Comprador)</p>
                                        {sale.iva_retained_buyer}
                                    </Col>
                                </Row>
                                <Row className='mt-4'>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Base</p>
                                        {sale.base}
                                    </Col>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Iva - Alicuota</p>
                                        {sale.tax_iva} - {sale.alicuota}%
                                    </Col>
                                </Row>
                                <Row className='mt-4'>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Ventas excentas</p>
                                        {sale.exempt_sales}
                                    </Col>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Total con Iva</p>
                                        {sale.total_sales_with_iva}
                                    </Col>
                                </Row>
                                <Row className='mt-4 justify-content-center'>
                                    <Col xs={10}>
                                        <CustomButton
                                            type='button'
                                            color='secondary'
                                            text={<span>Editar <PencilFill /></span>}
                                            onClick={() => editSale(sale)}
                                            block
                                        />
                                    </Col>
                                    <Col xs={10}>
                                        <CustomButton
                                            type='button'
                                            color='red'
                                            text={<span>Eliminar <XCircle /></span>}
                                            onClick={() => deleteSaleHandler({
                                                id: sale.id,
                                                nroInvoice: sale.nro_invoice_sale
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
