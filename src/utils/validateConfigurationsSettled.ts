import { IAlicuotas } from '@main/pages/Alicuota/models/Alicuota.dto'
import { ICompaniesSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'

export const ValidationConfig = () => {
  const alicuotas: IAlicuotas[] = JSON.parse(
    localStorage.getItem(import.meta.env.VITE_ALICUOTA_LOCALSTORAGE) as string
  )
  const companies: ICompaniesSlice = JSON.parse(
    localStorage.getItem(import.meta.env.VITE_COMPANIES_LOCALSTORAGE) as string
  )
  return (
    alicuotas &&
    alicuotas.length > 0 &&
    companies &&
    companies.companies.length > 0
  )
}
