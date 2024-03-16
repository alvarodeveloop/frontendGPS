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
  return (
    <React.Fragment>
      <tr
        className={
          purchase.type_transaction === '03-Reg' ? 'anulatePurchase' : ''
        }
        key={`${purchase.nro_invoice_purchase}-purchase-${index}`}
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
        <td>{purchase.nro_invoice_purchase}</td>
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
                  nroInvoice: purchase.nro_invoice_purchase,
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
          Compras Excentas de Iva: <b>{purchase.excempt_amount}</b>
        </td>
        <td className="trExpansibleStyle">
          Retencion Iva:{' '}
          <b>
            {purchase.iva_retained_amount} - {purchase.iva_retained_percentage}%
          </b>
        </td>
        <td className="trExpansibleStyle">
          Voucher: <b>{purchase.voucher}</b>
        </td>
        <td className="trExpansibleStyle">
          IGTF Total: <b>{purchase.igtf_total}</b>
        </td>
        <td className="trExpansibleStyle">
          IGTF Base: <b>{purchase.igtf_base}</b>
        </td>
        <td className="trExpansibleStyle" colSpan={4}></td>
      </RowExpansiblePurchaseBookComponent>
      {notes.map((note, indexNote) => (
        <RowExpansiblePurchaseBookComponent
          expanded={expandedRows.includes(index)}
          key={`${note.credit_note}-${indexNote}-purchase`}
        >
          <td className="trExpansibleNotesStyle">
            <b>Nota:</b>
          </td>
          <td className="trExpansibleNotesStyle">
            Base: <b>{note.base}</b>
          </td>
          <td className="trExpansibleNotesStyle">
            Base Exen: <b>{note.base_excenta}</b>
          </td>
          <td className="trExpansibleNotesStyle">
            Iva:{' '}
            <b>
              {note.tax_iva} - {note.alicuota}%
            </b>
          </td>
          <td className="trExpansibleNotesStyle">
            Total: <b>{note.total}</b>
          </td>
          {note.retained_iva > 0 ? (
            <td className="trExpansibleNotesStyle">
              Iva Retenido:{' '}
              <b>
                {note.retained_iva} - {note.percentage_retained_iva}
              </b>
            </td>
          ) : (
            <td className="trExpansibleNotesStyle">
              Iva Retenido: <b>0</b>
            </td>
          )}
          <td className="trExpansibleNotesStyle">
            Voucher: <b>{note.voucher}</b>
          </td>
          <td className="trExpansibleNotesStyle">
            IGTF Base: <b>{note.igtf_base}</b>
          </td>
          <td className="trExpansibleNotesStyle">
            IGTF Total: <b>{note.igtf_total}</b>
          </td>
          <td className="trExpansibleNotesStyle">
            <b>{note.typeInvoice === 0 ? 'Credito' : 'Debito'}</b>
          </td>
        </RowExpansiblePurchaseBookComponent>
      ))}
    </React.Fragment>
  )
}

export default RowTablePurchaseBookComponent
