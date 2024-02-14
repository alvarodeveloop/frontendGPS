import CustomTable from '@main/components/Table/Table'
import React, { useState } from 'react'
import { getValueDateToDisplay } from '@main/utils/time'
import { RenderTooltip } from '@main/utils/tooltip'
import CustomButton from '@main/components/Buttons/Button'
import { PencilFill, XCircle } from 'react-bootstrap-icons'
import { Col, Row } from 'react-bootstrap'
import { RowExpansibleTable } from '@main/components/Table/RowExpansibleTable'
import RenderExpansibleRowButton from '@main/components/Table/RenderExpansibleRowButton'
import { ITableSaleReportZComponent } from '../types/SaleReportZComponent.dto'
import { ICreditNotesData } from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'
import { SALE_REPORT_Z_ACTIONS } from '@main/pages/ReportZ/reducers/saleReportZ.action'

const theadOrdinaryTable = ['#','Fecha','Tipo','Empresa','Lote','Cantidad','Nro Reporte','Base','Iva','Total','']

const TableSaleReportZ: React.FC<ITableSaleReportZComponent> = ({
    editSale,
    state,
    deleteSaleHandler,
    dispatchSale
}) => {

    const [expandedRows, setExpandedRows] = useState<number[]>([]);

    const toggleRow = (index: number) => {
        const isRowExpanded = expandedRows.includes(index);
        const newExpandedRows = isRowExpanded
        ? expandedRows.filter((rowIndex) => rowIndex !== index)
        : [...expandedRows, index];

        setExpandedRows(newExpandedRows);
    };
    
    const displayModalCreditNotes = (creditNotes: ICreditNotesData[]) => {
        dispatchSale({
            type: SALE_REPORT_Z_ACTIONS.SET_CREDIT_NOTES_DISPLAY,
            payload: {
                creditNotesDisplay: creditNotes
            }
        })
    }


    const renderCreditNoteLink = (creditNotes: ICreditNotesData[]) => {
        if(creditNotes.length){
            return (
                <RenderTooltip
                    position='top' 
                    message={"Haga click para visualizarlas"}
                    trigger={['hover','focus']}
                >
                    <CustomButton 
                        color='secondary'
                        type='button'
                        text={`Notas Credito: ${creditNotes.length}`}
                        onClick={() => displayModalCreditNotes(creditNotes)}
                        size='sm'
                    />
                </RenderTooltip>
            )
        }

        return <span>Sin N/C</span>
    }

    return (
        <Row className='g-0 d-none d-lg-flex'>
            <Col>
                <CustomTable
                        theads={theadOrdinaryTable}
                >
                    {state.sales.map((sale, index: number) => (
                        <React.Fragment key={`tr-sale-${index}-${sale.report_nro}`}>
                            <tr className={sale.type_transaction === "03-Reg" ? 'anulateSale' : ''} key={`${sale.report_nro}-sale-${index}`}>
                                <td className="tdFlex">
                                    <b>{index + 1}</b>
                                    {sale.excempt_amount > 0 && (
                                        <RenderExpansibleRowButton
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
                                    {sale.razon_social}
                                </td>
                                <td>
                                    {sale.begin_invoice_number} - {sale.until_invoice_number}
                                </td>
                                <td>
                                    {sale.invoice_nro}
                                </td>
                                <td>
                                    {sale.report_nro}
                                </td>
                                <td>
                                    {sale.base}
                                </td>
                                <td>
                                    {sale.tax_iva} - {sale.alicuota}%
                                </td>
                                <td>
                                    {sale.total}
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
                                            onClick={() => deleteSaleHandler(sale.id)}
                                        />
                                    </RenderTooltip>
                                </td>
                            </tr>
                            <RowExpansibleTable
                                expanded={expandedRows.includes(index)}
                            >
                                <td className="trExpansibleStyle"></td>
                                <td className="trExpansibleStyle">Ventas Excentas de Iva: <b>{sale.excempt_amount}</b></td>
                                <td className="trExpansibleStyle">Iva Retenido (Comprador): <b>{sale.iva_retained_buyer}</b></td>
                                <td className="trExpansibleStyle">{renderCreditNoteLink(sale.creditNotes)}</td>
                                <td colSpan={7} className="trExpansibleStyle"></td>
                            </RowExpansibleTable>
                        </React.Fragment>
                    ))}
                </CustomTable>
            </Col>
        </Row>
    )
}

export default TableSaleReportZ