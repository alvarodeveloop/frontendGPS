import React, { useEffect, useState } from 'react'
import { getValueDateToDisplay } from '@main/utils/time'
import { ICreditNotesForm } from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import { CommonTypeTransactionsEnum } from '@main/utils/commonTypeTransactionsContaduria'
import { Dropdown, DropdownButton } from 'react-bootstrap'
import { ITableReporteZBookRowComponent } from '../types/TableReporteZBookComponent.dto'
import RenderExpansibleBottonPurchaseBook from '../../ReporteZBookComponent/component/RenderExpansibleBottonReporteZTable'
import { RowExpansibleReporteZComponent } from '../../ReporteZBookComponent/component/RowExpansibleReporteZBookComponent'
import reporteZRoutes from '@main/api/routes/reporteZ.routes'

const RowTablePurchaseBookComponent: React.FC<
  ITableReporteZBookRowComponent
> = ({
  editInvoice,
  invoice,
  index,
  changeByPagination,
  downloadVoucherRetainedPdf,
  deleteInvoiceHandler,
}) => {
  const [notes, setNotes] = useState<ICreditNotesForm[]>([])
  const [expandedRows, setExpandedRows] = useState<number[]>([])

  /**
   * useEffect para cerrar las celdas expandidas cuando la paginacion cambie
   */
  useEffect(() => {
    setExpandedRows([])
  }, [changeByPagination])

  /**
   * funcion para expandir u ocultar las celdas de la tabla
   * @param { number } index
   * @param { number } idInvoice
   * @returns { Promise<void> }
   */
  const toggleRow = async (index: number, idInvoice: number) => {
    const isRowExpanded = expandedRows.includes(index)
    const newExpandedRows = isRowExpanded
      ? expandedRows.filter((rowIndex) => rowIndex !== index)
      : [...expandedRows, index]
    try {
      if (isRowExpanded) {
        setNotes([])
      } else {
        const resultNotes = await reporteZRoutes.fetchNotesByInvoice(idInvoice)
        setNotes(resultNotes.data)
      }
    } catch (error) {
      displayToastErrorMessages(
        'Ha ocurrido un error buscando las notas de esta factura'
      )
    } finally {
      setExpandedRows(newExpandedRows)
    }
  }

  /**
   * Funcion para dar formato al renderizado de datos en las celdas de las notas en la tabla
   * @param { string | number } field
   * @returns { JSX.Element }
   */
  const renderNoteFields = (field: string | number) => {
    return (
      <div>
        <b>{field}</b>
      </div>
    )
  }

  return (
    <React.Fragment>
      <tr
        className={
          invoice.type_transaction === CommonTypeTransactionsEnum.anulada
            ? 'anulatePurchase'
            : ''
        }
        key={`${invoice.quantity_invoices}-invoice-${index}`}
      >
        <td className="tdFlex">
          <RenderExpansibleBottonPurchaseBook
            index={index}
            isOpen={expandedRows.includes(index)}
            toggleRow={() => toggleRow(index, invoice.id)}
          />
          <b>{index + 1}</b>
        </td>
        <td>{getValueDateToDisplay(invoice.invoice_date)}</td>
        <td>{invoice.type_transaction}</td>
        <td>
          <div>{invoice.razon_social}</div>
          <div className="divRif">
            <span>{invoice.rif_provider}</span>
          </div>
        </td>
        <td>{invoice.begin_invoice_number}</td>
        <td>{invoice.until_invoice_number}</td>
        <td>{invoice.quantity_invoices}</td>
        <td>{invoice.base}</td>
        <td>{invoice.tax_iva}</td>
        <td>{invoice.alicuota}%</td>
        <td>{invoice.total}</td>
        <td className="">
          <DropdownButton
            id="dropdown-basic-button"
            className="dropdownActionButton"
            title="Acciones"
          >
            <Dropdown.Item onClick={() => editInvoice(invoice)}>
              Editar
            </Dropdown.Item>
            <Dropdown.Item
              onClick={() =>
                deleteInvoiceHandler({
                  id: invoice.id,
                })
              }
            >
              Eliminar
            </Dropdown.Item>
            {invoice.voucher && (
              <Dropdown.Item
                onClick={() =>
                  downloadVoucherRetainedPdf(
                    invoice.id,
                    invoice.invoice_date,
                    true
                  )
                }
              >
                Retencion de IVA
              </Dropdown.Item>
            )}

            {invoice.islr_voucher && (
              <Dropdown.Item
                onClick={() =>
                  downloadVoucherRetainedPdf(
                    invoice.id,
                    invoice.invoice_date,
                    false
                  )
                }
              >
                Retencion de ISLR
              </Dropdown.Item>
            )}
          </DropdownButton>
        </td>
      </tr>
      <RowExpansibleReporteZComponent expanded={expandedRows.includes(index)}>
        <td className="trExpansibleStyle"></td>
        <td className="trExpansibleStyle">
          Compras Excentas de Iva: {renderNoteFields(invoice.excempt_amount)}
        </td>
        <td className="trExpansibleStyle">
          IGTF Base: {renderNoteFields(invoice.igtf_base)}
        </td>
        <td className="trExpansibleStyle">
          IGTF Total: {renderNoteFields(invoice.igtf_total)}
        </td>
        <td className="trExpansibleStyle">
          Retencion Iva: {renderNoteFields(`${invoice.iva_retained_amount}`)}
        </td>
        <td className="trExpansibleStyle">
          Porcentaje Retenido:{' '}
          {renderNoteFields(`${invoice.iva_retained_percentage}%`)}
        </td>
        <td className="trExpansibleStyle">
          Voucher: {renderNoteFields(invoice.voucher)}
        </td>
        <td className="trExpansibleStyle">
          ISLR Retenido: {renderNoteFields(invoice.islr_total)}
        </td>
        <td className="trExpansibleStyle">
          ISLR Voucher: {renderNoteFields(invoice.islr_voucher)}
        </td>
        <td className="trExpansibleStyle" colSpan={3}></td>
      </RowExpansibleReporteZComponent>
      {notes.map((note, indexNote) => (
        <RowExpansibleReporteZComponent
          expanded={expandedRows.includes(index)}
          key={`${note.credit_note}-${indexNote}-invoice`}
        >
          <td className="trExpansibleStyle">
            Nota:{' '}
            {renderNoteFields(note.typeInvoice === 0 ? 'Credito' : 'Debito')}
          </td>
          <td className="trExpansibleStyle">
            Base: {renderNoteFields(note.base)}
          </td>
          <td className="trExpansibleStyle">
            Base Exen:
            {renderNoteFields(note.base_excenta)}
          </td>
          <td className="trExpansibleStyle">
            Iva: {renderNoteFields(`${note.tax_iva}`)}
          </td>
          <td className="trExpansibleStyle">
            Alicuota: {renderNoteFields(`${note.alicuota}%`)}
          </td>
          <td className="trExpansibleStyle">
            Total:
            {renderNoteFields(note.total)}
          </td>
          {note.retained_iva > 0 ? (
            <td className="trExpansibleStyle">
              Iva Retenido:{' '}
              {renderNoteFields(
                `${note.retained_iva} - ${note.percentage_retained_iva}%`
              )}
            </td>
          ) : (
            <td className="trExpansibleStyle">
              Iva Retenido:
              {renderNoteFields(0)}
            </td>
          )}
          <td className="trExpansibleStyle">
            Voucher: {renderNoteFields(note.voucher)}
          </td>
          <td className="trExpansibleStyle">
            IGTF Base: {renderNoteFields(note.igtf_base)}
          </td>
          <td className="trExpansibleStyle">
            IGTF Total: {renderNoteFields(note.igtf_total)}
          </td>
          <td className="trExpansibleStyle">
            Transaccion: {renderNoteFields(note.type_transaction)}
          </td>
          <td className="trExpansibleStyle"></td>
        </RowExpansibleReporteZComponent>
      ))}
    </React.Fragment>
  )
}

export default RowTablePurchaseBookComponent
