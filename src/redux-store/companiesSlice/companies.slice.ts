import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import companiesRoutes from '@main/api/routes/companies.routes'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import {
  ICompaniesSlice,
  ICompaniesStoreSlice,
  ICompanySice,
  ICurrentCompanySlice,
} from './companies.slice.dto'
import { AppDispatch } from '../appStore'
import { type PayloadAction } from '@reduxjs/toolkit'

export const getAllCompanies = createAsyncThunk(
  'get/companies/all',
  async (shouldFetch: boolean = false): Promise<ICompaniesSlice> => {
    try {
      const currentCompaniesStorage = localStorage.getItem(
        import.meta.env.VITE_COMPANIES_LOCALSTORAGE
      )
      if (currentCompaniesStorage && !shouldFetch)
        return JSON.parse(currentCompaniesStorage)

      const resources = await companiesRoutes.getAllCompanies()
      localStorage.setItem(
        import.meta.env.VITE_COMPANIES_LOCALSTORAGE,
        JSON.stringify(resources.data)
      )

      return resources.data
    } catch (error: unknown) {
      displayToastErrorMessages(
        'Ha ocurrido un error buscando las empresas , contacte con el administrador'
      )
      throw new Error()
    }
  }
)

const initialCurrentCompanyState: ICurrentCompanySlice = {
  idPeriod: 0,
  razon_social: '',
  period: 0,
  is_special: false,
  direccion: '',
  rif: '',
}

const initialState: ICompaniesStoreSlice = {
  companies: [],
  loading: false,
  error: false,
  currentCompany: initialCurrentCompanyState,
}

export const COMPANY_SLICE = createSlice({
  initialState,
  name: 'companyReducer',
  reducers: {
    setCurrentCompany: (state, action: PayloadAction<ICurrentCompanySlice>) => {
      state.currentCompany = {
        idPeriod: action.payload.idPeriod,
        period: action.payload.period,
        razon_social: action.payload.razon_social,
        is_special: action.payload.is_special,
        direccion: action.payload.direccion,
        rif: action.payload.rif,
      }
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getAllCompanies.pending, (state) => {
        state.loading = true
        state.error = false
        state.companies = []
      })
      .addCase(getAllCompanies.fulfilled, (state, actions) => {
        state.loading = false
        state.companies = actions.payload.companies
        state.error = false
        state.currentCompany = getCurrentCompany(actions.payload.companies)
      })
      .addCase(getAllCompanies.rejected, (state) => {
        state.loading = false
        state.error = true
        state.companies = []
      })
  },
})

export const { setCurrentCompany } = COMPANY_SLICE.actions

const getCurrentCompany = (companies: ICompanySice[]): ICurrentCompanySlice => {
  const currentPeriod = localStorage.getItem(
    import.meta.env.VITE_ID_PERIOD_COMPANY_KEY
  )

  if (companies.length > 0 && !currentPeriod) {
    const currentCompanyToStorage = {
      idPeriod: companies[0].periods[0].id,
      razon_social: companies[0].razon_social,
      period: companies[0].periods[0].period,
      is_special: companies[0].contribuyente_especial,
      direccion: companies[0].direccion,
      rif: companies[0].rif,
    }
    localStorage.setItem(
      import.meta.env.VITE_ID_PERIOD_COMPANY_KEY,
      currentCompanyToStorage.idPeriod.toString()
    )
    return currentCompanyToStorage
  }

  if (currentPeriod && companies.length) {
    const currentCompany = companies.find((company) =>
      company.periods.find((period) => period.id.toString() === currentPeriod)
    )
    if (!currentCompany) return initialCurrentCompanyState

    const currentCompanyToStorage: ICurrentCompanySlice = {
      idPeriod: currentCompany.periods[0].id,
      razon_social: currentCompany.razon_social,
      period: currentCompany.periods[0].period,
      is_special: currentCompany.contribuyente_especial,
      direccion: currentCompany.direccion,
      rif: currentCompany.rif,
    }
    return currentCompanyToStorage
  }

  return initialCurrentCompanyState
}

export const setCurrentCompanyFC =
  (
    company: string,
    idPeriod: number,
    period: number,
    is_special: boolean,
    direccion: string,
    rif: string
  ) =>
  (dispatch: AppDispatch) => {
    localStorage.setItem(
      import.meta.env.VITE_ID_PERIOD_COMPANY_KEY,
      idPeriod.toString()
    )
    dispatch(
      setCurrentCompany({
        razon_social: company,
        idPeriod,
        period,
        is_special,
        direccion,
        rif,
      })
    )
  }

export default COMPANY_SLICE.reducer
