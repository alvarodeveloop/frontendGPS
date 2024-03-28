import { IALICUOTA_ACTIONS } from '../reducers/alicuota.actions'

export interface IAlicuotas {
  id: number
  alicuota: number
  estaDeshabilitado: boolean
}

export interface IAlicuotaForm {
  alicuota: number
  id?: number
}

export interface IDeleteAlicuota {
  id: number
}

export interface IInitalReducerAlicuota {
  isLoading: boolean
  alicuotas: IAlicuotas[]
  isOpenDrawerAlicuota: boolean
  editRecord: IAlicuotaForm
  shouldFetchAlicuotas: boolean
  deleteRecord: IDeleteAlicuota
}

export interface IAlicuotaActionReducer {
  type: IALICUOTA_ACTIONS
  payload?: Partial<IInitalReducerAlicuota>
}

export interface IAlicuotaFormComponent {
  editRecord: IAlicuotaForm
  dispatch: (action: IAlicuotaActionReducer) => void
}
