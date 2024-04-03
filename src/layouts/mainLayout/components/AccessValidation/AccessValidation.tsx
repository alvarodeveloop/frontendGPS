import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MainLayout from '../../MainLayout'
import {
  closeSession,
  refreshTokenSession,
} from '@main/utils/session.functions'
import {
  type AppDispatch,
  useAppDispatch,
  AppState,
} from '@main/redux-store/appStore'
import { useSelector } from 'react-redux'
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'
import { getAllCompanies } from '@main/redux-store/companiesSlice/companies.slice'
import alicuotaRoutes from '@main/api/routes/alicuota.routes'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'

const AccessValidation: React.FunctionComponent = () => {
  const navigate = useNavigate()

  const dispatch: AppDispatch = useAppDispatch()

  const companySelector: ICompaniesStoreSlice = useSelector(
    (state: AppState) => state.companyReducer
  )

  const [isValid, setIsValid] = useState<boolean>(false)

  useEffect(() => {
    if (companySelector.error) {
      setTimeout(() => {
        closeSession()
      }, 1350)
    }
  }, [companySelector.error])

  const fetchAlicuotas = async () => {
    try {
      const getAlicuotas = localStorage.getItem(
        import.meta.env.VITE_ALICUOTA_LOCALSTORAGE
      )
      if (getAlicuotas) {
        return
      }
      const result = await alicuotaRoutes.getAlicuotas()
      localStorage.setItem(
        import.meta.env.VITE_ALICUOTA_LOCALSTORAGE,
        JSON.stringify(result.data)
      )
    } catch (error) {
      displayToastErrorMessages(error as AxiosError<IErrorAxios>)
    }
  }

  const checkIsAlreadyValid = useCallback(
    async (authToken: string) => {
      if (!isValid) {
        setIsValid(true)
        refreshTokenSession(authToken)
        dispatch(getAllCompanies(false))
        fetchAlicuotas()
      }
    },
    [isValid, dispatch]
  )

  useEffect(() => {
    const authToken = localStorage.getItem('Authorization')
    if (!authToken) {
      localStorage.clear()
      setTimeout(() => {
        navigate('/', {
          replace: true,
        })
      }, 250)
    } else {
      checkIsAlreadyValid(authToken)
    }
  }, [navigate, checkIsAlreadyValid])

  if (!isValid || companySelector.loading || companySelector.error) return <></>

  return <MainLayout />
}

export default AccessValidation
