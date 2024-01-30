import React, { useCallback, useEffect, useState } from "react"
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
import ModalDeletePurchaseBookComponent from "../ModalDeletePurchase/ModalDeletePurchaseBook.component"
import { BUY_BOOK_ACTIONS } from "@main/pages/BuySellBook/reducer/buyBook.actions"
import { IDeleteRecordPurchaseBook } from "@main/pages/BuySellBook/types/BuySellBook.dto"


ChartJS.register(ArcElement, Tooltip, Legend);

const PurchaseBookComponent: React.FC<IPurchaseBookDesktopComponent> = ({
    dispatchPurchase,
    idPeriod,
    state,
    toggleDrawer,
    editPurchase,
    toggleDrawerFilterPurchase
}) => {

    const [isOpenModal, setIsOpenModal] = useState<boolean>(false)

    const fetchData = useCallback(async () => {
        try {
        
            const result = await buySellBookRoutes.getPurchases(idPeriod, state.customFilters);
            let sumGraphics = undefined;
        
            if(state.customFilters.isFullFetched){
                const totalSumGraphics = await buySellBookRoutes.getSumTotalPurchase(idPeriod,state.customFilters);
                sumGraphics = totalSumGraphics.data
            }

            dispatchPurchase({
                type: BUY_BOOK_ACTIONS.FETCHED_PURCHASES,
                payload: {
                    isLoading: false,
                    purchases: result.data.purchases,
                    shouldFetchPurchases: false,
                    totalPurchases: result.data.total,
                    graphicResults: sumGraphics,
                    customFilters: {
                        ...state.customFilters,
                        offset: APPLY_FULL_CHANGE ? 1 : state.customFilters.offset
                    }
                }
            })
        } catch (error) {
            displayToastErrorMessages('Ha ocurrido un error buscando las compras, contacte con el administrador');
        }finally{
            localStorage.removeItem(APPLY_FULL_CHANGE);
        }
    },[dispatchPurchase, state.customFilters, idPeriod]);
    

    useEffect(() => {
        dispatchPurchase({
            type: BUY_BOOK_ACTIONS.FETCH_PURCHASES
        })
    },[dispatchPurchase]);

    useEffect(() => {
        if(state.shouldFetchPurchases){
            fetchData();
        }
    },[state.shouldFetchPurchases, fetchData])

    useEffect(() =>{
        const currentIdPeriod = localStorage.getItem(import.meta.env.VITE_ID_PERIOD_COMPANY_KEY) as string;    
        if(idPeriod !== +currentIdPeriod){
            dispatchPurchase({
                type: BUY_BOOK_ACTIONS.FETCH_PURCHASES
            });
        }
    },[dispatchPurchase,idPeriod])

    const handleChangePagination = (offset: number) => {
            dispatchPurchase({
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
        dispatchPurchase({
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
            dispatchPurchase({
                type: BUY_BOOK_ACTIONS.FETCH_PURCHASES
            })
        } catch (error) {
            displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE)
        }
    }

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
                        onClick={toggleDrawerFilterPurchase} 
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
            <ModalDeletePurchaseBookComponent 
                onCloseModal={displayModalDeleteHandler}
                deleteRecord={state.deleteRecord}
                deleteFunction={deletePurchaseActionHandler}
                isOpenModal={isOpenModal}
            />
        </>
    )
}

export default PurchaseBookComponent