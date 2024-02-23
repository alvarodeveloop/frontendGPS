import React, { useCallback, useEffect, useReducer, useRef, useState } from "react"
import LoadingComponent from "@main/components/Loading/LoadingComponent"
import buySellBookRoutes from "@main/api/routes/buySellBook.routes"
import { GENERAL_TOAST_ERROR_MESSAGE, displayToastErrorMessages, displayToastSuccessMessages } from "@main/utils/generalConfigsToast"
import { Col, Row } from "react-bootstrap"
import CustomButton from "@main/components/Buttons/Button"
import { CartPlus } from "react-bootstrap-icons"
import './css/PurchaseBookDesktopComponents.scss'
import { IPurchaseBookDesktopComponent } from "./types/PurchaseBookComponent.dto"
import CustomPagination from "@main/components/Pagination/CustomPagination"
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import TablePurchasesBookComponent from "../TablePurchasesBookComponent/TablePurchasesBookComponent"
import { APPLY_FULL_CHANGE } from "@main/utils/constants"
import { PurchaseAccordionMobileBookComponent } from "../PurchaseAccordionMobileBookComponent/PurchaseAccordionMobileBookComponent"
import TablePurchaseBookTotal from "./component/TablePurchaseBookTotal"
import { BUY_BOOK_ACTIONS } from "@main/pages/BuySellBook/reducer/buyBook.actions"
import { IDeleteRecordPurchaseBook, IPurchaseOperationsResult } from "@main/pages/BuySellBook/types/BuySellBook.dto"
import { BookPurchaseReducer, BookPurchaseReducerInitialState } from "@main/pages/BuySellBook/reducer/buyBook.reducer"
import DrawerPurchaseBook from "../DrawerPurchasesBook/DrawerPurchaseBook"
import DrawerPurchaseFilterBook from "../DrawerPurchaseFilterBook/DrawerPurchaseFilterBook"
import ModalDelete from "@main/components/ModalDelete/ModalDelete"


ChartJS.register(ArcElement, Tooltip, Legend);

const PurchaseBookComponent: React.FC<IPurchaseBookDesktopComponent> = ({
    idPeriod
}) => {

    const [isOpenModal, setIsOpenModal] = useState<boolean>(false)
    const [state, dispatch] = useReducer(BookPurchaseReducer,BookPurchaseReducerInitialState);
    const idPeriodRef = useRef(idPeriod);

    const fetchData = useCallback(async () => {
        try {
        
            const result = await buySellBookRoutes.getPurchases(state.customFilters);
            let totalSumGraphics = undefined;
            let lastMonthRecords = undefined;
            if(state.customFilters.isFullFetched){
                const fetchPromises = await Promise.all([
                    buySellBookRoutes.getSumTotalPurchase(state.customFilters),
                    buySellBookRoutes.getLastMonthRecords(0)

                ])
                totalSumGraphics = fetchPromises[0].data
                lastMonthRecords = fetchPromises[1].data
            }

            dispatch({
                type: BUY_BOOK_ACTIONS.FETCHED_PURCHASES,
                payload: {
                    isLoading: false,
                    purchases: result.data.purchases,
                    shouldFetchPurchases: false,
                    totalPurchases: result.data.total,
                    graphicResults: totalSumGraphics,
                    lastMonthRecords
                }
            })
        } catch (error) {
            displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE);
        }finally{
            localStorage.removeItem(APPLY_FULL_CHANGE);
        }
    },[dispatch, state.customFilters]);

    useEffect(() => {
        if(state.shouldFetchPurchases){
            fetchData();
        }
    },[state.shouldFetchPurchases, fetchData])

    useEffect(() =>{

        if(idPeriod !== idPeriodRef.current){
            dispatch({
                type: BUY_BOOK_ACTIONS.FETCH_PURCHASES
            });
            idPeriodRef.current = idPeriod;
        }
    },[dispatch,idPeriod])

    const handleChangePagination = (offset: number) => {
            dispatch({
                type: BUY_BOOK_ACTIONS.FETCH_PURCHASES_BY_PAGINATION,
                payload:{
                    customFilters: {
                        ...state.customFilters,
                        offset
                    }
                }
            })
    }

    const displayModalDeleteHandler = () => {
        setIsOpenModal(!isOpenModal);
    }

    const deletePurchaseHandler = (param: IDeleteRecordPurchaseBook) => {
        dispatch({
            type: BUY_BOOK_ACTIONS.DELETE_PURCHASE_RECORD,
            payload: {
                deleteRecord: param
            }
        })

        displayModalDeleteHandler()
    }

    const deletePurchaseActionHandler = async (id: number) => {
        try {
            await buySellBookRoutes.deletePurchase(id);
            displayToastSuccessMessages('Compra anulada con éxito');
            displayModalDeleteHandler()
            dispatch({
                type: BUY_BOOK_ACTIONS.FETCH_PURCHASES
            })
        } catch (error) {
            displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE)
        }
    }

    const toggleDrawer = useCallback(() => {
    dispatch({
      type: BUY_BOOK_ACTIONS.OPEN_DRAWER_PURCHASE
    })
  },[])

  
  const toggleDrawerFilter = useCallback(() => {
    dispatch({
      type: BUY_BOOK_ACTIONS.OPEN_DRAWER_FILTER_PURCHASE
    })
  },[])

  const editPurchase = useCallback((purchaseEdit: IPurchaseOperationsResult) => {
    dispatch({
      type: BUY_BOOK_ACTIONS.EDIT_PURCHASE,
      payload:{
        editPurchaseRecord: {
          alicuota: purchaseEdit.alicuota,
          address_provider: '',
          is_special_provider: 0,
          phone_provider: '',
          base: purchaseEdit.base,
          invoice_date: purchaseEdit.invoice_date,
          nro_control: purchaseEdit.nro_control,
          nro_invoice_purchase: purchaseEdit.nro_invoice_purchase,
          nro_rif: purchaseEdit.rif_provider,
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
        <>
            {state.isLoading && <LoadingComponent />}
            <Row className='justify-content-between mt-4 align-items-center g-0'>
                <TablePurchaseBookTotal 
                    state={state}
                />
                <Col xl={3} className="graphicDoughnutContainer d-none d-xl-flex justify-content-center">
                    <Doughnut
                        data={{
                            labels: [
                                'COMPRAS INTERNAS NO GRAVADAS',
                                'COMPRAS CON ALICUOTA GENERAL',
                                'TOTAL IVA'
                            ],
                            datasets: [{
                                label: 'Total: ',
                                data:[
                                    state.graphicResults.total_without_iva,
                                    state.graphicResults.total_base,
                                    state.graphicResults.total_iva
                                ],
                                backgroundColor: [
                                    '#fed7aa',
                                    '#14b8a6',
                                    '#374151'
                                ],
                                borderWidth: 1,
                            }]
                        }}
                    />
                </Col>
                <Col md={4} lg={3} 
                    className='mt-4'
                >
                    <CustomButton
                        size="sm"
                        color='main'
                        text={<span>Crear nueva compra <CartPlus /></span>}
                        type='button'
                        block
                        onClick={toggleDrawer} 
                    />
                    <CustomButton
                        size="sm"
                        color='secondary'
                        text='Aplicar Filtros'
                        className="mt-2"
                        type='button'
                        block
                        onClick={toggleDrawerFilter} 
                    />
                </Col>
            </Row>
            <br/>
            <TablePurchasesBookComponent 
                editPurchase={editPurchase}
                state={state}
                deletePurchaseHandler={deletePurchaseHandler}
            />
            <PurchaseAccordionMobileBookComponent 
                editPurchase={editPurchase}
                state={state}
                deletePurchaseHandler={deletePurchaseHandler}
            />
            <Row className='justify-content-center justify-content-md-between p-4 pd-lg-0'>
                <Col xs={12} lg={2} md={3} className='text-center mt-2 mt-md-4 mt-lg-0'>
                    Total de registros: <b>{state.totalPurchases}</b>
                </Col>
                <Col xs={8} md={2} lg={2} className="mt-4 mt-lg-0 d-flex justify-content-center">
                    <CustomPagination 
                        limit={state.customFilters.limit}
                        onPageChange={handleChangePagination}
                        totalRecords={state.totalPurchases}
                        currentPage={state.customFilters.offset}
                    />
                </Col>
            </Row>
            <ModalDelete 
                onCloseModal={displayModalDeleteHandler}
                idDelete={state.deleteRecord.id}
                title="Eliminar Compra"
                deleteFunction={deletePurchaseActionHandler}
                isOpenModal={isOpenModal}
            />
            <DrawerPurchaseBook 
                toggleDrawer={toggleDrawer}
                isOpen={state.isOpenDrawePurchase}
                dispatchPurchase={dispatch}
                editPurchase={state.editPurchaseRecord}
                lastMonthRecords={state.lastMonthRecords}
            />
            <DrawerPurchaseFilterBook
                toggleDrawer={toggleDrawerFilter}
                dispatchPurchase={dispatch}
                state={state}
            />
        </>
    )
}

export default PurchaseBookComponent