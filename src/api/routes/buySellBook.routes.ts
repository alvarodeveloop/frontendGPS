import {
  GetPurchaseOperationsResult,
  GetSaleOperationsResult,
  ICustomFiltersPurchaseBook,
  ILastMonthRecords,
  ITotalSUmPurchaseBook,
} from '@main/pages/BuySellBook/types/BuySellBook.dto'
import AxiosInstance from '../axios.confg'
import { buildQueryParams } from '@main/utils/buildQueryParams'
import { IFormSaleBook } from '@main/pages/BuySellBook/components/sale/SaleFormComponent/types/SaleBookFormComponent.dto'
import { IFormPurchaseBook } from '@main/pages/BuySellBook/components/purchase/PurchaseFormComponent/types/PurchaseBookFormComponent.dto'
import {
  ICreditNotesDisplay,
  ICreditNotesForm,
} from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'

export default {
  getPurchases: (customFilters: ICustomFiltersPurchaseBook) => {
    const copyFilters: ICustomFiltersPurchaseBook = JSON.parse(
      JSON.stringify(customFilters)
    )
    const buildParams = buildQueryParams(copyFilters)
    return AxiosInstance.get<GetPurchaseOperationsResult>(
      `buySellBook/getPurchases?${buildParams}`
    )
  },
  storePurchase: (body: IFormPurchaseBook) => {
    return AxiosInstance.post(`buySellBook`, body)
  },

  updatePurchase: (id: number, body: IFormPurchaseBook) => {
    return AxiosInstance.patch(`buySellBook/${id}`, body)
  },

  deletePurchase: (id: number) => {
    return AxiosInstance.delete(`buySellBook/${id}`)
  },

  getSumTotalPurchase: (customFilters: ICustomFiltersPurchaseBook) => {
    const buildParams = buildQueryParams(customFilters)
    return AxiosInstance.get<ITotalSUmPurchaseBook>(
      `buySellBook/getPurchases/totalSumados?${buildParams}`
    )
  },

  getSales: (customFilters: ICustomFiltersPurchaseBook) => {
    const copyFilters: ICustomFiltersPurchaseBook = JSON.parse(
      JSON.stringify(customFilters)
    )
    const buildParams = buildQueryParams(copyFilters)
    return AxiosInstance.get<GetSaleOperationsResult>(
      `buySellBook/getSales?${buildParams}`
    )
  },
  storeSales: (body: IFormSaleBook) => {
    return AxiosInstance.post(`buySellBook/sales`, body)
  },

  updateSales: (id: number, body: IFormSaleBook) => {
    return AxiosInstance.patch(`buySellBook/sales/${id}`, body)
  },

  deleteSales: (id: number) => {
    return AxiosInstance.delete(`buySellBook/sales/${id}`)
  },

  getSumTotalSales: (customFilters: ICustomFiltersPurchaseBook) => {
    const buildParams = buildQueryParams(customFilters)
    return AxiosInstance.get<ITotalSUmPurchaseBook>(
      `buySellBook/getSales/totalSumados?${buildParams}`
    )
  },

  getLastMonthRecords: (type: number) => {
    return AxiosInstance.get<ILastMonthRecords[]>(
      `buySellBook/getLasthMonthRecords/${type}`
    )
  },

  fetchAllNotes: (
    isPurchase: number,
    customFilters: ICustomFiltersPurchaseBook
  ) => {
    const copyFilters: ICustomFiltersPurchaseBook = JSON.parse(
      JSON.stringify(customFilters)
    )
    const buildParams = buildQueryParams(copyFilters)
    return AxiosInstance.get<ICreditNotesDisplay[]>(
      `buySellBook/getAllNotes?isPurchase=${isPurchase}&${buildParams}`
    )
  },

  fetchNotesByInvoice: (idInvoice: number) => {
    return AxiosInstance.get<ICreditNotesDisplay[]>(
      `buySellBook/getNotesByInvoice/${idInvoice}`
    )
  },

  storeNotes: (notes: ICreditNotesForm[], isPurchase: boolean) => {
    return AxiosInstance.post(`buySellBook/storeNotes`, {
      notes,
      isPurchase,
    })
  },

  downloadRetainedIvaPdf: (idInvoice: number) => {
    return AxiosInstance.get<Buffer>(
      `buySellBook/getIvaRetainedPDF/${idInvoice}`
    )
  },

  downloadRetainedIvaPdfByNote: (idNote: number) => {
    return AxiosInstance.get<Buffer>(
      `buySellBook/getIvaRetainedPDFByNote/${idNote}`
    )
  },

  downloadRetainedIslrPdf: (idInvoice: number) => {
    return AxiosInstance.get<Buffer>(
      `buySellBook/getIslrRetainedPDF/${idInvoice}`
    )
  },
}
