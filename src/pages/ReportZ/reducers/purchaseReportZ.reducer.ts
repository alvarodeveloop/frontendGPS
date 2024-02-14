import { ICustomFiltersPurchaseReportZ, IDeleteRecordPurchaseReportZ, IFormPurchaseReportZ, IInitalReducerPurchaseReportZ } from "../components/PurchaseReportZComponent/types/PurchaseReportZComponent.dto"
import { PURCHASE_REPORT_Z_ACTIONS } from "./purchaseReportZ.actions"

export interface IPurchaseReportZActionReducer {
    type: PURCHASE_REPORT_Z_ACTIONS;
    payload?: Partial<IInitalReducerPurchaseReportZ>;
}

const initialEditPurchaseReportZ: IFormPurchaseReportZ = {
    alicuota: 0,
    base: 0,
    invoice_date: '',
    nro_control_purchase: '',
    invoice_nro_purchase: null,
    nro_rif: '',
    total: 0,
    razon_social: '',
    tax_iva: 0,
    excempt_amount: 0,
    type_transaction: '',
    id: 0
}

const initialCustomFiltersPurchaseBook : ICustomFiltersPurchaseReportZ = {
    fromDate: '',
    limit: 6,
    nroControl: '',
    nroInvoice: null,
    offset: 1,
    toDate: '',
    isFullFetched: 1,
    type_transaction: '',
    razon_social: '',
    nro_rif: '',
}

const InitialDeleteRecord : IDeleteRecordPurchaseReportZ = {
    id: 0,
}

export const PurchaseReportZInitialState: IInitalReducerPurchaseReportZ = {
    isLoading: false,
    purchases: [],
    isOpenDrawePurchase: false,
    isOpenDrawerFilterPurchase: false,
    shouldFetchPurchases: true,
    editPurchaseRecord: initialEditPurchaseReportZ,
    customFilters: initialCustomFiltersPurchaseBook,
    totalPurchases: 0,
    graphicResults: {
        total_iva: undefined,
        total_base: undefined,
        total_without_iva: undefined
    },
    deleteRecord: InitialDeleteRecord
} 

export const PurchaseReportZReducer =  (state: IInitalReducerPurchaseReportZ,action: IPurchaseReportZActionReducer): IInitalReducerPurchaseReportZ => {
    const {payload, type} = action;

    const parsePayload = payload as IInitalReducerPurchaseReportZ;

    switch (type) {
        case PURCHASE_REPORT_Z_ACTIONS.FETCH_PURCHASES:
            return {
                ...state, 
                isLoading: true, 
                isOpenDrawePurchase: false, 
                shouldFetchPurchases: true,
                customFilters: {
                    ...state.customFilters,
                    offset: 1,
                    isFullFetched: parsePayload?.customFilters.isFullFetched ?? 1
                }
            }
        case PURCHASE_REPORT_Z_ACTIONS.FETCHED_PURCHASES:
            return {
                ...state, 
                isLoading: false, 
                purchases: parsePayload.purchases, 
                totalPurchases: parsePayload.totalPurchases ?? state.totalPurchases,
                graphicResults: parsePayload.graphicResults ?? state.graphicResults,
                deleteRecord: InitialDeleteRecord,
                shouldFetchPurchases: false
            }
        case PURCHASE_REPORT_Z_ACTIONS.OPEN_DRAWER_PURCHASE:
            if(state.isOpenDrawePurchase) {
                return {
                    ...state, 
                    isOpenDrawePurchase: !state.isOpenDrawePurchase, 
                    editPurchaseRecord: initialEditPurchaseReportZ
                } 
            }
            return {
                ...state, 
                isOpenDrawePurchase: !state.isOpenDrawePurchase
            }
        case PURCHASE_REPORT_Z_ACTIONS.OPEN_DRAWER_FILTER_PURCHASE:
            return {
                ...state, 
                isOpenDrawerFilterPurchase: !state.isOpenDrawerFilterPurchase
            }
        case PURCHASE_REPORT_Z_ACTIONS.CLEAR_DRAWER_FILTER_PURCHASE:
            return {
                ...state, 
                isOpenDrawerFilterPurchase: !state.isOpenDrawerFilterPurchase,
                customFilters: initialCustomFiltersPurchaseBook,
                shouldFetchPurchases: true
            } 
        case PURCHASE_REPORT_Z_ACTIONS.APPLY_FILTER_PURCHASE:
            return {
                ...state, 
                isOpenDrawerFilterPurchase: !state.isOpenDrawerFilterPurchase,
                customFilters: {
                    ...state.customFilters,
                    fromDate: parsePayload.customFilters.fromDate,
                    nroControl: parsePayload.customFilters.nroControl,
                    nroInvoice: parsePayload.customFilters.nroInvoice,
                    toDate: parsePayload.customFilters.toDate,
                    type_transaction: parsePayload.customFilters.type_transaction,
                    razon_social: parsePayload.customFilters.razon_social,
                    nro_rif: parsePayload.customFilters.nro_rif,
                },
                shouldFetchPurchases: true
            } 
        case PURCHASE_REPORT_Z_ACTIONS.EDIT_PURCHASE:
            return {
                ...state, 
                isOpenDrawePurchase: !state.isOpenDrawePurchase, 
                editPurchaseRecord: parsePayload.editPurchaseRecord
            }
        case PURCHASE_REPORT_Z_ACTIONS.FETCH_PURCHASES_BY_PAGINATION:
            return {
                ...state, 
                customFilters: {
                    ...state.customFilters,
                    offset: parsePayload.customFilters.offset,
                    isFullFetched: 0
                }, 
                shouldFetchPurchases: true
            }

        case PURCHASE_REPORT_Z_ACTIONS.DELETE_PURCHASE_RECORD:
            return {
                ...state, 
                deleteRecord: {
                    id: parsePayload.deleteRecord.id
                }, 
            }
        default: 
            return state
    }
}   