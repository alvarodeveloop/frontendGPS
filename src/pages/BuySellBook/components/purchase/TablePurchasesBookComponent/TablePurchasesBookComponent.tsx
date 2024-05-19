import CustomTable from '@main/components/Table/Table'
import React from 'react'
import { ITablePurchaseBookComponent } from './types/TablePurchaseBookComponent.dto'
import './css/TablePurchaseBookComponent.scss'
import { Col, Row } from 'react-bootstrap'
import RowTablePurchaseBookComponent from './components/RowTablePurchaseBookComponent'
import CustomPagination from '@main/components/Pagination/CustomPagination'

const theadOrdinaryTable = [
  '#',
  'Fecha',
  'Tipo',
  'empresa',
  'Factura',
  'Nro Orden',
  'Base',
  'Iva',
  'Alicuota',
  'Total',
  '',
]

const TablePurchasesBookComponent: React.FC<ITablePurchaseBookComponent> = ({
  editPurchase,
  state,
  deletePurchaseHandler,
  changeByPagination,
  handleChangePagination,
  downloadVoucherRetainedPdf,
  typeOperation,
  companySelector,
}) => {
  return (
    <>
      <Row className="g-0 d-none d-lg-flex">
        <Col>
          <CustomTable theads={theadOrdinaryTable}>
            {state.purchases.map((purchase, index: number) => (
              <RowTablePurchaseBookComponent
                deletePurchaseHandler={deletePurchaseHandler}
                editPurchase={editPurchase}
                purchase={purchase}
                key={`tr-purchase-${index}-${purchase.nro_invoice}`}
                index={index}
                changeByPagination={changeByPagination}
                downloadVoucherRetainedPdf={downloadVoucherRetainedPdf}
                typeOperation={typeOperation}
                companySelector={companySelector}
              />
            ))}
          </CustomTable>
        </Col>
      </Row>
      <Row className="justify-content-center justify-content-md-between p-4 pd-lg-0 g-0 d-none d-lg-flex">
        <Col xs={12} lg={2} md={3} className="text-center mt-2 mt-md-4 mt-lg-0">
          Total de registros: <b>{state.totalPurchases}</b>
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
            totalRecords={state.totalPurchases}
            currentPage={state.customFilters.offset}
          />
        </Col>
      </Row>
    </>
  )
}

export default TablePurchasesBookComponent
