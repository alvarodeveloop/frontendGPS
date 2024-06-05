import React, { useEffect, useState } from 'react'
import RenderExpansibleBottonPurchaseBook from '../../PurchaseBookComponent/component/RenderExpansibleBottonTable'
import { ITablePurchaseBookRowComponent } from '../types/TablePurchaseBookComponent.dto'
import { getValueDateToDisplay } from '@main/utils/time'
import { RowExpansiblePurchaseBookComponent } from '../../PurchaseBookComponent/component/RowExpansiblePurchaseBookComponent'
import { ICreditNotesForm } from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'
import buySellBookRoutes from '@main/api/routes/buySellBook.routes'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import { CommonTypeTransactionsEnum } from '@main/utils/commonTypeTransactionsContaduria'
import { Dropdown, DropdownButton } from 'react-bootstrap'
import { PDFDownloadLink } from '@react-pdf/renderer'
import PdfIvaRetained from '@main/components/Pdf/retainedIva/pdfRetainedIva'
import IslrRetainedPdf from '@main/components/Pdf/islrRetained/IslrRetainedPdf'

const RowTablePurchaseBookComponent: React.FC<
  ITablePurchaseBookRowComponent
> = ({
  deletePurchaseHandler,
  editPurchase,
  purchase,
  index,
  changeByPagination,
  typeOperation,
  companySelector,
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
        <td>{purchase.tax_iva}</td>
        <td>{purchase.alicuota}%</td>
        <td>{purchase.total}</td>
        <td className="">
          <DropdownButton
            id="dropdown-basic-button"
            className="dropdownActionButton"
            title="Acciones"
          >
            <Dropdown.Item onClick={() => editPurchase(purchase)}>
              Editar
            </Dropdown.Item>
            <Dropdown.Item
              onClick={() =>
                deletePurchaseHandler({
                  id: purchase.id,
                  nroInvoice: purchase.nro_invoice,
                })
              }
            >
              Eliminar
            </Dropdown.Item>
            {purchase.voucher && (
              <PDFDownloadLink
                document={
                  <PdfIvaRetained
                    body={purchase}
                    typeOperation={typeOperation}
                    companySelector={companySelector}
                  />
                }
                fileName="comprobante_retencion_test.pdf"
                className="dropdown-item"
              >
                Retencion de IVA
              </PDFDownloadLink>
            )}

            {purchase.islr_voucher && (
              <PDFDownloadLink
                document={
                  <IslrRetainedPdf
                    body={purchase}
                    typeOperation={typeOperation}
                    companySelector={companySelector}
                  />
                }
                fileName="test.pdf"
                className="dropdown-item"
              >
                Retencion de ISLR
              </PDFDownloadLink>
            )}
          </DropdownButton>
        </td>
      </tr>
      <RowExpansiblePurchaseBookComponent
        expanded={expandedRows.includes(index)}
      >
        <td className="trExpansibleStyle"></td>
        <td className="trExpansibleStyle">
          Compras Excentas de Iva {renderNoteFields(purchase.excempt_amount)}
        </td>
        <td className="trExpansibleStyle">
          IGTF Base {renderNoteFields(purchase.igtf_base)}
        </td>
        <td className="trExpansibleStyle">
          IGTF Total {renderNoteFields(purchase.igtf_total)}
        </td>
        <td className="trExpansibleStyle">
          Iva Retenido {renderNoteFields(`${purchase.iva_retained_amount}`)}
        </td>
        <td className="trExpansibleStyle">
          Alicuota {renderNoteFields(`${purchase.iva_retained_percentage}%`)}
        </td>
        <td className="trExpansibleStyle">
          Voucher {renderNoteFields(purchase.voucher)}
        </td>
        <td className="trExpansibleStyle">
          ISLR Retenido {renderNoteFields(purchase.islr_total)}
        </td>
        <td className="trExpansibleStyle">
          ISLR Voucher {renderNoteFields(purchase.islr_voucher)}
        </td>
        <td className="trExpansibleStyle">
          Alcaldia % {renderNoteFields(purchase.alcaldia_tax_percentage)}
        </td>
        <td className="trExpansibleStyle">
          Alcaldita Total {renderNoteFields(purchase.alcaldia_tax_total)}
        </td>
      </RowExpansiblePurchaseBookComponent>
      {notes.map((note, indexNote) => (
        <RowExpansiblePurchaseBookComponent
          expanded={expandedRows.includes(index)}
          key={`${note.credit_note}-${indexNote}-purchase`}
        >
          <td className="trExpansibleStyle">
            Nota{' '}
            {renderNoteFields(note.typeInvoice === 0 ? 'Credito' : 'Debito')}
          </td>
          <td className="trExpansibleStyle">
            Base {renderNoteFields(note.base)}
          </td>
          <td className="trExpansibleStyle">
            Base Exen
            {renderNoteFields(note.base_excenta)}
          </td>
          <td className="trExpansibleStyle">
            Iva {renderNoteFields(`${note.tax_iva}`)}
          </td>
          <td className="trExpansibleStyle">
            Alicuota {renderNoteFields(`${note.alicuota}`)}
          </td>
          <td className="trExpansibleStyle">
            Total
            {renderNoteFields(note.total)}
          </td>
          {note.retained_iva > 0 ? (
            <td className="trExpansibleStyle">
              Iva Retenido{' '}
              {renderNoteFields(
                `${note.retained_iva} - ${note.percentage_retained_iva}%`
              )}
            </td>
          ) : (
            <td className="trExpansibleStyle">
              Iva Retenido
              {renderNoteFields(0)}
            </td>
          )}
          <td className="trExpansibleStyle">
            Voucher {renderNoteFields(note.voucher)}
          </td>
          <td className="trExpansibleStyle">
            IGTF Base {renderNoteFields(note.igtf_base)}
          </td>
          <td className="trExpansibleStyle">
            IGTF Total {renderNoteFields(note.igtf_total)}
          </td>
          <td className="trExpansibleStyle">
            Transacción {renderNoteFields(note.type_transaction)}
          </td>
        </RowExpansiblePurchaseBookComponent>
      ))}
    </React.Fragment>
  )
}

export default RowTablePurchaseBookComponent
