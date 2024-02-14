import { ICustomFiltersSaleReportZ, IDeleteRecordSaleReportZ, IFormSaleReportZ, IInitalReducerSaleReportZ } from "../components/SalesReportZComponent/types/SaleReportZComponent.dto";
import { SALE_REPORT_Z_ACTIONS } from "./saleReportZ.action";

export interface ISaleReportZActionReducer {
    type: SALE_REPORT_Z_ACTIONS;
    payload?: Partial<IInitalReducerSaleReportZ>;
}

const initialEditSaleReportZ: IFormSaleReportZ = {
    alicuota: 0,
    base: 0,
    invoice_date: '',
    creditNote: [],
    invoice_nro: 0,
    iva_retained_buyer: 0,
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
    nroInvoice: 0,
    offset: 1,
    toDate: '',
    isFullFetched: 1,
    type_transaction: '',
    begin_invoice_number: 0,
    until_invoice_number: 0

}

const InitialDeleteRecord : IDeleteRecordSaleReportZ = {
    id: 0,
}

export const SaleReportZInitialState: IInitalReducerSaleReportZ = {
    isLoading: false,
    sales: [],
    isOpenDraweSale: false,
    isOpenDrawerFilterSale: false,
    shouldFetchSales: true,
    editSaleRecord: initialEditSaleReportZ,
    customFilters: initialCustomFiltersSaleBook,
    totalSales: 0,
    graphicResults: {
        total_iva: undefined,
        total_base: undefined,
        total_without_iva: undefined
    },
    deleteRecord: InitialDeleteRecord,
    creditNotesDisplay: []
} 

export const SaleReportZReducer =  (state: IInitalReducerSaleReportZ,action: ISaleReportZActionReducer): IInitalReducerSaleReportZ => {
    const {payload, type} = action;

    const parsePayload = payload as IInitalReducerSaleReportZ;

    switch (type) {
        case SALE_REPORT_Z_ACTIONS.FETCH_SALE:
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
        case SALE_REPORT_Z_ACTIONS.FETCHED_SALE:
            return {
                ...state, 
                isLoading: false, 
                sales: parsePayload.sales, 
                totalSales: parsePayload.totalSales ?? state.totalSales,
                graphicResults: parsePayload.graphicResults ?? state.graphicResults,
                deleteRecord: InitialDeleteRecord,
                shouldFetchSales: false
            }
        case SALE_REPORT_Z_ACTIONS.OPEN_DRAWER_SALE:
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
        case SALE_REPORT_Z_ACTIONS.OPEN_DRAWER_FILTER_SALE:
            return {
                ...state, 
                isOpenDrawerFilterSale: !state.isOpenDrawerFilterSale
            }
        case SALE_REPORT_Z_ACTIONS.CLEAR_DRAWER_FILTER_SALE:
            return {
                ...state, 
                isOpenDrawerFilterSale: !state.isOpenDrawerFilterSale,
                customFilters: initialCustomFiltersSaleBook,
                shouldFetchSales: true
            } 
        case SALE_REPORT_Z_ACTIONS.APPLY_FILTER_SALE:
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
                    begin_invoice_number: parsePayload.customFilters.begin_invoice_number,
                    until_invoice_number: parsePayload.customFilters.until_invoice_number
                },
                shouldFetchSales: true
            } 
        case SALE_REPORT_Z_ACTIONS.EDIT_SALE:
            return {
                ...state, 
                isOpenDraweSale: !state.isOpenDraweSale, 
                editSaleRecord: parsePayload.editSaleRecord
            }
        case SALE_REPORT_Z_ACTIONS.FETCH_SALE_BY_PAGINATION:
            return {
                ...state, 
                customFilters: {
                    ...state.customFilters,
                    offset: parsePayload.customFilters.offset,
                    isFullFetched: 0
                }, 
                shouldFetchSales: true
            }

        case SALE_REPORT_Z_ACTIONS.DELETE_SALE_RECORD:
            return {
                ...state, 
                deleteRecord: {
                    id: parsePayload.deleteRecord.id
                }, 
            }
        case SALE_REPORT_Z_ACTIONS.SET_CREDIT_NOTES_DISPLAY:
            return {
                ...state, 
                creditNotesDisplay: parsePayload.creditNotesDisplay
            }
        default: 
            return state
    }
}   