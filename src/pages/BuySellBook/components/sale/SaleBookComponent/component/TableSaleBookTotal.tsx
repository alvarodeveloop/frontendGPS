import React from 'react'
import { Col, Row, Table } from 'react-bootstrap'
import '../../../purchase/PurchaseBookComponent/component/css/TablePurchaseBookTotal.scss';
import { ITableSaleBookTotalComponent } from '../types/SaleBookComponent.dto';

const TableSaleBookTotal: React.FC<ITableSaleBookTotalComponent> = ({state}) => {

    const renderTotalAmounts = (text:string , total: number) => (
        <Col>
            <p className='mainWordPurchaseBookMobileTotal'>{text}</p> 
            <span className='totalPurchaseBookMobileTotal'>{total}</span>
        </Col>
    )

  return (
    <>
        <Col className="d-none d-sm-block" lg={8} xl={6} md={7} sm={12}>
            <Table bordered hover>
                <thead className='customHeaderTotalTable'>
                    <tr>
                        <th colSpan={3}>Totales</th>
                    </tr>
                    <tr>
                        <th>RESUMEN</th>
                        <th>BASE IMPONIBLE</th>
                        <th>IMPUESTO</th>
                    </tr>
                </thead>
                <tbody className='text-center'>
                    <tr>
                        <td>VENTAS INTERNAS NO GRAVADAS</td>
                        <td>{state.graphicResults.total_without_iva}</td>
                        <td></td>
                    </tr>
                    <tr>
                        <td>GENERAL</td>
                        <td>{state.graphicResults.total_base}</td>
                        <td>{state.graphicResults.total_iva}</td>
                    </tr>
                    <tr>
                        <td>TOTAL DEBITO FISCAL</td>
                        <td>
                            {
                                state.graphicResults.total_without_iva
                                +
                                state.graphicResults.total_base
                            }
                        </td>
                        <td>{state.graphicResults.total_iva}</td>
                    </tr>
                </tbody>
            </Table>
        </Col>
        <Col className='d-block d-sm-none'>
            <Row className='divTotalPurchaseBookMobileTotal'>
                {renderTotalAmounts(
                    'VENTAS INTERNAS NO GRAVADA:',
                    state.graphicResults.total_without_iva
                )}
                {renderTotalAmounts(
                    'IMPUESTO:',
                    0
                )}
            </Row>
            <Row className='divTotalPurchaseBookMobileTotal'>
                {renderTotalAmounts(
                    'GENERAL:',
                    state.graphicResults.total_base
                )}
                {renderTotalAmounts(
                    'IMPUESTO:',
                    state.graphicResults.total_iva
                )}
            </Row>
            <Row className='divTotalPurchaseBookMobileTotal'>
                {renderTotalAmounts(
                    'TOTAL DEBITO FISCAL:',
                    state.graphicResults.total_without_iva
                    +
                    state.graphicResults.total_base
                )}
                {renderTotalAmounts(
                    'TOTAL IMPUESTO:',
                    state.graphicResults.total_iva
                )}
            </Row>
        </Col>
    </>
  )
}

export default TableSaleBookTotal