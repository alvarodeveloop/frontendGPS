import CustomTable from '@main/components/Table/Table'
import React, { useState } from 'react'
import RenderExpansibleBottonPurchaseBook from '../BuyBookDesktopComponent/component/RenderExpansibleBottonTable'
import { getValueDateToDisplay } from '@main/utils/time'
import { RenderTooltip } from '@main/utils/tooltip'
import CustomButton from '@main/components/Buttons/Button'
import { PencilFill, XCircle } from 'react-bootstrap-icons'
import { ITablePurchaseBookComponent } from './types/TablePurchaseBookComponent.dto'
import { RowExpansiblePurchaseBookComponent } from '../BuyBookDesktopComponent/component/RowExpansiblePurchaseBookComponent'
import './css/TablePurchaseBookComponent.scss'

const theadOrdinaryTable = ['#','Fecha','Tipo','empresa','Factura','Nro Orden','Base','Iva','Total','']

const TablePurchasesBookComponent: React.FC<ITablePurchaseBookComponent> = ({
    editPurchase,
    state,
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
                            {purchase.razon_social} - {purchase.nro_rif} 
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
                                    onClick={() => {}}
                                />
                            </RenderTooltip>
                        </td>
                    </tr>
                    <RowExpansiblePurchaseBookComponent
                        expanded={expandedRows.includes(index)}
                    >
                        <td className="trExpansibleStyle"></td>
                        <td className="trExpansibleStyle">Compras Excentas de Iva: <b>{purchase.purchases_without_credits_right}</b></td>
                        <td colSpan={7} className="trExpansibleStyle"></td>
                    </RowExpansiblePurchaseBookComponent>
                </React.Fragment>
            ))}
        </CustomTable>
    )
}

export default TablePurchasesBookComponent