import CustomTable from '@main/components/Table/Table'
import React, { useState } from 'react'
import { getValueDateToDisplay } from '@main/utils/time'
import { RenderTooltip } from '@main/utils/tooltip'
import CustomButton from '@main/components/Buttons/Button'
import { PencilFill, XCircle } from 'react-bootstrap-icons'
import { ITableSaleBookComponent } from './types/TableSaleBookComponent.dto'
import './css/TablePurchaseBookComponent.scss'
import { Col, Row } from 'react-bootstrap'
import RenderExpansibleBottonPurchaseBook from '../../purchase/PurchaseBookComponent/component/RenderExpansibleBottonTable'
import { RowExpansiblePurchaseBookComponent } from '../../purchase/PurchaseBookComponent/component/RowExpansiblePurchaseBookComponent'

const theadOrdinaryTable = ['#','Fecha','Tipo','empresa','Factura','Nro Orden','Base','Iva','Total','']

const TableSalesBookComponent: React.FC<ITableSaleBookComponent> = ({
    editSale,
    state,
    deleteSaleHandler
}) => {

    const [expandedRows, setExpandedRows] = useState<number[]>([]);

    const toggleRow = (index: number) => {
        const isRowExpanded = expandedRows.includes(index);
        const newExpandedRows = isRowExpanded
        ? expandedRows.filter((rowIndex) => rowIndex !== index)
        : [...expandedRows, index];

        setExpandedRows(newExpandedRows);
    };
    
    return (
        <Row className='g-0 d-none d-lg-flex'>
            <Col>
                <CustomTable
                        theads={theadOrdinaryTable}
                >
                    {state.sales.map((sale, index: number) => (
                        <React.Fragment key={`tr-purchase-${index}-${sale.nro_invoice_sale}`}>
                            <tr className={sale.type_transaction === "03-Reg" ? 'anulatePurchase' : ''} key={`${sale.nro_invoice_sale}-sale-${index}`}>
                                <td className="tdFlex">
                                    <b>{index + 1}</b>
                                    {sale.exempt_sales > 0 && (
                                        <RenderExpansibleBottonPurchaseBook
                                            index={index}
                                            isOpen={expandedRows.includes(index)}
                                            toggleRow={toggleRow}
                                        />
                                    )}
                                </td>
                                <td>
                                    {getValueDateToDisplay(sale.invoice_date)}
                                </td>
                                <td>
                                    {sale.type_transaction}
                                </td>
                                <td>
                                    {sale.razon_social} - {sale.nro_rif} 
                                </td>
                                <td>
                                    {sale.nro_invoice_sale}
                                </td>
                                <td>
                                    {sale.nro_control}
                                </td>
                                <td>
                                    {sale.base}
                                </td>
                                <td>
                                    {sale.tax_iva} - {sale.alicuota}%
                                </td>
                                <td>
                                    {sale.total_sales_with_iva}
                                </td>
                                <td className="">
                                    <RenderTooltip
                                        position='top' 
                                        message='Editar'
                                        trigger={['hover','focus']}
                                    >
                                        <CustomButton
                                            type='button'
                                            color='secondary'
                                            text={<PencilFill />}
                                            onClick={() => editSale(sale)}
                                        />
                                    </RenderTooltip>
                                    <RenderTooltip 
                                        position='top' 
                                        message='Eliminar'
                                        trigger={['hover','focus']}
                                    >
                                        <CustomButton
                                            type='button'
                                            color='red'
                                            className='actionButtonsTable'
                                            text={<XCircle />}
                                            onClick={() => deleteSaleHandler({
                                                id: sale.id,
                                                nroInvoice: sale.nro_invoice_sale
                                            })}
                                        />
                                    </RenderTooltip>
                                </td>
                            </tr>
                            <RowExpansiblePurchaseBookComponent
                                expanded={expandedRows.includes(index)}
                            >
                                <td className="trExpansibleStyle"></td>
                                <td className="trExpansibleStyle">Ventas Excentas: <b>{sale.exempt_sales}</b></td>
                                <td colSpan={7} className="trExpansibleStyle"></td>
                            </RowExpansiblePurchaseBookComponent>
                        </React.Fragment>
                    ))}
                </CustomTable>
            </Col>
        </Row>
    )
}

export default TableSalesBookComponent