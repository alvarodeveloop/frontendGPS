import React, { useCallback, useEffect, useState } from "react"
import LoadingComponent from "@main/components/Loading/LoadingComponent"
import buySellBookRoutes from "@main/api/routes/buySellBook.routes"
import { GENERAL_TOAST_ERROR_MESSAGE, displayToastErrorMessages, displayToastSuccessMessages } from "@main/utils/generalConfigsToast"
import { Col, Row } from "react-bootstrap"
import CustomButton from "@main/components/Buttons/Button"
import './css/SaleBookDesktopComponents.scss'
import { ISaleBookDesktopComponent } from "./types/SaleBookComponent.dto"
import CustomPagination from "@main/components/Pagination/CustomPagination"
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import ModalDeleteSaleBookComponent from "../ModalDeleteSale/ModalDeleteSaleBook"
import { SELL_BOOK_ACTIONS } from "@main/pages/BuySellBook/reducer/sellBook.actions"
import { IDeleteRecordPurchaseBook } from "@main/pages/BuySellBook/types/BuySellBook.dto"
import TableSalesBookComponent from "../TableSalesBookComponent/TableSalePurchasesBookComponent"
import { SaleAccordionMobileBookComponent } from "../SaleAccordionMobileBookComponent/SaleAccordionMobileBookComponent"
import TableSaleBookTotal from "./component/TableSaleBookTotal"


ChartJS.register(ArcElement, Tooltip, Legend);

const SaleBookComponent: React.FC<ISaleBookDesktopComponent> = ({
    dispatchSale,
    idPeriod,
    state,
    toggleDrawer,
    editSale,
    toggleDrawerFilterSale
}) => {

    const [isOpenModal, setIsOpenModal] = useState<boolean>(false)

    const fetchData = useCallback(async () => {
        try {
            const result = await buySellBookRoutes.getSales(idPeriod, state.customFilters);
            let sumGraphics = undefined;

            if(state.customFilters.isFullFetched){
                const totalSumGraphics = await buySellBookRoutes.getSumTotalSales(idPeriod,state.customFilters);
                sumGraphics = totalSumGraphics.data
            }
            dispatchSale({
                type: SELL_BOOK_ACTIONS.FETCHED_SALES,
                payload: {
                    isLoading: false,
                    sales: result.data.sales,
                    shouldFetchSales: false,
                    totalSales: result.data.total,
                    graphicResults: sumGraphics
                }
            })
        } catch (error) {
            displayToastErrorMessages('Ha ocurrido un error buscando las ventas, contacte con el administrador');
        }
    },[dispatchSale,state.customFilters,idPeriod]);

    useEffect(() => {
        dispatchSale({
                type: SELL_BOOK_ACTIONS.FETCH_SALES
        })
    },[dispatchSale]);

    useEffect(() => {
        if(state.shouldFetchSales){
            fetchData();
        }
    },[state.shouldFetchSales, fetchData])

    useEffect(() => {
        const currentPeriod = localStorage.getItem(import.meta.env.VITE_ID_PERIOD_COMPANY_KEY) as string;
        if(idPeriod !== +currentPeriod){
            dispatchSale({
                type: SELL_BOOK_ACTIONS.FETCH_SALES
            })
        }
    },[idPeriod,dispatchSale])

    const handleChangePagination = (offset: number) => {
            dispatchSale({
                type: SELL_BOOK_ACTIONS.FETCH_SALES_BY_PAGINATION,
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

    const deleteSaleHandler = (param: IDeleteRecordPurchaseBook) => {
        dispatchSale({
            type: SELL_BOOK_ACTIONS.DELETE_SALES_RECORD,
            payload: {
                deleteRecord: param
            }
        })

        displayModalDeleteHandler()
    }

    const deleteSaleActionHandler = async (id: number) => {
        try {
            await buySellBookRoutes.deleteSales(id);
            displayToastSuccessMessages('Venta anulada con éxito');
            displayModalDeleteHandler()
            dispatchSale({
                type: SELL_BOOK_ACTIONS.FETCH_SALES
            })
        } catch (error) {
            displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE)
        }
    }

    return (
        <>
            {state.isLoading && <LoadingComponent />}
            <Row className='justify-content-between mt-4 align-items-center g-0'>
                <TableSaleBookTotal 
                    state={state}
                />
                <Col xl={3} className="graphicDoughnutContainer d-none d-xl-flex justify-content-center">
                    <Doughnut
                        data={{
                            labels: [
                                'VENTAS INTERNAS NO GRAVADAS',
                                'GENERAL',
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
                        text={<span>Crear nueva Venta</span>}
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
                        onClick={toggleDrawerFilterSale} 
                    />
                </Col>
            </Row>
            <br/>
            <TableSalesBookComponent 
                editSale={editSale}
                state={state}
                deleteSaleHandler={deleteSaleHandler}
            />
            <SaleAccordionMobileBookComponent
                editSale={editSale}
                state={state}
                deleteSaleHandler={deleteSaleHandler}
            />
            <Row className='justify-content-center justify-content-md-between p-4 pd-lg-0'>
                <Col xs={12} lg={2} md={3} className='text-center mt-2 mt-md-4 mt-lg-0'>
                    Total de registros: <b>{state.totalSales}</b>
                </Col>
                <Col xs={8} md={2} lg={2} className="mt-4 mt-lg-0 d-flex justify-content-center">
                    <CustomPagination 
                        limit={state.customFilters.limit}
                        onPageChange={handleChangePagination}
                        totalRecords={state.totalSales}
                        currentPage={state.customFilters.offset}
                    />
                </Col>
            </Row>
            <ModalDeleteSaleBookComponent 
                onCloseModal={displayModalDeleteHandler}
                deleteRecord={state.deleteRecord}
                deleteFunction={deleteSaleActionHandler}
                isOpenModal={isOpenModal}
            />
        </>
    )
}

export default SaleBookComponent