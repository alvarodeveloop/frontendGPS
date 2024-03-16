import CustomTable from '@main/components/Table/Table'
import React from 'react'
import { ITablePurchaseBookComponent } from './types/TablePurchaseBookComponent.dto'
import './css/TablePurchaseBookComponent.scss'
import { Col, Row } from 'react-bootstrap'
import RowTablePurchaseBookComponent from './components/RowTablePurchaseBookComponent'

const theadOrdinaryTable = [
  '#',
  'Fecha',
  'Tipo',
  'empresa',
  'Factura',
  'Nro Orden',
  'Base',
  'Iva',
  'Total',
  '',
]

const TablePurchasesBookComponent: React.FC<ITablePurchaseBookComponent> = ({
  editPurchase,
  state,
  deletePurchaseHandler,
  changeByPagination,
}) => {
  return (
    <Row className="g-0 d-none d-lg-flex">
      <Col>
        <CustomTable theads={theadOrdinaryTable}>
          {state.purchases.map((purchase, index: number) => (
            <RowTablePurchaseBookComponent
              deletePurchaseHandler={deletePurchaseHandler}
              editPurchase={editPurchase}
              purchase={purchase}
              key={`tr-purchase-${index}-${purchase.nro_invoice_purchase}`}
              index={index}
              changeByPagination={changeByPagination}
            />
          ))}
        </CustomTable>
      </Col>
    </Row>
  )
}

export default TablePurchasesBookComponent
