import buySellBookRoutes from '@main/api/routes/buySellBook.routes'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import { ICreditNotesDisplay } from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'
import CustomTable from '@main/components/Table/Table'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import { AxiosError } from 'axios'
import React, { useCallback, useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import RenderExpansibleBottonPurchaseBook from '../PurchaseBookComponent/component/RenderExpansibleBottonTable'
import { RowExpansiblePurchaseBookComponent } from '../PurchaseBookComponent/component/RowExpansiblePurchaseBookComponent'
import { CommonTypeTransactionsEnum } from '@main/utils/commonTypeTransactionsContaduria'
import { ITableNotesPurchaseBook } from './types/TableNotesPurchaseBook.dto'
import { ICustomFiltersPurchaseBook } from '@main/pages/BuySellBook/types/BuySellBook.dto'
import { RenderTooltip } from '@main/utils/tooltip'
import CustomButton from '@main/components/Buttons/Button'
import { CloudDownloadFill } from 'react-bootstrap-icons'

const theadTable = [
  '#',
  'Nota',
  'N° Control',
  'Base',
  'Base Exen',
  'Iva',
  'Alicuota',
  'Total',
  'Factura',
  'Tipo',
  '',
]

const TableNotesPurchaseBook: React.FC<ITableNotesPurchaseBook> = ({
  customFilters,
  downloadVoucherRetainedPdfByNote,
  typeOperation,
}) => {
  const [notes, setNotes] = useState<ICreditNotesDisplay[]>([])
  const [expandedRows, setExpandedRows] = useState<number[]>([])

  const fetchNotes = useCallback(
    async (customFilters: ICustomFiltersPurchaseBook) => {
      try {
        const result = await buySellBookRoutes.fetchAllNotes(
          typeOperation,
          customFilters
        )
        setNotes(result.data)
      } catch (error) {
        displayToastErrorMessages(error as AxiosError<IErrorAxios>)
      }
    },
    [typeOperation]
  )

  useEffect(() => {
    fetchNotes(customFilters)
  }, [fetchNotes, customFilters])

  const toggleRow = async (index: number) => {
    const isRowExpanded = expandedRows.includes(index)
    const newExpandedRows = isRowExpanded
      ? expandedRows.filter((rowIndex) => rowIndex !== index)
      : [...expandedRows, index]
    setExpandedRows(newExpandedRows)
  }

  const renderNoteFields = (field: string | number) => {
    return (
      <div>
        <b>{field}</b>
      </div>
    )
  }
  return (
    <Row className="g-0 d-none d-lg-flex">
      <Col>
        <CustomTable theads={theadTable}>
          {notes.length === 0 && (
            <tr>
              <td colSpan={theadTable.length} className="text-center">
                Sin datos
              </td>
            </tr>
          )}
          {notes.map((note, index: number) => (
            <React.Fragment
              key={`${note.credit_note}-${note.id_invoice_affected}`}
            >
              <tr
                className={
                  note.type_transaction === CommonTypeTransactionsEnum.anulada
                    ? 'anulatePurchase'
                    : ''
                }
              >
                <td className="tdFlex">
                  <RenderExpansibleBottonPurchaseBook
                    index={index}
                    isOpen={expandedRows.includes(index)}
                    toggleRow={() => toggleRow(index)}
                  />
                  <b>{index + 1}</b>
                </td>
                <td>{note.credit_note}</td>
                <td>{note.nro_control}</td>
                <td>{note.base}</td>
                <td>{note.base_excenta}</td>
                <td>{note.tax_iva}</td>
                <td>{note.alicuota}</td>
                <td>{note.total}</td>
                <td>{note.nro_invoice}</td>
                <td>
                  <span>{note.typeInvoice === 0 ? 'Credito' : 'Debito'}</span>
                </td>
                <td>
                  {!!note.retained_iva && note.retained_iva > 0 && (
                    <RenderTooltip
                      position="top"
                      message="Descargar Retencion Iva"
                      trigger={['hover', 'focus']}
                    >
                      <CustomButton
                        type="button"
                        color="red"
                        text={<CloudDownloadFill />}
                        onClick={() =>
                          downloadVoucherRetainedPdfByNote(
                            note.id,
                            note.credit_note
                          )
                        }
                      />
                    </RenderTooltip>
                  )}
                </td>
              </tr>
              <RowExpansiblePurchaseBookComponent
                expanded={expandedRows.includes(index)}
              >
                <td className="trExpansibleStyle"></td>
                <td className="trExpansibleStyle">
                  Iva Retenido {renderNoteFields(`${note.retained_iva ?? 0}`)}
                </td>
                <td className="trExpansibleStyle">
                  Porcentage Ret.{' '}
                  {renderNoteFields(`${note.percentage_retained_iva ?? 0}%`)}
                </td>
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
                  Tipo Transacción {renderNoteFields(note.type_transaction)}
                </td>
                <td colSpan={4} className="trExpansibleStyle"></td>
              </RowExpansiblePurchaseBookComponent>
            </React.Fragment>
          ))}
        </CustomTable>
      </Col>
    </Row>
  )
}

export default TableNotesPurchaseBook
