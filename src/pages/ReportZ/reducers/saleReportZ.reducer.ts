import { ICustomFiltersSaleReportZ, IDeleteRecordSaleReportZ, IFormSaleReportZ, IInitalReducerSaleReportZ } from "../components/SalesReportZComponent/types/SaleReportZComponent.dto";
import { PURCHASE_REPORT_Z_ACTIONS } from "./purchaseReportZ.actions"

export interface ISaleReportZActionReducer {
    type: PURCHASE_REPORT_Z_ACTIONS;
    payload?: Partial<IInitalReducerSaleReportZ>;
}

const initialEditSaleReportZ: IFormSaleReportZ = {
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

const initialCustomFiltersSaleBook : ICustomFiltersSaleReportZ = {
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

const InitialDeleteRecord : IDeleteRecordSaleReportZ = {
    id: 0,
}

export const SaleReportZInitialState: IInitalReducerSaleReportZ = {
    isLoading: false,
    purchases: [],
    isOpenDraweSale: false,
    isOpenDrawerFilterSale: false,
    shouldFetchSales: true,
    editSaleRecord: initialEditSaleReportZ,
    customFilters: initialCustomFiltersSaleBook,
    totalSales: 0,
    graphicResults: {
        total_iva: 0,
        total_base: 0,
        total_without_iva: 0
    },
    deleteRecord: InitialDeleteRecord
} 

export const SaleReportZReducer =  (state: IInitalReducerSaleReportZ,action: ISaleReportZActionReducer): IInitalReducerSaleReportZ => {
    const {payload, type} = action;

    const parsePayload = payload as IInitalReducerSaleReportZ;

    switch (type) {
        case PURCHASE_REPORT_Z_ACTIONS.FETCH_PURCHASES:
            return {
                ...state, 
                isLoading: true, 
                isOpenDraweSale: false, 
                shouldFetchSales: true,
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
                totalSales: parsePayload.totalSales ?? state.totalSales,
                graphicResults: parsePayload.graphicResults ?? state.graphicResults,
                deleteRecord: InitialDeleteRecord,
                shouldFetchSales: false
            }
        case PURCHASE_REPORT_Z_ACTIONS.OPEN_DRAWER_PURCHASE:
            if(state.isOpenDraweSale) {
                return {
                    ...state, 
                    isOpenDraweSale: !state.isOpenDraweSale, 
                    editSaleRecord: initialEditSaleReportZ
                } 
            }
            return {
                ...state, 
                isOpenDraweSale: !state.isOpenDraweSale
            }
        case PURCHASE_REPORT_Z_ACTIONS.OPEN_DRAWER_FILTER_PURCHASE:
            return {
                ...state, 
                isOpenDrawerFilterSale: !state.isOpenDrawerFilterSale
            }
        case PURCHASE_REPORT_Z_ACTIONS.CLEAR_DRAWER_FILTER_PURCHASE:
            return {
                ...state, 
                isOpenDrawerFilterSale: !state.isOpenDrawerFilterSale,
                customFilters: initialCustomFiltersSaleBook,
                shouldFetchSales: true
            } 
        case PURCHASE_REPORT_Z_ACTIONS.APPLY_FILTER_PURCHASE:
            return {
                ...state, 
                isOpenDrawerFilterSale: !state.isOpenDrawerFilterSale,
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
                shouldFetchSales: true
            } 
        case PURCHASE_REPORT_Z_ACTIONS.EDIT_PURCHASE:
            return {
                ...state, 
                isOpenDraweSale: !state.isOpenDraweSale, 
                editSaleRecord: parsePayload.editSaleRecord
            }
        case PURCHASE_REPORT_Z_ACTIONS.FETCH_PURCHASES_BY_PAGINATION:
            return {
                ...state, 
                customFilters: {
                    ...state.customFilters,
                    offset: parsePayload.customFilters.offset,
                    isFullFetched: 0
                }, 
                shouldFetchSales: true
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