
import { IFormPurchaseBook } from "../components/purchase/PurchaseFormComponent/types/PurchaseBookFormComponent.dto";
import { ICustomFiltersPurchaseBook, IDeleteRecordPurchaseBook, IInitalReducerPurchaseBook, IPurchaseBookActionReducer } from "../types/BuySellBook.dto";
import { BUY_BOOK_ACTIONS } from "./buyBook.actions";

const initialEditPurchaseRecord: IFormPurchaseBook = {
    alicuota: 0,
    base: 0,
    invoice_date: '',
    nro_control: '',
    nro_invoice_purchase: '',
    nro_rif: '',
    purchases_without_credits_right: 0,
    razon_social: '',
    tax_iva: 0,
    total_purchases_with_iva: 0,
    type_transaction: '',
    id: 0,
    address_provider: '',
    is_special_provider: 0,
    phone_provider:''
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

export const BookPurchaseReducerInitialState: IInitalReducerPurchaseBook = {
    isLoading: false,
    purchases: [],
    isOpenDrawePurchase: false,
    isOpenDrawerFilterPurchase: false,
    shouldFetchPurchases: true,
    editPurchaseRecord: initialEditPurchaseRecord,
    customFilters: initialCustomFiltersPurchaseBook,
    totalPurchases: 0,
    lastMonthRecords: [],
    graphicResults: {
        total_iva: undefined,
        total_base: undefined,
        total_without_iva: undefined
    },
    deleteRecord: InitialDeleteRecord
} 

export const BookPurchaseReducer =  (state: IInitalReducerPurchaseBook,action: IPurchaseBookActionReducer): IInitalReducerPurchaseBook => {
    const {payload, type} = action;

    const parsePayload = payload as IInitalReducerPurchaseBook;

    switch (type) {
        case BUY_BOOK_ACTIONS.FETCH_PURCHASES:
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
        case BUY_BOOK_ACTIONS.FETCHED_PURCHASES:
            return {
                ...state, 
                isLoading: false, 
                purchases: parsePayload.purchases, 
                totalPurchases: parsePayload.totalPurchases ?? state.totalPurchases,
                graphicResults: parsePayload.graphicResults ?? state.graphicResults,
                lastMonthRecords: parsePayload.lastMonthRecords ?? state.lastMonthRecords,
                deleteRecord: InitialDeleteRecord,
                shouldFetchPurchases: false
            }
        case BUY_BOOK_ACTIONS.OPEN_DRAWER_PURCHASE:
            if(state.isOpenDrawePurchase) {
                return {
                    ...state, 
                    isOpenDrawePurchase: !state.isOpenDrawePurchase, 
                    editPurchaseRecord: initialEditPurchaseRecord
                } 
            }
            return {
                ...state, 
                isOpenDrawePurchase: !state.isOpenDrawePurchase
            }
        case BUY_BOOK_ACTIONS.OPEN_DRAWER_FILTER_PURCHASE:
            return {
                ...state, 
                isOpenDrawerFilterPurchase: !state.isOpenDrawerFilterPurchase
            }
        case BUY_BOOK_ACTIONS.CLEAR_DRAWER_FILTER_PURCHASE:
            return {
                ...state, 
                isOpenDrawerFilterPurchase: !state.isOpenDrawerFilterPurchase,
                customFilters: initialCustomFiltersPurchaseBook,
                shouldFetchPurchases: !state.shouldFetchPurchases
            } 
        case BUY_BOOK_ACTIONS.APPLY_FILTER_PURCHASE:
            return {
                ...state, 
                isOpenDrawerFilterPurchase: !state.isOpenDrawerFilterPurchase,
                customFilters: {
                    ...state.customFilters,
                    fromDate: parsePayload.customFilters.fromDate,
                    nroControl: parsePayload.customFilters.nroControl,
                    nroInvoice: parsePayload.customFilters.nroInvoice,
                    toDate: parsePayload.customFilters.toDate,
                    type_transaction: parsePayload.customFilters.type_transaction
                },
                shouldFetchPurchases: !state.shouldFetchPurchases,
            } 
        case BUY_BOOK_ACTIONS.EDIT_PURCHASE:
            return {
                ...state, 
                isOpenDrawePurchase: !state.isOpenDrawePurchase, 
                editPurchaseRecord: parsePayload.editPurchaseRecord
            }
        case BUY_BOOK_ACTIONS.FETCH_PURCHASES_BY_PAGINATION:
            return {
                ...state, 
                customFilters: {
                    ...state.customFilters,
                    offset: parsePayload.customFilters.offset,
                    isFullFetched: 0
                }, 
                shouldFetchPurchases: !state.shouldFetchPurchases
            }

        case BUY_BOOK_ACTIONS.DELETE_PURCHASE_RECORD:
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