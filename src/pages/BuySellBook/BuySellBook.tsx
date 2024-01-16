import CustomTabs from "@main/components/Tabs/CustomTabs"
import { useState } from "react"
import { Col, Container, Row, Tab } from "react-bootstrap"
import { MainTabsBuySellBook } from "./types/BuySellBook.dto";
import CustomTable from "@main/components/Table/Table";

const theadOrdinaryTable = ['Fecha Factura','Nro de R.I.F','Razón Social','Factura','Nro.Control','Base','%','Impuesto Iva','Total Incluyendo Iva']
const BuySellBook = () => {
  
  const [activeKey, setActiveKey] = useState<MainTabsBuySellBook>('compras');

  const tabActiveKeyHandler = (tab: MainTabsBuySellBook | null) => {
    if(!tab) return
    setActiveKey(tab);
  }

  return (
    <Container fluid>
      <Row className="mt-4">
        <Col>
          <CustomTabs
            defaultActiveKey='ordinario'
            id="fill-tab-companies"
            className="mb-3"
            fill
            activeKey={activeKey}
            onSelect={(k) => tabActiveKeyHandler(k as MainTabsBuySellBook)}

          >
            <Tab eventKey="compras" title="Compras">
              <CustomTable
                theads={theadOrdinaryTable}
              >
                <tr>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>

              </CustomTable>
            </Tab>
            <Tab eventKey="ventas" title="Ventas">
              reporte z
            </Tab>
          </CustomTabs>
        </Col>
      </Row>
    </Container>
  )
}

export default BuySellBook