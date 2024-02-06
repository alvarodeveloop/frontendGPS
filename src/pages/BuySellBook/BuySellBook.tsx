import CustomTabs from "@main/components/Tabs/CustomTabs"
import { useCallback, useReducer, useState } from "react"
import { Col, Container, Row, Tab } from "react-bootstrap"
import { IPurchaseOperationsResult, ISaleOperationsResult, MainTabsBuySellBook } from "./types/BuySellBook.dto";
import { BookPurchaseReducer, BookPurchaseReducerInitialState } from "./reducer/buyBook.reducer";
import { ICompaniesStoreSlice } from "@main/redux-store/companiesSlice/companies.slice.dto";
import { AppState } from "@main/redux-store/appStore";
import { useSelector } from "react-redux";
import { BUY_BOOK_ACTIONS } from "./reducer/buyBook.actions";
import PurchaseBookComponent from "./components/purchase/PurchaseBookComponent/PurchaseBookComponent";
import DrawerPurchaseBook from "./components/purchase/DrawerPurchasesBook/DrawerPurchaseBook";
import DrawerPurchaseFilterBook from "./components/purchase/DrawerPurchaseFilterBook/DrawerPurchaseFilterBook";
import SaleBookComponent from "./components/sale/SaleBookComponent/SaleBookComponent";
import { BookSaleReducerInitialState, SalePurchaseReducer } from "./reducer/sellBook.reducer";
import { SELL_BOOK_ACTIONS } from "./reducer/sellBook.actions";
import DrawerSaleBook from "./components/sale/DrawerSaleBook/DrawerSaleBook";
import DrawerSalesFilterBook from "./components/sale/DrawerSalesFilterBook/DrawerSalesFilterBook";
import CustomBreadcrumbs from "@main/components/Breadcrumbs/CustomBreadcrumbs";


const BuySellBook = () => {
  
  const [statePurchase, dispatchPurchase] = useReducer(BookPurchaseReducer,BookPurchaseReducerInitialState);
  const [stateSale, dispatchSale] = useReducer(SalePurchaseReducer,BookSaleReducerInitialState);
  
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

  const toggleDrawerSale = useCallback(() => {
    dispatchSale({
      type: SELL_BOOK_ACTIONS.OPEN_DRAWER_SALES
    })
  },[])

  const toggleDrawerFilterSale = useCallback(() => {
    dispatchSale({
      type: SELL_BOOK_ACTIONS.OPEN_DRAWER_FILTER_SALES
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

  const editSale = useCallback((purchaseEdit: ISaleOperationsResult) => {
    dispatchSale({
      type: SELL_BOOK_ACTIONS.EDIT_SALES,
      payload:{
        editSaleRecord: {
          alicuota: purchaseEdit.alicuota,
          base: purchaseEdit.base,
          invoice_date: purchaseEdit.invoice_date,
          nro_control: purchaseEdit.nro_control,
          nro_invoice_sale: purchaseEdit.nro_invoice_sale,
          nro_rif: purchaseEdit.nro_rif,
          exempt_sales: purchaseEdit.exempt_sales,
          razon_social: purchaseEdit.razon_social,
          tax_iva: purchaseEdit.tax_iva,
          total_sales_with_iva: purchaseEdit.total_sales_with_iva,
          islr_retained_buyer: purchaseEdit.islr_retained_buyer,
          iva_retained_buyer: purchaseEdit.iva_retained_buyer,
          type_transaction: purchaseEdit.type_transaction,
          id: purchaseEdit.id
        }
      }
    })
  },[])

  return (
    <Container fluid>
      <Row>
        <Col>
          <CustomBreadcrumbs
              items={[
                  'Contaduria',
                  'Libro Compra y Venta'
              ]} 
          />
        </Col>
      </Row>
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
              {activeKey === 'compras' && (
                <PurchaseBookComponent
                  dispatchPurchase={dispatchPurchase}
                  idPeriod={companySelector.currentCompany.idPeriod}
                  state={statePurchase}
                  toggleDrawer={toggleDrawerPurchase}
                  toggleDrawerFilterPurchase={toggleDrawerFilterPurchase}
                  editPurchase={editPurchase}
                />
              )}
            </Tab>
            <Tab eventKey="ventas" title="Ventas">
              {activeKey === 'ventas' && (
                <SaleBookComponent
                  editSale={editSale}
                  dispatchSale={dispatchSale}
                  idPeriod={companySelector.currentCompany.idPeriod}
                  state={stateSale}
                  toggleDrawer={toggleDrawerSale}
                  toggleDrawerFilterSale={toggleDrawerFilterSale}
                />
              )}
            </Tab>
          </CustomTabs>
        </Col>
      </Row>
      <DrawerPurchaseBook 
        toggleDrawer={toggleDrawerPurchase}
        isOpen={statePurchase.isOpenDrawePurchase}
        dispatchPurchase={dispatchPurchase}
        editPurchase={statePurchase.editPurchaseRecord}
      />
      <DrawerPurchaseFilterBook
        toggleDrawer={toggleDrawerFilterPurchase}
        dispatchPurchase={dispatchPurchase}
        state={statePurchase}
      />
      <DrawerSaleBook 
        dispatchSale={dispatchSale}
        editSale={stateSale.editSaleRecord}
        isOpen={stateSale.isOpenDrawerSale}
        toggleDrawer={toggleDrawerSale}
      />

      <DrawerSalesFilterBook
        dispatchSale={dispatchSale}
        state={stateSale}
        toggleDrawer={toggleDrawerFilterSale} 
      />
    </Container>
  )
}

export default BuySellBook