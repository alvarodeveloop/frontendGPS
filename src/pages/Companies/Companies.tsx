import React, { useCallback, useEffect, useReducer } from 'react'
import DrawerCompanies from './components/DrawerCompanies';
import './css/Companies.scss'
import DrawerFilterCompanies from './components/DrawerFilterCompanies'
import estadosRoutes from '@main/api/routes/estados.routes';
import companiesRoutes from '@main/api/routes/companies.routes';
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast';
import { AxiosError } from 'axios';
import { IErrorAxios } from '@main/common/errorAxios.dto';
import DesktopCompanyView from './components/DesktopCompanyView';
import MobileCompanyView from './components/MobileCompanyView';
import LoadingComponent from '@main/components/Loading/LoadingComponent';
import { CompanyReducer, CompanyReducerInitialState } from './reducer/company.reducer';
import { CompaniesActions } from './reducer/company.actions';

const Companies: React.FC = () => {

      const [state, dispatch] = useReducer(CompanyReducer, CompanyReducerInitialState);

    useEffect(() => {
        fetchData();
    },[])

    const fetchData = async () : Promise<void> => {
        try {
            const result = await Promise.all([
                estadosRoutes.getEstados(),
                companiesRoutes.getCompanies()
            ]);

            dispatch({
                type: CompaniesActions.INITIAL_RENDER,
                payload: {
                    ...state,
                    estados: result[0].data,
                    companies: result[1].data,
                    isLoading: false
                }
            })
        } catch (error: unknown) {
            displayToastErrorMessages(error as AxiosError<IErrorAxios>)
            dispatch({
                type: CompaniesActions.INITIAL_RENDER,
                payload: {
                    ...state,
                    estados: [],
                    companies: [],
                    isLoading: false
                }
            })
        }
    }
    
    const toggleDrawer = () => {
        dispatch({
            type: CompaniesActions.TOGGLE_DRAWER
        })
    }

    const toggleDrawerFilter = () => {
        dispatch({
            type: CompaniesActions.TOGGLE_DRAWER_FILTER
        })
    }

    const fetchCompanies = useCallback(async () => {
        if(state.fetchCompanies){
        try {
            const result = await companiesRoutes.getCompanies();
            dispatch({
                type: CompaniesActions.FETCH_COMPANIES,
                payload: {
                    ...state,
                    companies: result.data,
                }
            })
        } catch (error: unknown) {
            displayToastErrorMessages(error as AxiosError<IErrorAxios>)
            dispatch({
                type: CompaniesActions.FETCH_COMPANIES,
                payload: {
                    ...state,
                    companies: state.companies,
                }
            })
        }}
    },[state]);

    useEffect(() => {
        if(state.fetchCompanies){
            fetchCompanies();
        }
    },[state.fetchCompanies,fetchCompanies])

    if(state.isLoading) return <LoadingComponent />

    return (
        <>
            <DesktopCompanyView 
                companies={state.companies}
                estados={state.estados}
                toggleDrawer={toggleDrawer}
            />
            <MobileCompanyView 
                toggleDrawer={toggleDrawer}
                toggleDrawerFilter={toggleDrawerFilter}
            />

            <DrawerCompanies
                isOpen={state.isOpenDrawer}
                estados={state.estados}
                dispatch={dispatch}
                toggleDrawer={toggleDrawer}
            />
            <DrawerFilterCompanies 
                isOpen={state.isOpenDrawerFilter}
                estados={state.estados}
                dispatch={dispatch}
                toggleDrawer={toggleDrawerFilter}
            />
        </>
    )
}

export default Companies
