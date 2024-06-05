import React from 'react'
import { Accordion, Col, Dropdown, DropdownButton, Row } from 'react-bootstrap'
import { getValueDateToDisplay } from '@main/utils/time'
import './css/ReporteZAccordionMobileBookComponent.scss'
import CustomPagination from '@main/components/Pagination/CustomPagination'
import { IReporteZAccordionMobileBookComponent } from './types/ReporteZAccordionMobileBookComponent.dto'

export const ReporteZAccordionMobileBookComponent: React.FC<
  IReporteZAccordionMobileBookComponent
> = ({
  state,
  handleChangePagination,
  openModalNotesHandler,
  deleteInvoiceHandler,
  editInvoice,
}) => {
  const getAccordionClass = (typeTransaction: string) => {
    if (typeTransaction === '01-Reg') return 'accordionCompany'
    return 'accordionPurchaseBookAnulated'
  }

  return (
    <>
      <Row className="justify-content-center mt-4 d-flex d-lg-none">
        <Col xs={12}>
          <Accordion defaultActiveKey="0-purchase">
            {state.data.map((purchase, index: number) => (
              <Accordion.Item
                className={getAccordionClass(purchase.type_transaction)}
                eventKey={`${index.toString()}-purchase`}
                key={`${index}-${purchase.quantity_invoices}`}
              >
                <Accordion.Header className="headerPurchaseBuySellBookAccordion">
                  <span>
                    Factura: <div>{purchase.quantity_invoices}</div>
                  </span>
                  <span>
                    Empresa: <div>{purchase.razon_social}</div>
                  </span>
                </Accordion.Header>
                <Accordion.Body className="accordionCompanyBody">
                  <Row>
                    <Col className="text-center">
                      <p className="labelInfoAccordion">Fecha</p>
                      {getValueDateToDisplay(purchase.invoice_date)}
                    </Col>
                    <Col className="text-center">
                      <p className="labelInfoAccordion">Tipo Transacción</p>
                      {purchase.type_transaction}
                    </Col>
                  </Row>
                  <Row className="mt-4">
                    <Col className="text-center">
                      <p className="labelInfoAccordion">Base</p>
                      {purchase.base}
                    </Col>
                    <Col className="text-center">
                      <p className="labelInfoAccordion">Iva - Alicuota</p>
                      {purchase.tax_iva} - {purchase.alicuota}%
                    </Col>
                  </Row>
                  <Row className="mt-4">
                    <Col className="text-center">
                      <p className="labelInfoAccordion">Base Excenta</p>
                      {purchase.excempt_amount}
                    </Col>
                    <Col className="text-center">
                      <p className="labelInfoAccordion">Total</p>
                      {purchase.total}
                    </Col>
                  </Row>
                  <Row className="mt-4">
                    <Col className="text-center">
                      <p className="labelInfoAccordion">Iva Retenido</p>
                      {purchase.iva_retained_amount}
                    </Col>
                    <Col className="text-center">
                      <p className="labelInfoAccordion">Porcentaje Retenido </p>
                      {purchase.iva_retained_percentage}%
                    </Col>
                  </Row>
                  <Row className="mt-4">
                    <Col className="text-center" xs={6}>
                      <p className="labelInfoAccordion">Voucher Retención</p>
                      {purchase.voucher}
                    </Col>
                    <Col className="text-center" xs={6}>
                      <p className="labelInfoAccordion">ISLR Retenido</p>
                      {purchase.islr_total}
                    </Col>
                  </Row>
                  <Row className="mt-4">
                    <Col className="text-center">
                      <p className="labelInfoAccordion">IGTF Base</p>
                      {purchase.igtf_base}
                    </Col>
                    <Col className="text-center">
                      <p className="labelInfoAccordion">IGTF Total</p>
                      {purchase.igtf_total}
                    </Col>
                  </Row>
                  <Row className="mt-4">
                    <Col className="text-center">
                      <p className="labelInfoAccordion">Alcaldia Porcentaje</p>
                      {purchase.alcaldia_tax_percentage}
                    </Col>
                    <Col className="text-center">
                      <p className="labelInfoAccordion">Alcaldia Total</p>
                      {purchase.alcaldia_tax_total}
                    </Col>
                  </Row>
                  <Row className="mt-4 justify-content-center">
                    <Col xs={10}>
                      <DropdownButton
                        id="dropdown-basic-button"
                        className="dropdownActionButton"
                        title="Acciones"
                      >
                        <Dropdown.Item onClick={() => editInvoice(purchase)}>
                          Editar
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() =>
                            deleteInvoiceHandler({
                              id: purchase.id,
                            })
                          }
                        >
                          Eliminar
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => openModalNotesHandler(purchase.id)}
                        >
                          Ver notas
                        </Dropdown.Item>
                      </DropdownButton>
                    </Col>
                  </Row>
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </Col>
      </Row>
      <Row className="justify-content-center justify-content-md-between p-4 pd-lg-0 g-0 d-flex d-lg-none">
        <Col xs={12} lg={2} md={3} className="text-center mt-2 mt-md-4 mt-lg-0">
          Total de registros: <b>{state.totalReporteZ}</b>
        </Col>
        <Col
          xs={8}
          md={2}
          lg={2}
          className="mt-4 mt-lg-0 d-flex justify-content-center"
        >
          <CustomPagination
            limit={state.customFilters.limit}
            onPageChange={handleChangePagination}
            totalRecords={state.totalReporteZ}
            currentPage={state.customFilters.offset}
          />
        </Col>
      </Row>
    </>
  )
}
