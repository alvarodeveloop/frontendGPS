import { useReducer } from 'react'
import {
  BookPurchaseReducer,
  BookPurchaseReducerInitialState,
} from '../reducer/buyBook.reducer'
import { BookSaleReducer } from '../reducer/saleBook.reducer'

export const GetReducerBuySellBook = (isPurchase: boolean) => {
  const reducer = isPurchase ? BookPurchaseReducer : BookSaleReducer
  return useReducer(reducer, BookPurchaseReducerInitialState)
}
