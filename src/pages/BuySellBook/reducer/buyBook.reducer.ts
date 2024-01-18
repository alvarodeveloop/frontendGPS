import { IInitalReducerPurchaseBook, IPurchaseBookActionReducer } from "../types/BuySellBook.dto";
import { BUY_BOOK_ACTIONS } from "./buyBook.actions";

export const BookPurchaseReducerInitialState: IInitalReducerPurchaseBook = {
    isLoading: true,
    purchases: []
} 

export const BookPurchaseReducer =  (state: IInitalReducerPurchaseBook,action: IPurchaseBookActionReducer): IInitalReducerPurchaseBook => {
    const {payload, type} = action;

    const parsePayload = payload as IInitalReducerPurchaseBook;

    switch (type) {
        case BUY_BOOK_ACTIONS.FETCH_PURCHASES:
            return {...state}
        case BUY_BOOK_ACTIONS.FETCHED_PURCHASES:
            return {...state, isLoading: false, purchases: parsePayload.purchases}

        default: 
            return state
    }
}   