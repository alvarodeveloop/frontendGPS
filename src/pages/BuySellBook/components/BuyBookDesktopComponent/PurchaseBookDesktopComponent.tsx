/* eslint-disable no-debugger */
import React, { useCallback, useEffect } from "react"
import LoadingComponent from "@main/components/Loading/LoadingComponent"
import buySellBookRoutes from "@main/api/routes/buySellBook.routes"
import { displayToastErrorMessages } from "@main/utils/generalConfigsToast"
import { BUY_BOOK_ACTIONS } from "../../reducer/buyBook.actions"
import { Col, Row, Table } from "react-bootstrap"
import CustomButton from "@main/components/Buttons/Button"
import { CartPlus } from "react-bootstrap-icons"
import './css/PurchaseBookDesktopComponents.scss'
import { IPurchaseBookDesktopComponent } from "./types/PurchaseBookDesktopComponent.dto"
import CustomPagination from "@main/components/Pagination/CustomPagination"
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import TablePurchasesBookComponent from "../TablePurchasesBookComponent/TablePurchasesBookComponent"
import { APPLY_FULL_CHANGE } from "@main/utils/constants"


ChartJS.register(ArcElement, Tooltip, Legend);

const PurchaseBookDesktopComponent: React.FC<IPurchaseBookDesktopComponent> = ({
    dispatchPurchase,
    idPeriod,
    state,
    toggleDrawer,
    editPurchase,
    toggleDrawerFilterPurchase
}) => {

    const fetchData = useCallback(async (idPeriod: number) => {
        try {
            const result = await buySellBookRoutes.getPurchases(idPeriod, state.customFilters);
            let sumGraphics = undefined;
            
            const isApplyFullChange = localStorage.getItem(APPLY_FULL_CHANGE);

            if(state.customFilters.isFullFetched || isApplyFullChange){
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
                    graphicResults: sumGraphics
                }
            })
        } catch (error) {
            displayToastErrorMessages('Ha ocurrido un error buscando las compras, contacte con el administrador');
        }finally{
            localStorage.removeItem(APPLY_FULL_CHANGE);
        }
    },[dispatchPurchase, state.customFilters]);

    useEffect(() => {
        
        fetchData(idPeriod);
    },[state.shouldFetchPurchases, fetchData,idPeriod])


    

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

    return (
        <>
            {state.isLoading && <LoadingComponent />}
            <Row className='justify-content-between mt-4 align-items-center g-0'>
                <Col className="d-lg-block d-none" lg={6}>
                    <Table bordered hover>
                        <thead className='customHeaderTotalTable'>
                            <tr>
                                <th colSpan={3}>Totales</th>
                            </tr>
                            <tr>
                                <th>RESUMEN</th>
                                <th>BASE IMPONIBLE</th>
                                <th>IMPUESTO</th>
                            </tr>
                        </thead>
                        <tbody className='text-center'>
                            <tr>
                                <td>COMPRAS INTERNAS NO GRAVADAS</td>
                                <td>{state.graphicResults.total_without_iva}</td>
                                <td>0</td>
                            </tr>
                            <tr>
                                <td>COMPRAS INTERNAS GRAVADAS POR ALICUOTA GENERAL</td>
                                <td>{state.graphicResults.total_base}</td>
                                <td>{state.graphicResults.total_iva}</td>
                            </tr>
                            <tr>
                                <td>TOTAL CREDITO FISCAL</td>
                                <td>{
                                        state.graphicResults.total_without_iva
                                        +
                                        state.graphicResults.total_base
                                    }
                                </td>
                                <td>{state.graphicResults.total_iva}</td>
                            </tr>
                        </tbody>
                    </Table>
                </Col>
                <Col lg={3} md={6} className="graphicDoughnutContainer">
                    <Doughnut
                        data={{
                            labels: [
                                'COMPRAS INTERNAS NO GRAVADAS',
                                'COMPRAS INTERNAS GRAVADAS POR ALICUOTA GENERAL',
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
            />
            <Row className='justify-content-between'>
                <Col lg={2} md={3} className='text-center'>
                    Total de registros: <b>{state.totalPurchases}</b>
                </Col>
                <Col xs={7} md={2} lg={2}>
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

export default PurchaseBookDesktopComponent