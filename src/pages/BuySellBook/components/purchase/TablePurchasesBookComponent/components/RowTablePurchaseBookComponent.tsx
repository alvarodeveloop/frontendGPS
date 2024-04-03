import React, { useEffect, useState } from 'react'
import RenderExpansibleBottonPurchaseBook from '../../PurchaseBookComponent/component/RenderExpansibleBottonTable'
import { ITablePurchaseBookRowComponent } from '../types/TablePurchaseBookComponent.dto'
import { getValueDateToDisplay } from '@main/utils/time'
import { RenderTooltip } from '@main/utils/tooltip'
import CustomButton from '@main/components/Buttons/Button'
import { PencilFill, XCircle } from 'react-bootstrap-icons'
import { RowExpansiblePurchaseBookComponent } from '../../PurchaseBookComponent/component/RowExpansiblePurchaseBookComponent'
import { ICreditNotesForm } from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'
import buySellBookRoutes from '@main/api/routes/buySellBook.routes'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import { CommonTypeTransactionsEnum } from '@main/utils/commonTypeTransactionsContaduria'

const RowTablePurchaseBookComponent: React.FC<
  ITablePurchaseBookRowComponent
> = ({
  deletePurchaseHandler,
  editPurchase,
  purchase,
  index,
  changeByPagination,
}) => {
  const [notes, setNotes] = useState<ICreditNotesForm[]>([])
  const [expandedRows, setExpandedRows] = useState<number[]>([])

  useEffect(() => {
    setExpandedRows([])
  }, [changeByPagination])

  const toggleRow = async (index: number, idInvoice: number) => {
    const isRowExpanded = expandedRows.includes(index)
    const newExpandedRows = isRowExpanded
      ? expandedRows.filter((rowIndex) => rowIndex !== index)
      : [...expandedRows, index]
    try {
      if (isRowExpanded) {
        setNotes([])
      } else {
        const resultNotes = await buySellBookRoutes.fetchNotesByInvoice(
          idInvoice
        )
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
          purchase.type_transaction === CommonTypeTransactionsEnum.anulada
            ? 'anulatePurchase'
            : ''
        }
        key={`${purchase.nro_invoice}-purchase-${index}`}
      >
        <td className="tdFlex">
          <RenderExpansibleBottonPurchaseBook
            index={index}
            isOpen={expandedRows.includes(index)}
            toggleRow={() => toggleRow(index, purchase.id)}
          />
          <b>{index + 1}</b>
        </td>
        <td>{getValueDateToDisplay(purchase.invoice_date)}</td>
        <td>{purchase.type_transaction}</td>
        <td>
          <div>{purchase.razon_social}</div>
          <div className="divRif">
            <span>{purchase.rif_provider}</span>
          </div>
        </td>
        <td>{purchase.nro_invoice}</td>
        <td>{purchase.nro_control}</td>
        <td>{purchase.base}</td>
        <td>
          {purchase.tax_iva} - {purchase.alicuota}%
        </td>
        <td>{purchase.total}</td>
        <td className="">
          <RenderTooltip
            position="top"
            message="Editar"
            trigger={['hover', 'focus']}
          >
            <CustomButton
              type="button"
              color="secondary"
              text={<PencilFill />}
              onClick={() => editPurchase(purchase)}
            />
          </RenderTooltip>
          <RenderTooltip
            position="top"
            message="Eliminar"
            trigger={['hover', 'focus']}
          >
            <CustomButton
              type="button"
              color="red"
              className="actionButtonsTable"
              text={<XCircle />}
              onClick={() =>
                deletePurchaseHandler({
                  id: purchase.id,
                  nroInvoice: purchase.nro_invoice,
                })
              }
            />
          </RenderTooltip>
        </td>
      </tr>
      <RowExpansiblePurchaseBookComponent
        expanded={expandedRows.includes(index)}
      >
        <td className="trExpansibleStyle"></td>
        <td className="trExpansibleStyle">
          Compras Excentas de Iva: {renderNoteFields(purchase.excempt_amount)}
        </td>
        <td className="trExpansibleStyle">
          IGTF Base: {renderNoteFields(purchase.igtf_base)}
        </td>
        <td className="trExpansibleStyle">
          IGTF Total: {renderNoteFields(purchase.igtf_total)}
        </td>
        <td className="trExpansibleStyle">
          IGTF Total: {renderNoteFields(purchase.igtf_total)}
        </td>
        <td className="trExpansibleStyle">
          Retencion Iva:{' '}
          {renderNoteFields(
            `${purchase.iva_retained_amount} - ${purchase.iva_retained_percentage}%`
          )}
        </td>
        <td className="trExpansibleStyle">
          Voucher: {renderNoteFields(purchase.voucher)}
        </td>
        <td className="trExpansibleStyle">
          ISLR Retenido: {renderNoteFields(purchase.islr_total)}
        </td>
        <td className="trExpansibleStyle" colSpan={3}></td>
      </RowExpansiblePurchaseBookComponent>
      {notes.map((note, indexNote) => (
        <RowExpansiblePurchaseBookComponent
          expanded={expandedRows.includes(index)}
          key={`${note.credit_note}-${indexNote}-purchase`}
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
            Iva: {renderNoteFields(`${note.tax_iva} - ${note.alicuota}%`)}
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
        </RowExpansiblePurchaseBookComponent>
      ))}
    </React.Fragment>
  )
}

export default RowTablePurchaseBookComponent
