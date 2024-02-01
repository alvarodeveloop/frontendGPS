import React, { useCallback, useEffect, useReducer, useRef } from 'react'
import { PurchaseReportZInitialState, PurchaseReportZReducer } from '../../reducers/purchaseReportZ.reducer'
import { IPurchaseReportZComponent } from './types/PurchaseReportZComponent.dto';
import reportZRoutes from '@main/api/routes/reportZ.routes';
import { PURCHASE_REPORT_Z_ACTIONS } from '../../reducers/purchaseReportZ.actions';
import { GENERAL_TOAST_ERROR_MESSAGE, displayToastErrorMessages } from '@main/utils/generalConfigsToast';

const PurchaseReportZComponent: React.FC<IPurchaseReportZComponent> = ({idPeriod}) => {
    const [state,dispatch] = useReducer(PurchaseReportZReducer,PurchaseReportZInitialState);
    const idPeriodRef = useRef(idPeriod);

    const fetchData = useCallback(async () => {
        try {
            const result = await reportZRoutes.getPurchases(idPeriod,state.customFilters);

            if(state.customFilters.isFullFetched){
                const totalSumGraphics = await reportZRoutes.getSumPurchases(idPeriod,state.customFilters);
                console.log(totalSumGraphics);
            }

            dispatch({
                type: PURCHASE_REPORT_Z_ACTIONS.FETCHED_PURCHASES,
                payload:{
                    isLoading: false,
                    purchases: result.data.purchases,
                    shouldFetchPurchases: false,
                    totalPurchases: result.data.total,
                }
            })
        } catch (error) {
            displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE);
        }
    },[idPeriod,state.customFilters])
    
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

    return (
        <div>compras report z</div>
    )
}

export default PurchaseReportZComponent