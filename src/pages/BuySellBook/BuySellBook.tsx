import CustomTabs from "@main/components/Tabs/CustomTabs"
import { useCallback, useReducer, useState } from "react"
import { Col, Container, Row, Tab } from "react-bootstrap"
import { IPurchaseOperationsResult, MainTabsBuySellBook } from "./types/BuySellBook.dto";
import PurchaseBookDesktopComponent from "./components/BuyBookDesktopComponent/PurchaseBookDesktopComponent";
import DrawerPurchaseBook from "./components/DrawerPurchasesBook/DrawerPurchaseBook";
import { BookPurchaseReducer, BookPurchaseReducerInitialState } from "./reducer/buyBook.reducer";
import { ICompaniesStoreSlice } from "@main/redux-store/companiesSlice/companies.slice.dto";
import { AppState } from "@main/redux-store/appStore";
import { useSelector } from "react-redux";
import { BUY_BOOK_ACTIONS } from "./reducer/buyBook.actions";
import DrawerPurchaseFilterBook from "./components/DrawerPurchaseFilterBook/DrawerPurchaseFilterBook";


const BuySellBook = () => {
  
  const [statePurchase, dispatchPurchase] = useReducer(BookPurchaseReducer,BookPurchaseReducerInitialState);
  
  const companySelector : ICompaniesStoreSlice = useSelector((state: AppState) => state.companyReducer);

  const [activeKey, setActiveKey] = useState<MainTabsBuySellBook>('compras');

  const tabActiveKeyHandler = (tab: MainTabsBuySellBook | null) => {
    if(!tab) return
    setActiveKey(tab);
  }

  const toggleDrawerPurchase = useCallback(() => {
    dispatchPurchase({
      type: BUY_BOOK_ACTIONS.OPEN_DRAWER_PURCHASE
    })
  },[])

  const toggleDrawerFilterPurchase = useCallback(() => {
    dispatchPurchase({
      type: BUY_BOOK_ACTIONS.OPEN_DRAWER_FILTER_PURCHASE
    })
  },[])

  const editPurchase = useCallback((purchaseEdit: IPurchaseOperationsResult) => {
    dispatchPurchase({
      type: BUY_BOOK_ACTIONS.EDIT_PURCHASE,
      payload:{
        editPurchaseRecord: {
          alicuota: purchaseEdit.alicuota,
          base: purchaseEdit.base,
          invoice_date: purchaseEdit.invoice_date,
          nro_control: purchaseEdit.nro_control,
          nro_invoice_purchase: purchaseEdit.nro_invoice_purchase,
          nro_rif: purchaseEdit.nro_rif,
          purchases_without_credits_right: purchaseEdit.purchases_without_credits_right,
          razon_social: purchaseEdit.razon_social,
          tax_iva: purchaseEdit.tax_iva,
          total_purchases_with_iva: purchaseEdit.total_purchases_with_iva,
          type_transaction: purchaseEdit.type_transaction,
          id: purchaseEdit.id
        }
      }
    })
  },[])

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
                toggleDrawerFilterPurchase={toggleDrawerFilterPurchase}
                editPurchase={editPurchase}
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
        editPurchase={statePurchase.editPurchaseRecord}
      />
      <DrawerPurchaseFilterBook
        toggleDrawer={toggleDrawerFilterPurchase}
        dispatchPurchase={dispatchPurchase}
        state={statePurchase}
      />
    </Container>
  )
}

export default BuySellBook