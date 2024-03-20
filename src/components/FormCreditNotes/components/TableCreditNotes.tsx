import CustomButton from '@main/components/Buttons/Button'
import CustomTable from '@main/components/Table/Table'
import RenderExpansibleBottonPurchaseBook from '@main/pages/BuySellBook/components/purchase/PurchaseBookComponent/component/RenderExpansibleBottonTable'
import { RowExpansiblePurchaseBookComponent } from '@main/pages/BuySellBook/components/purchase/PurchaseBookComponent/component/RowExpansiblePurchaseBookComponent'
import React, { useMemo } from 'react'
import { ITableCreditNotes } from '../types/FormCreditNotes.dto'
import { PencilFill, Trash } from 'react-bootstrap-icons'
import { Accordion, Col, Row } from 'react-bootstrap'

const TableCreditNotes: React.FC<ITableCreditNotes> = ({
  creditNotes,
  typeInvoice,
  toggleRow,
  isSpecial,
  customRemoveCreditNote,
  editCreditNote,
  expandedRows,
}) => {
  const isGreaterThanTablet: boolean = useMemo(() => {
    if (window && window.screen.width > 765) return true
    return false
  }, [])

  if (isGreaterThanTablet) {
    return (
      <CustomTable
        theads={['Nota Credito', 'Nro Factura Afectada', 'Base', 'Total', '']}
      >
        {creditNotes.map((creditNote, index: number) => (
          <React.Fragment key={`${creditNote.credit_note}-${typeInvoice}`}>
            <tr>
              <td className="tdFlex">
                <RenderExpansibleBottonPurchaseBook
                  index={index}
                  isOpen={expandedRows.includes(index)}
                  toggleRow={toggleRow}
                />
                <b>{creditNote.credit_note}</b>
              </td>
              <td>{creditNote.id_invoice_affected}</td>
              <td>{creditNote.base}</td>
              <td>{creditNote.total}</td>
              <td>
                <CustomButton
                  type="button"
                  color="secondary"
                  className=""
                  text={<PencilFill />}
                  onClick={() => editCreditNote(creditNote, index)}
                  size="sm"
                />
                <CustomButton
                  type="button"
                  color="red"
                  className="actionButtonsTable"
                  text={<Trash />}
                  onClick={() => customRemoveCreditNote(index)}
                  size="sm"
                />
              </td>
            </tr>
            <RowExpansiblePurchaseBookComponent
              expanded={expandedRows.includes(index)}
            >
              <td className="trExpansibleStyle" colSpan={2}>
                <b>Iva:</b> {creditNote.alicuota}% - {creditNote.tax_iva}
              </td>
              <td className="trExpansibleStyle" colSpan={2}>
                <b>Base Excenta:</b> {creditNote.base_excenta}
              </td>
              <td className="trExpansibleStyle" colSpan={1}></td>
            </RowExpansiblePurchaseBookComponent>
            {!!isSpecial && (
              <RowExpansiblePurchaseBookComponent
                expanded={expandedRows.includes(index)}
              >
                <td className="trExpansibleStyle" colSpan={2}>
                  <b>Iva Retenido: </b>
                  {creditNote.percentage_retained_iva}% -{' '}
                  {creditNote.retained_iva}
                </td>
                <td className="trExpansibleStyle" colSpan={3}></td>
              </RowExpansiblePurchaseBookComponent>
            )}
          </React.Fragment>
        ))}
      </CustomTable>
    )
  }

  return (
    <Row className="justify-content-center mt-4 d-flex d-lg-none">
      <Col xs={12}>
        <Accordion defaultActiveKey="0-formNotes">
          {creditNotes.map((note, index: number) => (
            <Accordion.Item
              className="accordionCompany"
              eventKey={`${index.toString()}-formNotes`}
              key={`${index}-${note.credit_note}`}
            >
              <Accordion.Header className="headerPurchaseBuySellBookAccordion">
                <span>Nota: {note.credit_note}</span>
              </Accordion.Header>
              <Accordion.Body className="accordionCompanyBody">
                <Row className="mt-4">
                  <Col className="text-center">
                    <p className="labelInfoAccordion">Base</p>
                    {note.base}
                  </Col>
                  <Col className="text-center">
                    <p className="labelInfoAccordion">Iva - Alicuota</p>
                    {note.tax_iva} - {note.alicuota}%
                  </Col>
                </Row>
                <Row className="mt-4">
                  <Col className="text-center">
                    <p className="labelInfoAccordion">Base excenta</p>
                    {note.base_excenta}
                  </Col>
                  <Col className="text-center">
                    <p className="labelInfoAccordion">Total</p>
                    {note.total}
                  </Col>
                </Row>
                <Row className="mt-4">
                  <Col className="text-center">
                    <p className="labelInfoAccordion">Iva Retenido</p>
                    {note.retained_iva ?? 0}
                  </Col>
                  <Col className="text-center">
                    <p className="labelInfoAccordion">Porcentaje Retenido</p>
                    {note.percentage_retained_iva ?? 0}%
                  </Col>
                </Row>
                <Row className="mt-4">
                  <Col className="text-center">
                    <p className="labelInfoAccordion">IGTF base</p>
                    {note.igtf_base}
                  </Col>
                  <Col className="text-center">
                    <p className="labelInfoAccordion">IGTF total</p>
                    {note.igtf_total}
                  </Col>
                </Row>
                <Row className="justify-content-center mt-4">
                  <Col xs={10}>
                    <CustomButton
                      type="button"
                      color="secondary"
                      className=""
                      block
                      text={
                        <span>
                          Editar <PencilFill />
                        </span>
                      }
                      onClick={() => editCreditNote(note, index)}
                      size="sm"
                    />
                  </Col>
                </Row>
                <Row className="justify-content-center">
                  <Col xs={10}>
                    <CustomButton
                      type="button"
                      color="red"
                      block
                      text={
                        <span>
                          Eliminar <Trash />
                        </span>
                      }
                      onClick={() => customRemoveCreditNote(index)}
                      size="sm"
                    />
                  </Col>
                </Row>
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Col>
    </Row>
  )
}

export default TableCreditNotes
