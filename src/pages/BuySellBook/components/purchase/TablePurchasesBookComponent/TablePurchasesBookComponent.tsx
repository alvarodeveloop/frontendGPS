import CustomTable from '@main/components/Table/Table'
import React, { useState } from 'react'
import { getValueDateToDisplay } from '@main/utils/time'
import { RenderTooltip } from '@main/utils/tooltip'
import CustomButton from '@main/components/Buttons/Button'
import { PencilFill, XCircle } from 'react-bootstrap-icons'
import { ITablePurchaseBookComponent } from './types/TablePurchaseBookComponent.dto'
import './css/TablePurchaseBookComponent.scss'
import RenderExpansibleBottonPurchaseBook from '../PurchaseBookComponent/component/RenderExpansibleBottonTable'
import { RowExpansiblePurchaseBookComponent } from '../PurchaseBookComponent/component/RowExpansiblePurchaseBookComponent'
import { Col, Row } from 'react-bootstrap'

const theadOrdinaryTable = ['#','Fecha','Tipo','empresa','Factura','Nro Orden','Base','Iva','Total','']

const TablePurchasesBookComponent: React.FC<ITablePurchaseBookComponent> = ({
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
                        <React.Fragment key={`tr-purchase-${index}-${purchase.nro_invoice_purchase}`}>
                            <tr className={purchase.type_transaction === "03-Reg" ? 'anulatePurchase' : ''} key={`${purchase.nro_invoice_purchase}-purchase-${index}`}>
                                <td className="tdFlex">
                                    <b>{index + 1}</b>
                                    {purchase.purchases_without_credits_right > 0 && (
                                        <RenderExpansibleBottonPurchaseBook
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
                                    <div>{purchase.razon_social}</div>
                                    <div className='divRif'><span>{purchase.rif_provider}</span></div> 
                                </td>
                                <td>
                                    {purchase.nro_invoice_purchase}
                                </td>
                                <td>
                                    {purchase.nro_control}
                                </td>
                                <td>
                                    {purchase.base}
                                </td>
                                <td>
                                    {purchase.tax_iva} - {purchase.alicuota}%
                                </td>
                                <td>
                                    {purchase.total_purchases_with_iva}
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
                                            onClick={() => deletePurchaseHandler({
                                                id: purchase.id,
                                                nroInvoice: purchase.nro_invoice_purchase
                                            })}
                                        />
                                    </RenderTooltip>
                                </td>
                            </tr>
                            <RowExpansiblePurchaseBookComponent
                                expanded={expandedRows.includes(index)}
                            >
                                <td className="trExpansibleStyle"></td>
                                <td className="trExpansibleStyle">Compras Excentas de Iva: <b>{purchase.purchases_without_credits_right}</b></td>
                                <td colSpan={8} className="trExpansibleStyle"></td>
                            </RowExpansiblePurchaseBookComponent>
                        </React.Fragment>
                    ))}
                </CustomTable>
            </Col>
        </Row>
    )
}

export default TablePurchasesBookComponent