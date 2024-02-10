import React, { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { PurchaseReportZInitialState, PurchaseReportZReducer } from '../../reducers/purchaseReportZ.reducer'
import { IFormPurchaseReportZ, IPurchaseReportZComponent } from './types/PurchaseReportZComponent.dto';
import reportZRoutes from '@main/api/routes/reportZ.routes';
import { PURCHASE_REPORT_Z_ACTIONS } from '../../reducers/purchaseReportZ.actions';
import { GENERAL_TOAST_ERROR_MESSAGE, displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast';
import LoadingComponent from '@main/components/Loading/LoadingComponent';
import TablePurchaseReportZTotal from './components/TablePurchaseReportZTotal';
import { Col, Row } from 'react-bootstrap';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import CustomButton from '@main/components/Buttons/Button';
import CustomPagination from '@main/components/Pagination/CustomPagination';
import TablePurchaseReportZ from './components/TablePurchaseReportZ';
import ModalDelete from '@main/components/ModalDelete/ModalDelete';
import DrawerPurchaseReportZ from './components/DrawerPurchaseReportZ';
import DrawerPurchaseReportZFilter from './components/DrawerPurchaseReportZFilter';

ChartJS.register(ArcElement, Tooltip, Legend);

const PurchaseReportZComponent: React.FC<IPurchaseReportZComponent> = ({idPeriod}) => {
    const [state,dispatch] = useReducer(PurchaseReportZReducer,PurchaseReportZInitialState);
    const [isOpenModalDelete, setIsOpenModalDelete] = useState<boolean>(false);
    const idPeriodRef = useRef(idPeriod);

    const fetchData = useCallback(async () => {
        try {
            const result = await reportZRoutes.getPurchases(state.customFilters);
            let totalSumGraphics = undefined;
            if(state.customFilters.isFullFetched){
                totalSumGraphics = await reportZRoutes.getSumPurchases(state.customFilters);
                console.log(totalSumGraphics);
            }

            dispatch({
                type: PURCHASE_REPORT_Z_ACTIONS.FETCHED_PURCHASES,
                payload:{
                    isLoading: false,
                    purchases: result.data.purchases,
                    shouldFetchPurchases: false,
                    totalPurchases: result.data.total,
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
    },[state.customFilters])
    
    useEffect(() => {
        if(state.shouldFetchPurchases){
            fetchData();
        }
    },[state.shouldFetchPurchases, fetchData]);

    useEffect(() => {
        if(idPeriod !== idPeriodRef.current){
            dispatch({
                type: PURCHASE_REPORT_Z_ACTIONS.FETCH_PURCHASES
            })
            idPeriodRef.current = idPeriod
        }
    },[idPeriod])

    const handleChangePagination = (offset: number) => {
            dispatch({
                type: PURCHASE_REPORT_Z_ACTIONS.FETCH_PURCHASES_BY_PAGINATION,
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
      type: PURCHASE_REPORT_Z_ACTIONS.OPEN_DRAWER_PURCHASE
    })
  },[])

  const toggleDrawerFilter = useCallback(() => {
    dispatch({
      type: PURCHASE_REPORT_Z_ACTIONS.OPEN_DRAWER_FILTER_PURCHASE
    })
  },[])

  const editPurchase = useCallback((purchaseEdit: IFormPurchaseReportZ) => {
    dispatch({
      type: PURCHASE_REPORT_Z_ACTIONS.EDIT_PURCHASE,
      payload:{
        editPurchaseRecord: {
          alicuota: purchaseEdit.alicuota,
          base: purchaseEdit.base,
          invoice_date: purchaseEdit.invoice_date,
          nro_control_purchase: purchaseEdit.nro_control_purchase,
          excempt_amount: purchaseEdit.excempt_amount,
          nro_rif: purchaseEdit.nro_rif,
          invoice_nro_purchase: purchaseEdit.invoice_nro_purchase,
          razon_social: purchaseEdit.razon_social,
          tax_iva: purchaseEdit.tax_iva,
          total: purchaseEdit.total,
          type_transaction: purchaseEdit.type_transaction,
          id: purchaseEdit.id
        }
      }
    })
  },[])

    const displayModalDeleteHandler = () => {
        setIsOpenModalDelete(!isOpenModalDelete);
    }

    const deletePurchaseHandler = (param: number) => {
        dispatch({
            type: PURCHASE_REPORT_Z_ACTIONS.DELETE_PURCHASE_RECORD,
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
                type: PURCHASE_REPORT_Z_ACTIONS.FETCH_PURCHASES
            })
        } catch (error) {
            displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE)
        }
    }

    return (
        <>
            {state.isLoading && <LoadingComponent />}
            <Row className='justify-content-between mt-4 align-items-center g-0'>
                <TablePurchaseReportZTotal 
                    state={state}
                />
                <Col xl={3} className="graphicDoughnutContainer d-none d-xl-flex justify-content-center">
                    <Doughnut
                        data={{
                            labels: [
                                'COMPRAS INTERNAS NO GRAVADAS',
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
                        text={<span>Crear nueva Compra</span>}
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
            <TablePurchaseReportZ 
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
                deleteFunction={deletePurchaseActionHandler}
                isOpenModal={isOpenModalDelete}
                title='Eliminar Compra'
            />
            <DrawerPurchaseReportZ
                toggleDrawer={toggleDrawer}
                isOpen={state.isOpenDrawePurchase}
                dispatchPurchase={dispatch}
                editPurchase={state.editPurchaseRecord}
            />

            <DrawerPurchaseReportZFilter
                toggleDrawer={toggleDrawerFilter}
                dispatchPurchase={dispatch}
                state={state}
            />
        </>        
    )
}

export default PurchaseReportZComponent