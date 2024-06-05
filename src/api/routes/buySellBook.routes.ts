/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  GetPurchaseOperationsResult,
  ICustomFiltersPurchaseBook,
  ILastMonthRecords,
  ITotalSUmPurchaseBook,
} from '@main/pages/BuySellBook/types/BuySellBook.dto'
import AxiosInstance from '../axios.confg'
import { buildQueryParams } from '@main/utils/buildQueryParams'
import { IFormPurchaseBook } from '@main/pages/BuySellBook/components/purchase/PurchaseFormComponent/types/PurchaseBookFormComponent.dto'
import {
  ICreditNotesDisplay,
  ICreditNotesForm,
} from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'
import { INoteIvaRetainedPdf } from '@main/components/Pdf/retainedIvaNotes/types/retainedIvaNote.dto'
import { IDrawerMakeBookForm } from '@main/pages/BuySellBook/components/purchase/DrawerMakeBook/types/DrawerMakeBook'

export default {
  getInvoices: (
    customFilters: ICustomFiltersPurchaseBook,
    typeOperation: number
  ) => {
    const copyFilters: ICustomFiltersPurchaseBook = JSON.parse(
      JSON.stringify(customFilters)
    )
    const buildParams = buildQueryParams(copyFilters)
    return AxiosInstance.get<GetPurchaseOperationsResult>(
      `buySellBook/getInvoices/${typeOperation}?${buildParams}`
    )
  },
  storeInvoice: (body: IFormPurchaseBook, typeOperation: number) => {
    return AxiosInstance.post(
      `buySellBook?typeOperation=${typeOperation}`,
      body
    )
  },

  updateInvoice: (id: number, body: IFormPurchaseBook) => {
    return AxiosInstance.patch(`buySellBook/${id}`, body)
  },

  deleteInvoice: (id: number) => {
    return AxiosInstance.delete(`buySellBook/${id}`)
  },

  getSumTotalInvoice: (
    customFilters: ICustomFiltersPurchaseBook,
    typeOperation: number
  ) => {
    const buildParams = buildQueryParams(customFilters)
    return AxiosInstance.get<ITotalSUmPurchaseBook>(
      `buySellBook/getInvoices/totalSumados/${typeOperation}?${buildParams}`
    )
  },

  getLastMonthRecords: (type: number) => {
    return AxiosInstance.get<ILastMonthRecords[]>(
      `buySellBook/getLasthMonthRecords/${type}`
    )
  },

  fetchAllNotes: (
    typeOperation: number,
    customFilters: ICustomFiltersPurchaseBook
  ) => {
    const copyFilters: ICustomFiltersPurchaseBook = JSON.parse(
      JSON.stringify(customFilters)
    )
    const buildParams = buildQueryParams(copyFilters)
    return AxiosInstance.get<ICreditNotesDisplay[]>(
      `buySellBook/getAllNotes?typeOperation=${typeOperation}&${buildParams}`
    )
  },

  fetchNotesByInvoice: (idInvoice: number) => {
    return AxiosInstance.get<ICreditNotesDisplay[]>(
      `buySellBook/getNotesByInvoice/${idInvoice}`
    )
  },

  storeNotes: (notes: ICreditNotesForm[], typeOperation: number) => {
    return AxiosInstance.post(`buySellBook/storeNotes`, {
      notes,
      typeOperation: typeOperation.toString(),
    })
  },
  fetchNotePdfData: (idNote: number) => {
    return AxiosInstance.get<INoteIvaRetainedPdf>(
      `buySellBook/getNotePdfData/${idNote}`
    )
  },

  fetchMakeBookData: (data: IDrawerMakeBookForm) => {
    return AxiosInstance.get<any>(
      `buySellBook/makeBookData?year=${data.year}&month=${data.month}`
    )
  },
}
