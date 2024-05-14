import AxiosInstance from '../axios.confg'
import { buildQueryParams } from '@main/utils/buildQueryParams'
import {
  ICreditNotesDisplay,
  ICreditNotesForm,
} from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'
import {
  GetReporteZOperationsResult,
  ICustomFiltersReporteZBook,
  ITotalSumReporteZBook,
} from '@main/pages/ReportZ/types/ReporteZ.dto'
import { IFormReporteZBook } from '@main/pages/ReportZ/components/ReporteZFormComponent/types/ReporteZBookFormComponent.dto'

export default {
  getInvoices: (
    customFilters: ICustomFiltersReporteZBook,
    typeOperation: number
  ) => {
    const copyFilters: ICustomFiltersReporteZBook = JSON.parse(
      JSON.stringify(customFilters)
    )
    const buildParams = buildQueryParams(copyFilters)
    return AxiosInstance.get<GetReporteZOperationsResult>(
      `report-z/getInvoices/${typeOperation}?${buildParams}`
    )
  },
  storeInvoices: (body: IFormReporteZBook, typeOperation: number) => {
    return AxiosInstance.post(`report-z/storeInvoice/${typeOperation}`, body)
  },

  updateInvoices: (id: number, body: IFormReporteZBook) => {
    return AxiosInstance.patch(`report-z/updateInvoice/${id}`, body)
  },

  deletePurchase: (id: number) => {
    return AxiosInstance.delete(`report-z/deletePurchase/${id}`)
  },

  getSumTotalPurchase: (customFilters: ICustomFiltersReporteZBook) => {
    const buildParams = buildQueryParams(customFilters)
    return AxiosInstance.get<ITotalSumReporteZBook>(
      `buySellBook/getReporteZ/totalSumados?${buildParams}`
    )
  },

  getSumTotalInvoices: (
    customFilters: ICustomFiltersReporteZBook,
    typeOperation: number
  ) => {
    const buildParams = buildQueryParams(customFilters)
    return AxiosInstance.get<ITotalSumReporteZBook>(
      `report-z/getInvoices/totalSumados/${typeOperation}?${buildParams}`
    )
  },

  fetchAllNotes: (
    typeOperation: number,
    customFilters: ICustomFiltersReporteZBook
  ) => {
    const copyFilters: ICustomFiltersReporteZBook = JSON.parse(
      JSON.stringify(customFilters)
    )
    const buildParams = buildQueryParams(copyFilters)
    return AxiosInstance.get<ICreditNotesDisplay[]>(
      `report-z/getAllNotes?isPurchase=${typeOperation}&${buildParams}`
    )
  },

  fetchNotesByInvoice: (idInvoice: number) => {
    return AxiosInstance.get<ICreditNotesDisplay[]>(
      `report-z/getNotesByInvoice/${idInvoice}`
    )
  },

  storeNotes: (notes: ICreditNotesForm[], typeOperation: number) => {
    return AxiosInstance.post(`report-z/storeNotes`, {
      notes,
      typeOperation,
    })
  },
}
