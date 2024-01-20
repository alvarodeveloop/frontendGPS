import { IFormPurchaseBook } from "../components/PurchaseFormComponent/types/PurchaseBookFormComponent.dto";
import { IInitalReducerPurchaseBook, IPurchaseBookActionReducer } from "../types/BuySellBook.dto";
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
    id: 0
}

export const BookPurchaseReducerInitialState: IInitalReducerPurchaseBook = {
    isLoading: true,
    purchases: [],
    isOpenDrawePurchase: false,
    shouldFetchPurchases: false,
    editPurchaseRecord: initialEditPurchaseRecord
} 

export const BookPurchaseReducer =  (state: IInitalReducerPurchaseBook,action: IPurchaseBookActionReducer): IInitalReducerPurchaseBook => {
    const {payload, type} = action;

    const parsePayload = payload as IInitalReducerPurchaseBook;

    switch (type) {
        case BUY_BOOK_ACTIONS.FETCH_PURCHASES:
            return {...state, isLoading: true, isOpenDrawePurchase: false, shouldFetchPurchases: parsePayload.shouldFetchPurchases}
        case BUY_BOOK_ACTIONS.FETCHED_PURCHASES:
            return {...state, isLoading: false, purchases: parsePayload.purchases, shouldFetchPurchases: parsePayload.shouldFetchPurchases}
        case BUY_BOOK_ACTIONS.OPEN_DRAWER_PURCHASE:
            if(state.isOpenDrawePurchase) {
                return {...state, isOpenDrawePurchase: !state.isOpenDrawePurchase, editPurchaseRecord: initialEditPurchaseRecord} 
            }
            return {...state, isOpenDrawePurchase: !state.isOpenDrawePurchase} 
        case BUY_BOOK_ACTIONS.EDIT_PURCHASE:
            return {...state, isOpenDrawePurchase: !state.isOpenDrawePurchase, editPurchaseRecord: parsePayload.editPurchaseRecord}
        default: 
            return state
    }
}   