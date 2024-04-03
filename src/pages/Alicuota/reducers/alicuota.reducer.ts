import {
  IAlicuotaActionReducer,
  IAlicuotaForm,
  IDeleteAlicuota,
  IInitalReducerAlicuota,
} from '../models/Alicuota.dto'
import { IALICUOTA_ACTIONS } from './alicuota.actions'

const initialEditAlicuota: IAlicuotaForm = {
  alicuota: 0,
  id: 0,
}

const InitialDeleteRecord: IDeleteAlicuota = {
  id: 0,
}

export const AlicuotaReducerInitialState: IInitalReducerAlicuota = {
  isLoading: false,
  alicuotas: [],
  isOpenDrawerAlicuota: false,
  editRecord: initialEditAlicuota,
  shouldFetchAlicuotas: true,
  deleteRecord: InitialDeleteRecord,
}

export const AlicuotaReducer = (
  state: IInitalReducerAlicuota,
  action: IAlicuotaActionReducer
): IInitalReducerAlicuota => {
  const { payload, type } = action

  const parsePayload = payload as IInitalReducerAlicuota

  switch (type) {
    case IALICUOTA_ACTIONS.FETCH_ALICUOTA:
      return {
        ...state,
        isLoading: true,
        isOpenDrawerAlicuota: false,
        shouldFetchAlicuotas: true,
        deleteRecord: InitialDeleteRecord,
      }
    case IALICUOTA_ACTIONS.FETCHED_ALICUOTA:
      return {
        ...state,
        isLoading: false,
        alicuotas: parsePayload.alicuotas,
        shouldFetchAlicuotas: false,
      }
    case IALICUOTA_ACTIONS.OPEN_DRAWER_ALICUOTA:
      if (state.isOpenDrawerAlicuota) {
        return {
          ...state,
          isOpenDrawerAlicuota: !state.isOpenDrawerAlicuota,
          editRecord: initialEditAlicuota,
        }
      }
      return {
        ...state,
        isOpenDrawerAlicuota: !state.isOpenDrawerAlicuota,
      }
    case IALICUOTA_ACTIONS.EDIT_ALICUOTA:
      return {
        ...state,
        isOpenDrawerAlicuota: !state.isOpenDrawerAlicuota,
        editRecord: parsePayload.editRecord,
      }
    case IALICUOTA_ACTIONS.DELETE_ALICUOTA:
      return {
        ...state,
        deleteRecord: {
          id: parsePayload.deleteRecord.id,
        },
      }
    case IALICUOTA_ACTIONS.CANCEL_EDIT_RECORD:
      return {
        ...state,
        editRecord: initialEditAlicuota,
      }

    case IALICUOTA_ACTIONS.CANCEL_DELETE_RECORD:
      return {
        ...state,
        deleteRecord: InitialDeleteRecord,
      }
    default:
      return state
  }
}
