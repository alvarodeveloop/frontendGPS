import CustomTabs from '@main/components/Tabs/CustomTabs'
import { useState } from 'react'
import { Col, Container, Row, Tab } from 'react-bootstrap'
import { MainTabsBuySellBook } from './types/BuySellBook.dto'
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'
import { AppState } from '@main/redux-store/appStore'
import { useSelector } from 'react-redux'
import PurchaseBookComponent from './components/purchase/PurchaseBookComponent/PurchaseBookComponent'
import CustomBreadcrumbs from '@main/components/Breadcrumbs/CustomBreadcrumbs'

const BuySellBook = () => {
  const companySelector: ICompaniesStoreSlice = useSelector(
    (state: AppState) => state.companyReducer
  )

  const [activeKey, setActiveKey] = useState<MainTabsBuySellBook>('compras')

  const tabActiveKeyHandler = (tab: MainTabsBuySellBook | null) => {
    if (!tab) return
    setActiveKey(tab)
  }

  return (
    <Container fluid>
      <Row>
        <Col>
          <CustomBreadcrumbs items={['Contaduria', 'Libro Compra y Venta']} />
        </Col>
      </Row>
      <Row className="mt-4">
        <Col>
          <CustomTabs
            defaultActiveKey="ordinario"
            id="fill-tab-companies"
            className="mb-3"
            fill
            activeKey={activeKey}
            onSelect={(k) => tabActiveKeyHandler(k as MainTabsBuySellBook)}
          >
            <Tab eventKey="compras" title="Compras">
              {activeKey === 'compras' && (
                <PurchaseBookComponent
                  idPeriod={companySelector.currentCompany.idPeriod}
                  typeOperation={0}
                />
              )}
            </Tab>
            <Tab eventKey="ventas" title="Ventas">
              {activeKey === 'ventas' && (
                <PurchaseBookComponent
                  idPeriod={companySelector.currentCompany.idPeriod}
                  typeOperation={1}
                />
              )}
            </Tab>
            <Tab eventKey="gastos" title="Gastos">
              {activeKey === 'gastos' && (
                <PurchaseBookComponent
                  idPeriod={companySelector.currentCompany.idPeriod}
                  typeOperation={2}
                />
              )}
            </Tab>
          </CustomTabs>
        </Col>
      </Row>
    </Container>
  )
}

export default BuySellBook
