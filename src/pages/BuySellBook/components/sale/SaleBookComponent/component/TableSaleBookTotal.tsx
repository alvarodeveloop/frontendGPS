import React from 'react'
import { Col, Row, Table } from 'react-bootstrap'
import { ITableSaleBookTotalComponent } from '../types/SaleBookComponent.dto';

const TableSaleBookTotal: React.FC<ITableSaleBookTotalComponent> = ({state}) => {

    const renderTotalAmounts = (text:string , total: number | undefined) => (
        <Col>
            <p className='mainWordMobileTotal'>{text}</p> 
            <span className='totalMobileTotalTable'>{total}</span>
        </Col>
    )

    const calculateAddedTotal = (num1: number | undefined, number2: number | undefined) => {
        if(num1 !== undefined && number2 !== undefined) return num1 + number2;
        return undefined
    }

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
                                calculateAddedTotal(
                                    state.graphicResults.total_without_iva,
                                    state.graphicResults.total_base
                                )
                            }
                        </td>
                        <td>{state.graphicResults.total_iva}</td>
                    </tr>
                </tbody>
            </Table>
        </Col>
        <Col className='d-block d-sm-none'>
            <Row className='divTotalTableTotalMobile'>
                {renderTotalAmounts(
                    'VENTAS INTERNAS NO GRAVADA:',
                    state.graphicResults.total_without_iva
                )}
                {renderTotalAmounts(
                    'IMPUESTO:',
                    0
                )}
            </Row>
            <Row className='divTotalTableTotalMobile'>
                {renderTotalAmounts(
                    'GENERAL:',
                    state.graphicResults.total_base
                )}
                {renderTotalAmounts(
                    'IMPUESTO:',
                    state.graphicResults.total_iva
                )}
            </Row>
            <Row className='divTotalTableTotalMobile'>
                {renderTotalAmounts(
                    'TOTAL DEBITO FISCAL:',
                    calculateAddedTotal(
                        state.graphicResults.total_without_iva,
                        state.graphicResults.total_base
                    )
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