import CustomTable from '@main/components/Table/Table'
import React, { useState } from 'react'
import { getValueDateToDisplay } from '@main/utils/time'
import { RenderTooltip } from '@main/utils/tooltip'
import CustomButton from '@main/components/Buttons/Button'
import { PencilFill, XCircle } from 'react-bootstrap-icons'
import { Col, Row } from 'react-bootstrap'
import { ITablePurchaseReportZComponent } from '../types/PurchaseReportZComponent.dto'
import { RowExpansibleTable } from '@main/components/Table/RowExpansibleTable'
import RenderExpansibleRowButton from '@main/components/Table/RenderExpansibleRowButton'

const theadOrdinaryTable = ['#','Fecha','Tipo','empresa','Factura','Nro Orden','Base','Iva','Total','']

const TablePurchaseReportZ: React.FC<ITablePurchaseReportZComponent> = ({
    editPurchase,
    state,
    deletePurchaseHandler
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
                    {state.purchases.map((purchase, index: number) => (
                        <React.Fragment key={`tr-purchase-${index}-${purchase.invoice_nro_purchase}`}>
                            <tr className={purchase.type_transaction === "03-Reg" ? 'anulatePurchase' : ''} key={`${purchase.invoice_nro_purchase}-purchase-${index}`}>
                                <td className="tdFlex">
                                    <b>{index + 1}</b>
                                    {purchase.excempt_amount > 0 && (
                                        <RenderExpansibleRowButton
                                            index={index}
                                            isOpen={expandedRows.includes(index)}
                                            toggleRow={toggleRow}
                                        />
                                    )}
                                </td>
                                <td>
                                    {getValueDateToDisplay(purchase.invoice_date)}
                                </td>
                                <td>
                                    {purchase.type_transaction}
                                </td>
                                <td>
                                    {purchase.razon_social} - {purchase.nro_rif} 
                                </td>
                                <td>
                                    {purchase.invoice_nro_purchase}
                                </td>
                                <td>
                                    {purchase.nro_control_purchase}
                                </td>
                                <td>
                                    {purchase.base}
                                </td>
                                <td>
                                    {purchase.tax_iva} - {purchase.alicuota}%
                                </td>
                                <td>
                                    {purchase.total}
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
                                            onClick={() => editPurchase(purchase)}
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
                                            onClick={() => deletePurchaseHandler(purchase.id)}
                                        />
                                    </RenderTooltip>
                                </td>
                            </tr>
                            <RowExpansibleTable
                                expanded={expandedRows.includes(index)}
                            >
                                <td className="trExpansibleStyle"></td>
                                <td className="trExpansibleStyle">Compras Excentas de Iva: <b>{purchase.excempt_amount}</b></td>
                                <td colSpan={8} className="trExpansibleStyle"></td>
                            </RowExpansibleTable>
                        </React.Fragment>
                    ))}
                </CustomTable>
            </Col>
        </Row>
    )
}

export default TablePurchaseReportZ