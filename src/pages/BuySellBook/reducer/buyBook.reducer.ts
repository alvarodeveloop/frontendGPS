import { IFormPurchaseBook } from '../components/purchase/PurchaseFormComponent/types/PurchaseBookFormComponent.dto'
import {
  ICustomFiltersPurchaseBook,
  IDeleteRecordPurchaseBook,
  IInitalReducerPurchaseBook,
  IPurchaseBookActionReducer,
} from '../types/BuySellBook.dto'
import { BUY_BOOK_ACTIONS } from './buyBook.actions'

const initialEditPurchaseRecord: IFormPurchaseBook = {
  alicuota: 0,
  base: 0,
  invoice_date: '',
  nro_control: '',
  nro_invoice: '',
  nro_rif: '',
  excempt_amount: 0,
  razon_social: '',
  tax_iva: 0,
  total: 0,
  type_transaction: '',
  id: 0,
  igtf_base: 0,
  igtf_total: 0,
  iva_retained_amount: 0,
  iva_retained_percentage: 0,
  isRegisteredProvider: false,
  phone_provider: '',
  address_provider: '',
  is_special_provider: 0,
  islr_base_percentage: 0,
  islr_is_accumulated: 0,
  islr_payment_concept: '',
  islr_sustrahend_amount: 0,
  islr_tax_percentage: 0,
  islr_total: 0,
  islr_type_payment: '',
  voucher: '',
  islr_voucher: '',
  alcaldia_tax_percentage: 0,
  alcaldia_tax_total: 0,
  islr_seniat_code: '',
}

const initialCustomFiltersPurchaseBook: ICustomFiltersPurchaseBook = {
  fromDate: '',
  limit: 6,
  nroControl: '',
  nroInvoice: '',
  offset: 1,
  toDate: '',
  isFullFetched: 1,
  type_transaction: '',
}

const InitialDeleteRecord: IDeleteRecordPurchaseBook = {
  id: 0,
  nroInvoice: '',
}

export const BookPurchaseReducerInitialState: IInitalReducerPurchaseBook = {
  isLoading: false,
  purchases: [],
  isOpenDrawePurchase: false,
  isOpenDrawerNotesPurchase: false,
  isOpenDrawerFilterPurchase: false,
  shouldFetchPurchases: true,
  editPurchaseRecord: initialEditPurchaseRecord,
  customFilters: initialCustomFiltersPurchaseBook,
  totalPurchases: 0,
  lastMonthRecords: [],
  graphicResults: {
    total_iva: undefined,
    total_base: undefined,
    total_without_iva: undefined,
  },
  deleteRecord: InitialDeleteRecord,
  modalNotes: {
    isOpen: false,
    idInvoice: 0,
  },
  isOpenMakeBookDrawer: false,
}

export const BookPurchaseReducer = (
  state: IInitalReducerPurchaseBook,
  action: IPurchaseBookActionReducer
): IInitalReducerPurchaseBook => {
  const { payload, type } = action

  const parsePayload = payload as IInitalReducerPurchaseBook

  switch (type) {
    case BUY_BOOK_ACTIONS.FETCH_PURCHASES:
      return {
        ...state,
        isLoading: true,
        isOpenDrawePurchase: parsePayload?.isOpenDrawePurchase ?? false,
        isOpenDrawerNotesPurchase:
          parsePayload?.isOpenDrawerNotesPurchase ?? false,
        shouldFetchPurchases: true,
        customFilters: {
          ...state.customFilters,
          offset: 1,
          isFullFetched: parsePayload?.customFilters?.isFullFetched ?? 1,
        },
      }
    case BUY_BOOK_ACTIONS.FETCHED_PURCHASES:
      return {
        ...state,
        isLoading: false,
        purchases: parsePayload.purchases,
        totalPurchases: parsePayload.totalPurchases ?? state.totalPurchases,
        graphicResults: parsePayload.graphicResults ?? state.graphicResults,
        lastMonthRecords:
          parsePayload.lastMonthRecords ?? state.lastMonthRecords,
        deleteRecord: InitialDeleteRecord,
        shouldFetchPurchases: false,
      }
    case BUY_BOOK_ACTIONS.OPEN_DRAWER_PURCHASE:
      if (state.isOpenDrawePurchase) {
        return {
          ...state,
          isOpenDrawePurchase: !state.isOpenDrawePurchase,
          editPurchaseRecord: initialEditPurchaseRecord,
        }
      }
      return {
        ...state,
        isOpenDrawePurchase: !state.isOpenDrawePurchase,
      }
    case BUY_BOOK_ACTIONS.OPEN_DRAWER_FILTER_PURCHASE:
      return {
        ...state,
        isOpenDrawerFilterPurchase: !state.isOpenDrawerFilterPurchase,
      }
    case BUY_BOOK_ACTIONS.CLEAR_DRAWER_FILTER_PURCHASE:
      return {
        ...state,
        isOpenDrawerFilterPurchase: !state.isOpenDrawerFilterPurchase,
        customFilters: initialCustomFiltersPurchaseBook,
        shouldFetchPurchases: !state.shouldFetchPurchases,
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
          type_transaction: parsePayload.customFilters.type_transaction,
        },
        shouldFetchPurchases: !state.shouldFetchPurchases,
      }
    case BUY_BOOK_ACTIONS.EDIT_PURCHASE:
      return {
        ...state,
        isOpenDrawePurchase: !state.isOpenDrawePurchase,
        editPurchaseRecord: parsePayload.editPurchaseRecord,
      }
    case BUY_BOOK_ACTIONS.FETCH_PURCHASES_BY_PAGINATION:
      return {
        ...state,
        customFilters: {
          ...state.customFilters,
          offset: parsePayload.customFilters.offset,
          isFullFetched: 0,
        },
        shouldFetchPurchases: !state.shouldFetchPurchases,
      }

    case BUY_BOOK_ACTIONS.DELETE_PURCHASE_RECORD:
      return {
        ...state,
        deleteRecord: {
          id: parsePayload.deleteRecord.id,
          nroInvoice: parsePayload.deleteRecord.nroInvoice,
        },
      }

    case BUY_BOOK_ACTIONS.OPEN_DRAWER_NOTES_PURCHASE:
      return {
        ...state,
        isOpenDrawerNotesPurchase: !state.isOpenDrawerNotesPurchase,
      }
    case BUY_BOOK_ACTIONS.IS_OPEN_MODAL_NOTES:
      return {
        ...state,
        modalNotes: {
          ...state.modalNotes,
          isOpen: !state.modalNotes.isOpen,
          idInvoice: parsePayload.modalNotes.idInvoice,
        },
      }
    case BUY_BOOK_ACTIONS.OPEN_DRAWER_MAKE_BOOK:
      return {
        ...state,
        isOpenMakeBookDrawer: !state.isOpenMakeBookDrawer,
      }
    default:
      return state
  }
}
