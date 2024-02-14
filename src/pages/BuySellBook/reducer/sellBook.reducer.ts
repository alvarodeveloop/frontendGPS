import { IFormSaleBook } from "../components/sale/SaleFormComponent/types/SaleBookFormComponent.dto";
import { ICustomFiltersPurchaseBook, IDeleteRecordPurchaseBook, IInitalReducerSaleBook, ISaleBookActionReducer } from "../types/BuySellBook.dto";
import { SELL_BOOK_ACTIONS } from "./sellBook.actions";

const initialEditSaleRecord: IFormSaleBook = {
    alicuota: 0,
    base: 0,
    invoice_date: '',
    nro_control: '',
    nro_invoice_sale: '',
    nro_rif: '',
    razon_social: '',
    tax_iva: 0,
    exempt_sales: 0,
    islr_retained_buyer: 0,
    iva_retained_buyer: 0,
    total_sales_with_iva: 0,
    type_transaction: '',
    id: 0
}

const initialCustomFiltersPurchaseBook : ICustomFiltersPurchaseBook = {
    fromDate: '',
    limit: 6,
    nroControl: '',
    nroInvoice: '',
    offset: 1,
    toDate: '',
    isFullFetched: 1,
    type_transaction: ''
}

const InitialDeleteRecord : IDeleteRecordPurchaseBook = {
    id: 0,
    nroInvoice: ''
}

export const BookSaleReducerInitialState: IInitalReducerSaleBook = {
    isLoading: false,
    sales: [],
    isOpenDrawerSale: false,
    isOpenDrawerFilterSale: false,
    shouldFetchSales: true,
    editSaleRecord: initialEditSaleRecord,
    customFilters: initialCustomFiltersPurchaseBook,
    totalSales: 0,
    graphicResults: {
        total_iva: undefined,
        total_base: undefined,
        total_without_iva: undefined
    },
    deleteRecord: InitialDeleteRecord
} 

export const SalePurchaseReducer =  (state: IInitalReducerSaleBook,action: ISaleBookActionReducer): IInitalReducerSaleBook => {
    const {payload, type} = action;

    const parsePayload = payload as IInitalReducerSaleBook;

    switch (type) {
        case SELL_BOOK_ACTIONS.FETCH_SALES:
            return {
                ...state, 
                isLoading: true, 
                isOpenDrawerSale: false, 
                shouldFetchSales: true,
                customFilters: {
                    ...state.customFilters,
                    offset: 1,
                    isFullFetched: parsePayload?.customFilters.isFullFetched ?? 1
                }
            }
        case SELL_BOOK_ACTIONS.FETCHED_SALES:
            return {
                ...state, 
                isLoading: false, 
                sales: parsePayload.sales, 
                totalSales: parsePayload.totalSales ?? state.totalSales,
                graphicResults: parsePayload.graphicResults ?? state.graphicResults,
                deleteRecord: InitialDeleteRecord,
                shouldFetchSales: false
            }
        case SELL_BOOK_ACTIONS.OPEN_DRAWER_SALES:
            if(state.isOpenDrawerSale) {
                return {
                    ...state, 
                    isOpenDrawerSale: !state.isOpenDrawerSale, 
                    editSaleRecord: initialEditSaleRecord
                } 
            }
            return {
                ...state, 
                isOpenDrawerSale: !state.isOpenDrawerSale
            }
        case SELL_BOOK_ACTIONS.OPEN_DRAWER_FILTER_SALES:
            return {
                ...state, 
                isOpenDrawerFilterSale: !state.isOpenDrawerFilterSale
            }
        case SELL_BOOK_ACTIONS.CLEAR_DRAWER_FILTER_SALES:
            return {
                ...state, 
                isOpenDrawerFilterSale: !state.isOpenDrawerFilterSale,
                customFilters: initialCustomFiltersPurchaseBook,
                shouldFetchSales: true
            } 
        case SELL_BOOK_ACTIONS.APPLY_FILTER_SALES:
            return {
                ...state, 
                isOpenDrawerFilterSale: !state.isOpenDrawerFilterSale,
                customFilters: {
                    ...state.customFilters,
                    fromDate: parsePayload.customFilters.fromDate,
                    nroControl: parsePayload.customFilters.nroControl,
                    nroInvoice: parsePayload.customFilters.nroInvoice,
                    toDate: parsePayload.customFilters.toDate,
                    type_transaction: parsePayload.customFilters.type_transaction
                },
                shouldFetchSales: true
            } 
        case SELL_BOOK_ACTIONS.EDIT_SALES:
            return {
                ...state, 
                isOpenDrawerSale: !state.isOpenDrawerSale, 
                editSaleRecord: parsePayload.editSaleRecord
            }
        case SELL_BOOK_ACTIONS.FETCH_SALES_BY_PAGINATION:
            return {
                ...state, 
                customFilters: {
                    ...state.customFilters,
                    offset: parsePayload.customFilters.offset,
                    isFullFetched: 0
                }, 
                shouldFetchSales: true
            }
        case SELL_BOOK_ACTIONS.DELETE_SALES_RECORD:
            return {
                ...state, 
                deleteRecord: {
                    id: parsePayload.deleteRecord.id,
                    nroInvoice: parsePayload.deleteRecord.nroInvoice,
                }, 
            }
        default: 
            return state
    }
}   