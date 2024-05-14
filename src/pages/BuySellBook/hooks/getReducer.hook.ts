import { useReducer } from 'react'
import {
  BookPurchaseReducer,
  BookPurchaseReducerInitialState,
} from '../reducer/buyBook.reducer'
import { BookSaleReducer } from '../reducer/saleBook.reducer'

export const GetReducerBuySellBook = (typeOperation: number) => {
  const reducer = typeOperation === 0 ? BookPurchaseReducer : BookSaleReducer
  return useReducer(reducer, BookPurchaseReducerInitialState)
}

export const getTypeWord = (typeOperation: number) => {
  if (typeOperation === 0) return 'Compras'
  if (typeOperation === 1) return 'Ventas'
  return 'Gastos'
}
