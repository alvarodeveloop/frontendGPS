import CustomButton from '@main/components/Buttons/Button'
import React, { useCallback, useEffect, useState } from 'react'
import { Accordion, Col, Modal, Row } from 'react-bootstrap'
import { IModalNotesMobile } from './types/ModalNotes.dto'
import { ICreditNotesDisplay } from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'
import buySellBookRoutes from '@main/api/routes/buySellBook.routes'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import { RenderTooltip } from '@main/utils/tooltip'
import { CloudDownloadFill } from 'react-bootstrap-icons'

const ModalNotesMobile: React.FC<IModalNotesMobile> = ({
  modalNotes,
  onCloseModal,
  downloadVoucherRetainedPdfByNote,
}) => {
  const [notas, setNotas] = useState<ICreditNotesDisplay[]>([])

  const fetchNotas = useCallback(async (idInvoice: number) => {
    try {
      const result = await buySellBookRoutes.fetchNotesByInvoice(idInvoice)
      setNotas(result.data)
    } catch (error) {
      displayToastErrorMessages(error as AxiosError<IErrorAxios>)
    }
  }, [])

  useEffect(() => {
    if (modalNotes.isOpen) {
      fetchNotas(modalNotes.idInvoice)
    } else {
      setNotas([])
    }
  }, [modalNotes, fetchNotas])

  return (
    <Modal show={modalNotes.isOpen} onHide={() => onCloseModal(0)} centered>
      <Modal.Header closeButton className="headerModalDeleteCompany">
        <Modal.Title>
          <h4>Notas de Credito y Debito</h4>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row className="justify-content-center mt-4 d-flex d-lg-none">
          <Col xs={12}>
            {!notas.length && <p className="text-center">Sin datos</p>}
            <Accordion defaultActiveKey="0-formNotes">
              {notas.map((note, index: number) => (
                <Accordion.Item
                  className="accordionCompany"
                  eventKey={`${index.toString()}-formNotes`}
                  key={`${index}-${note.credit_note}`}
                >
                  <Accordion.Header className="headerPurchaseBuySellBookAccordionMobile">
                    <span>Nota: {note.credit_note}</span>
                  </Accordion.Header>
                  <Accordion.Body className="accordionCompanyBody">
                    <Row className="mt-0 mt-sm-4">
                      <Col className="text-center mb-2 mb-sm-0" xs={12} sm={6}>
                        <p className="labelInfoAccordion">Base</p>
                        {note.base}
                      </Col>
                      <Col className="text-center mb-2 mb-sm-0" xs={12} sm={6}>
                        <p className="labelInfoAccordion">Iva - Alicuota</p>
                        {note.tax_iva} - {note.alicuota}%
                      </Col>
                    </Row>
                    <Row className="mt-0 mt-sm-4">
                      <Col className="text-center mb-2 mb-sm-0" xs={12} sm={6}>
                        <p className="labelInfoAccordion">Base excenta</p>
                        {note.base_excenta}
                      </Col>
                      <Col className="text-center mb-2 mb-sm-0" xs={12} sm={6}>
                        <p className="labelInfoAccordion">Total</p>
                        {note.total}
                      </Col>
                    </Row>
                    <Row className="mt-0 mt-sm-4">
                      <Col className="text-center mb-2 mb-sm-0" xs={12} sm={6}>
                        <p className="labelInfoAccordion">Iva Retenido</p>
                        {note.retained_iva ?? 0}
                      </Col>
                      <Col className="text-center mb-2 mb-sm-0" xs={12} sm={6}>
                        <p className="labelInfoAccordion">
                          Porcentaje Retenido
                        </p>
                        {note.percentage_retained_iva ?? 0}%
                      </Col>
                    </Row>
                    <Row className="mt-0 mt-sm-4">
                      <Col className="text-center mb-2 mb-sm-0" xs={12} sm={6}>
                        <p className="labelInfoAccordion">IGTF base</p>
                        {note.igtf_base}
                      </Col>
                      <Col className="text-center mb-2 mb-sm-0" xs={12} sm={6}>
                        <p className="labelInfoAccordion">IGTF total</p>
                        {note.igtf_total}
                      </Col>
                    </Row>
                    {note.retained_iva > 0 && (
                      <Row className="mt-4">
                        <Col>
                          <RenderTooltip
                            position="top"
                            message="Descargar Retencion Iva"
                            trigger={['hover', 'focus']}
                          >
                            <CustomButton
                              type="button"
                              color="red"
                              text={
                                <span>
                                  Comprobante Retención <CloudDownloadFill />
                                </span>
                              }
                              block
                              onClick={() =>
                                downloadVoucherRetainedPdfByNote(
                                  note.id,
                                  note.credit_note
                                )
                              }
                            />
                          </RenderTooltip>
                        </Col>
                      </Row>
                    )}
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </Col>
        </Row>
      </Modal.Body>
      <Modal.Footer>
        <CustomButton
          type="button"
          color="secondary"
          onClick={() => onCloseModal(0)}
          text="Cerrar"
        />
      </Modal.Footer>
    </Modal>
  )
}

export default ModalNotesMobile
