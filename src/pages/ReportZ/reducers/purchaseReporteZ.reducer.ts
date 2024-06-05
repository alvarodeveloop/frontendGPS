import { IFormReporteZBook } from '../components/ReporteZFormComponent/types/ReporteZBookFormComponent.dto'
import {
  ICustomFiltersReporteZBook,
  IDeleteRecordReporteZBook,
  IInitalReducerReporteZBook,
} from '../types/ReporteZ.dto'
import { REPORT_Z_ACTIONS } from './reporteZ.actions'

export interface IPurchaseReportZActionReducer {
  type: REPORT_Z_ACTIONS
  payload?: Partial<IInitalReducerReporteZBook>
}

const initialEditPurchaseReportZ: IFormReporteZBook = {
  alicuota: 0,
  base: 0,
  invoice_date: '',
  nro_rif: '',
  total: 0,
  razon_social: '',
  tax_iva: 0,
  excempt_amount: 0,
  type_transaction: '',
  id: 0,
  address_provider: '',
  igtf_base: 0,
  igtf_total: 0,
  is_special_provider: 0,
  islr_base_percentage: 0,
  islr_is_accumulated: 0,
  islr_payment_concept: '',
  islr_sustrahend_amount: 0,
  islr_tax_percentage: 0,
  islr_total: 0,
  islr_type_payment: '',
  islr_voucher: '',
  islr_seniat_code: '',
  iva_retained_amount: 0,
  iva_retained_percentage: 0,
  phone_provider: '',
  voucher: '',
  isRegisteredProvider: false,
  quantity_invoices: 0,
  alcaldia_tax_percentage: 0,
  alcaldia_tax_total: 0,
}

const initialCustomFiltersReporteZ: ICustomFiltersReporteZBook = {
  fromDate: '',
  limit: 6,
  offset: 1,
  toDate: '',
  isFullFetched: 1,
  type_transaction: '',
  begin_invoice_number: 0,
  until_invoice_number: 0,
  rif_provider: '',
}

const InitialDeleteRecord: IDeleteRecordReporteZBook = {
  id: 0,
}

export const ReportZInitialState: IInitalReducerReporteZBook = {
  isLoading: false,
  data: [],
  isOpenDrawerReporteZ: false,
  isOpenDrawerFilterReporteZ: false,
  shouldFetchData: true,
  editReporteZRecord: initialEditPurchaseReportZ,
  customFilters: initialCustomFiltersReporteZ,
  totalReporteZ: 0,
  graphicResults: {
    total_iva: undefined,
    total_base: undefined,
    total_without_iva: undefined,
  },
  deleteRecord: InitialDeleteRecord,
  isOpenDrawerNotesReporteZ: false,
  lastMonthRecords: [],
  modalNotes: {
    idInvoice: 0,
    isOpen: false,
  },
}

export const PurchaseReportZReducer = (
  state: IInitalReducerReporteZBook,
  action: IPurchaseReportZActionReducer
): IInitalReducerReporteZBook => {
  const { payload, type } = action

  const parsePayload = payload as IInitalReducerReporteZBook

  switch (type) {
    case REPORT_Z_ACTIONS.FETCH_PURCHASES:
      return {
        ...state,
        isLoading: true,
        isOpenDrawerReporteZ: false,
        isOpenDrawerNotesReporteZ: parsePayload.isOpenDrawerNotesReporteZ
          ? parsePayload.isOpenDrawerNotesReporteZ
          : false,
        shouldFetchData: true,
        customFilters: {
          ...state.customFilters,
          offset: 1,
          isFullFetched: parsePayload?.customFilters?.isFullFetched ?? 1,
        },
      }
    case REPORT_Z_ACTIONS.FETCHED_PURCHASES:
      return {
        ...state,
        isLoading: false,
        data: parsePayload.data,
        totalReporteZ: parsePayload.totalReporteZ ?? state.totalReporteZ,
        graphicResults: parsePayload.graphicResults ?? state.graphicResults,
        deleteRecord: InitialDeleteRecord,
        shouldFetchData: false,
      }
    case REPORT_Z_ACTIONS.OPEN_DRAWER_PURCHASE:
      if (state.isOpenDrawerReporteZ) {
        return {
          ...state,
          isOpenDrawerReporteZ: !state.isOpenDrawerReporteZ,
          editReporteZRecord: initialEditPurchaseReportZ,
        }
      }
      return {
        ...state,
        isOpenDrawerReporteZ: !state.isOpenDrawerReporteZ,
      }
    case REPORT_Z_ACTIONS.OPEN_DRAWER_FILTER_PURCHASE:
      return {
        ...state,
        isOpenDrawerFilterReporteZ: !state.isOpenDrawerFilterReporteZ,
      }
    case REPORT_Z_ACTIONS.CLEAR_DRAWER_FILTER_PURCHASE:
      return {
        ...state,
        isOpenDrawerFilterReporteZ: !state.isOpenDrawerFilterReporteZ,
        customFilters: initialCustomFiltersReporteZ,
        shouldFetchData: true,
      }
    case REPORT_Z_ACTIONS.APPLY_FILTER_PURCHASE:
      return {
        ...state,
        isOpenDrawerFilterReporteZ: !state.isOpenDrawerFilterReporteZ,
        customFilters: {
          ...state.customFilters,
          fromDate: parsePayload.customFilters.fromDate,
          begin_invoice_number: parsePayload.customFilters.begin_invoice_number,
          rif_provider: parsePayload.customFilters.rif_provider,
          until_invoice_number: parsePayload.customFilters.until_invoice_number,
          toDate: parsePayload.customFilters.toDate,
          type_transaction: parsePayload.customFilters.type_transaction,
        },
        shouldFetchData: true,
      }
    case REPORT_Z_ACTIONS.EDIT_PURCHASE:
      return {
        ...state,
        isOpenDrawerReporteZ: !state.isOpenDrawerReporteZ,
        editReporteZRecord: parsePayload.editReporteZRecord,
      }
    case REPORT_Z_ACTIONS.FETCH_PURCHASES_BY_PAGINATION:
      return {
        ...state,
        customFilters: {
          ...state.customFilters,
          offset: parsePayload.customFilters.offset,
          isFullFetched: 0,
        },
        shouldFetchData: true,
      }

    case REPORT_Z_ACTIONS.DELETE_PURCHASE_RECORD:
      return {
        ...state,
        deleteRecord: {
          id: parsePayload.deleteRecord.id,
        },
      }

    case REPORT_Z_ACTIONS.OPEN_DRAWER_NOTES:
      return {
        ...state,
        isOpenDrawerNotesReporteZ: !state.isOpenDrawerNotesReporteZ,
      }
    case REPORT_Z_ACTIONS.IS_OPEN_MODAL_NOTES:
      return {
        ...state,
        modalNotes: {
          ...state.modalNotes,
          isOpen: !state.modalNotes.isOpen,
          idInvoice: parsePayload.modalNotes.idInvoice,
        },
      }
    default:
      return state
  }
}
