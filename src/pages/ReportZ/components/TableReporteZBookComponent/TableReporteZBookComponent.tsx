import CustomTable from '@main/components/Table/Table'
import React from 'react'
import { ITableReporteZBookComponent } from './types/TableReporteZBookComponent.dto'
import './css/TableReporteZBookComponent.scss'
import { Col, Row } from 'react-bootstrap'
import RowTableReporteZBookComponent from './components/RowTableReporteZBookComponent'
import CustomPagination from '@main/components/Pagination/CustomPagination'

const theadOrdinaryTable = [
  '#',
  'Fecha',
  'Tipo',
  'empresa',
  'Desde',
  'Hasta',
  'Cantidad',
  'Base',
  'Iva',
  'Alicuota',
  'Total',
  '',
]

const TableReporteZBookComponent: React.FC<ITableReporteZBookComponent> = ({
  state,
  deleteInvoiceHandler,
  changeByPagination,
  handleChangePagination,
  downloadVoucherRetainedPdf,
  editInvoice,
}) => {
  return (
    <>
      <Row className="g-0 d-none d-lg-flex">
        <Col>
          <CustomTable theads={theadOrdinaryTable}>
            {state.data.map((invoice, index: number) => (
              <RowTableReporteZBookComponent
                deleteInvoiceHandler={deleteInvoiceHandler}
                editInvoice={editInvoice}
                invoice={invoice}
                key={`tr-invoice-${index}-${invoice.quantity_invoices}`}
                index={index}
                changeByPagination={changeByPagination}
                downloadVoucherRetainedPdf={downloadVoucherRetainedPdf}
              />
            ))}
          </CustomTable>
        </Col>
      </Row>
      <Row className="justify-content-center justify-content-md-between p-4 pd-lg-0 g-0 d-none d-lg-flex">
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
export default TableReporteZBookComponent
