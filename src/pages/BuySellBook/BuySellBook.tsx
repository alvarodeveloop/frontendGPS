import CustomTabs from "@main/components/Tabs/CustomTabs"
import { useReducer, useState } from "react"
import { Col, Container, Row, Tab } from "react-bootstrap"
import { MainTabsBuySellBook } from "./types/BuySellBook.dto";
import PurchaseBookDesktopComponent from "./components/BuyBookDesktopComponent/PurchaseBookDesktopComponent";
import DrawerPurchaseBook from "./components/DrawerPurchasesBook/DrawerPurchaseBook";
import { BookPurchaseReducer, BookPurchaseReducerInitialState } from "./reducer/buyBook.reducer";
import { ICompaniesStoreSlice } from "@main/redux-store/companiesSlice/companies.slice.dto";
import { AppState } from "@main/redux-store/appStore";
import { useSelector } from "react-redux";
import { BUY_BOOK_ACTIONS } from "./reducer/buyBook.actions";


const BuySellBook = () => {
  
  const [statePurchase, dispatchPurchase] = useReducer(BookPurchaseReducer,BookPurchaseReducerInitialState);
  
  const companySelector : ICompaniesStoreSlice = useSelector((state: AppState) => state.companyReducer);

  const [activeKey, setActiveKey] = useState<MainTabsBuySellBook>('compras');

  const tabActiveKeyHandler = (tab: MainTabsBuySellBook | null) => {
    if(!tab) return
    setActiveKey(tab);
  }

  const toggleDrawerPurchase = () => {
    dispatchPurchase({
      type: BUY_BOOK_ACTIONS.OPEN_DRAWER_PURCHASE
    })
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
              <PurchaseBookDesktopComponent 
                dispatchPurchase={dispatchPurchase}
                idPeriod={companySelector.currentCompany.idPeriod}
                state={statePurchase}
                toggleDrawer={toggleDrawerPurchase}
              />
            </Tab>
            <Tab eventKey="ventas" title="Ventas">
              reporte z
            </Tab>
          </CustomTabs>
        </Col>
      </Row>
      <DrawerPurchaseBook 
        toggleDrawer={toggleDrawerPurchase}
        isOpen={statePurchase.isOpenDrawePurchase}
        idPeriod={companySelector.currentCompany.idPeriod}
        dispatchPurchase={dispatchPurchase}
      />
    </Container>
  )
}

export default BuySellBook