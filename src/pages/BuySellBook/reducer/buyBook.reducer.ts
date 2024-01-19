import { IInitalReducerPurchaseBook, IPurchaseBookActionReducer } from "../types/BuySellBook.dto";
import { BUY_BOOK_ACTIONS } from "./buyBook.actions";

export const BookPurchaseReducerInitialState: IInitalReducerPurchaseBook = {
    isLoading: true,
    purchases: [],
    isOpenDrawePurchase: false,
    shouldFetchPurchases: false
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
            return {...state, isOpenDrawePurchase: !state.isOpenDrawePurchase}
        default: 
            return state
    }
}   