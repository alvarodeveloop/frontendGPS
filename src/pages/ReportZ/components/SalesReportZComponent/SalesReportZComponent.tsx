import React, { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import reportZRoutes from '@main/api/routes/reportZ.routes';
import { GENERAL_TOAST_ERROR_MESSAGE, displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast';
import LoadingComponent from '@main/components/Loading/LoadingComponent';
import { Col, Row } from 'react-bootstrap';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import CustomButton from '@main/components/Buttons/Button';
import CustomPagination from '@main/components/Pagination/CustomPagination';
import ModalDelete from '@main/components/ModalDelete/ModalDelete';
import DrawerPurchaseReportZFilter from './components/DrawerSaleReportZFilter';
import { ISaleReportZComponent, ISaleResultReportZ } from './types/SaleReportZComponent.dto';
import TableSaleReportZTotal from './components/TableSaleReportZTotal';
import { SaleReportZInitialState, SaleReportZReducer } from '../../reducers/saleReportZ.reducer';
import TableSaleReportZ from './components/TableSaleReportZ';
import DrawerSaleReportZ from './components/DrawerSaleReportZ';
import { SALE_REPORT_Z_ACTIONS } from '../../reducers/saleReportZ.action';
import ModalCreditNotes from '@main/components/ModalCreditNotes/ModalCreditNotes';

ChartJS.register(ArcElement, Tooltip, Legend);

const SaleReportZComponent: React.FC<ISaleReportZComponent> = ({idPeriod}) => {
    const [state,dispatch] = useReducer(SaleReportZReducer,SaleReportZInitialState);
    const [isOpenModalDelete, setIsOpenModalDelete] = useState<boolean>(false);
    const idPeriodRef = useRef(idPeriod);

    const fetchData = useCallback(async () => {
        try {
            const result = await reportZRoutes.getSales(state.customFilters);
            let totalSumGraphics = undefined;
            if(state.customFilters.isFullFetched){
                totalSumGraphics = await reportZRoutes.getSumSales(state.customFilters);
            }

            dispatch({
                type: SALE_REPORT_Z_ACTIONS.FETCHED_SALE,
                payload:{
                    isLoading: false,
                    sales: result.data.sales,
                    shouldFetchSales: false,
                    totalSales: result.data.total,
                    graphicResults:{
                        total_base: totalSumGraphics?.data.total_base ?? state.graphicResults.total_base,
                        total_iva: totalSumGraphics?.data.total_iva ?? state.graphicResults.total_iva,
                        total_without_iva: totalSumGraphics?.data.total_without_iva ?? state.graphicResults.total_without_iva, 
                        
                    }
                }
            })
        } catch (error) {
            displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE);
        }
    },[state.customFilters,state.graphicResults])
    
    useEffect(() => {
        if(state.shouldFetchSales){
            fetchData();
        }
    },[state.shouldFetchSales, fetchData]);

    useEffect(() => {
        if(idPeriod !== idPeriodRef.current){
            dispatch({
                type: SALE_REPORT_Z_ACTIONS.FETCH_SALE
            })
            idPeriodRef.current = idPeriod
        }
    },[idPeriod])

    const handleChangePagination = (offset: number) => {
            dispatch({
                type: SALE_REPORT_Z_ACTIONS.FETCH_SALE_BY_PAGINATION,
                payload:{
                    customFilters: {
                        ...state.customFilters,
                        offset
                    }
                }
            })
    }

    const toggleDrawer = useCallback(() => {
    dispatch({
      type: SALE_REPORT_Z_ACTIONS.OPEN_DRAWER_SALE
    })
  },[])

  const toggleDrawerFilter = useCallback(() => {
    dispatch({
      type: SALE_REPORT_Z_ACTIONS.OPEN_DRAWER_FILTER_SALE
    })
  },[])

  const editSale = useCallback((saleEdit: ISaleResultReportZ) => {
    dispatch({
      type: SALE_REPORT_Z_ACTIONS.EDIT_SALE,
      payload:{
        editSaleRecord: {
          alicuota: saleEdit.alicuota,
          base: saleEdit.base,
          invoice_date: saleEdit.invoice_date,
          excempt_amount: saleEdit.excempt_amount,
          razon_social: saleEdit.razon_social,
          tax_iva: saleEdit.tax_iva,
          total: saleEdit.total,
          type_transaction: saleEdit.type_transaction,
          id: saleEdit.id,
          creditNote: saleEdit.creditNotes,
          invoice_nro: saleEdit.invoice_nro,
          iva_retained_buyer: saleEdit.iva_retained_buyer
        }
      }
    })
  },[])

    const displayModalDeleteHandler = () => {
        setIsOpenModalDelete(!isOpenModalDelete);
    }

    const deletePurchaseHandler = (param: number) => {
        dispatch({
            type: SALE_REPORT_Z_ACTIONS.DELETE_SALE_RECORD,
            payload: {
                deleteRecord: {
                    id: param
                }
            }
        })

        displayModalDeleteHandler()
    }

    const deletePurchaseActionHandler = async (id: number) => {
        try {
            await reportZRoutes.deletePurchase(id);
            displayToastSuccessMessages('Compra eliminada con éxito');
            displayModalDeleteHandler()
            dispatch({
                type: SALE_REPORT_Z_ACTIONS.FETCH_SALE
            })
        } catch (error) {
            displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE)
        }
    }

    const closeModalCreditNotesHandler = () => {
        dispatch({
            type: SALE_REPORT_Z_ACTIONS.SET_CREDIT_NOTES_DISPLAY,
            payload: {
                creditNotesDisplay: []
            }
        })
    }

    return (
        <>
            {state.isLoading && <LoadingComponent />}
            <Row className='justify-content-between mt-4 align-items-center g-0'>
                <TableSaleReportZTotal 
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
                        onClick={toggleDrawerFilter} 
                    />
                </Col>
            </Row>
            <br/>
            <TableSaleReportZ 
                editSale={editSale}
                state={state}
                deleteSaleHandler={deletePurchaseHandler}
                dispatchSale={dispatch}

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
            <ModalDelete 
                onCloseModal={displayModalDeleteHandler}
                idDelete={state.deleteRecord.id}
                deleteFunction={deletePurchaseActionHandler}
                isOpenModal={isOpenModalDelete}
                title='Eliminar Compra'
            />
            <DrawerSaleReportZ
                toggleDrawer={toggleDrawer}
                isOpen={state.isOpenDraweSale}
                dispatchSale={dispatch}
                editSale={state.editSaleRecord}
            />

            <DrawerPurchaseReportZFilter
                toggleDrawer={toggleDrawerFilter}
                dispatchSale={dispatch}
                state={state}
            />
            <ModalCreditNotes
                creditNotes={state.creditNotesDisplay}
                isOpen={!!state.creditNotesDisplay.length}
                onCloseModalHandler={closeModalCreditNotesHandler}
                typeOperation={0} 
            />
        </>        
    )
}

export default SaleReportZComponent