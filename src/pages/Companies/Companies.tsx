import React, { useCallback, useEffect, useReducer } from 'react'
import DrawerCompanies from './components/DrawerCompanies';
import './css/Companies.scss'
import DrawerFilterCompanies from './components/DrawerFilterCompanies'
import estadosRoutes from '@main/api/routes/estados.routes';
import companiesRoutes from '@main/api/routes/companies.routes';
import { GENERAL_TOAST_ERROR_MESSAGE, displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast';
import { AxiosError } from 'axios';
import { IErrorAxios } from '@main/common/errorAxios.dto';
import DesktopCompanyView from './components/DesktopCompanyView';
import MobileCompanyView from './components/MobileCompanyView';
import LoadingComponent from '@main/components/Loading/LoadingComponent';
import { CompanyReducer, CompanyReducerInitialState } from './reducer/company.reducer';
import { CompaniesActions } from './reducer/company.actions';
import ModalDeleteCompany from './components/ModalDeleteCompany';
import {  IDeleteCompanyData } from './types/Companies.dto';
import { getAllCompanies } from '@main/redux-store/companiesSlice/companies.slice';
import { AppDispatch, useAppDispatch } from '@main/redux-store/appStore';

const Companies: React.FC = () => {

    const [state, dispatch] = useReducer(CompanyReducer, CompanyReducerInitialState);
    const globalDispatch: AppDispatch = useAppDispatch();
      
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
        
        try {
            const result = await companiesRoutes.getCompanies(state.companyFilters);
            let estados = undefined;
            if(state.companyFilters.shouldFetchAll){
                estados = await estadosRoutes.getEstados()
            }

            dispatch({
                type: CompaniesActions.FETCHED_COMPANIES,
                payload: {
                    companies: result.data.companies,
                    totalCompanies: result.data.total,
                    estados: estados?.data
                }
            })
        } catch (error: unknown) {
            displayToastErrorMessages(error as AxiosError<IErrorAxios>)
        }
    },[state.companyFilters]);

    useEffect(() => {
        if(state.fetchCompanies){
            fetchCompanies();
        }
    },[state.fetchCompanies,fetchCompanies])

    const deleteCompanyFunction = async () => {
        try {
           await companiesRoutes.removeCompany(state.deleteCompanyData.id);
           displayToastSuccessMessages('Empresa eliminada con éxito');
           globalDispatch(getAllCompanies(true))
        } catch (error) {
            displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE);
            closeModalDeleteHandler()
        }
    }

    const closeModalDeleteHandler = () => {
        dispatch({
                type: CompaniesActions.CLOSE_MODAL_DELETE,
        })
    }

    const openModalDeleteHandler = (company: IDeleteCompanyData) => {
        dispatch({
            type: CompaniesActions.OPEN_MODAL_DELETE,
            payload:{
                deleteCompanyData: company
            }
        })
    }

    const handleChangePagination = (offset: number) => {
        dispatch({
            type: CompaniesActions.GET_COMPANIES_BY_PAGINATION,
            payload:{
                companyFilters: {
                    ...state.companyFilters,
                    offset
                }
            }
        })
    }

    return (
        <>
            {state.isLoading && <LoadingComponent />}

            <DesktopCompanyView 
                companies={state.companies}
                estados={state.estados}
                toggleDrawer={toggleDrawer}
                dispatch={dispatch}
                openModalDeleteHandler={openModalDeleteHandler}
                state={state}
                handleChangePagination={handleChangePagination}
            />
            <MobileCompanyView 
                toggleDrawer={toggleDrawer}
                toggleDrawerFilter={toggleDrawerFilter}
                dispatch={dispatch}
                openModalDeleteHandler={openModalDeleteHandler}
                state={state}
                handleChangePagination={handleChangePagination}
            />
            <DrawerCompanies
                isOpen={state.isOpenDrawer}
                estados={state.estados}
                dispatch={dispatch}
                toggleDrawer={toggleDrawer}
                editCompany={state.editCompany}
                isOpenDrawer={state.isOpenDrawer}
            />
            <DrawerFilterCompanies 
                isOpen={state.isOpenDrawerFilter}
                estados={state.estados}
                dispatch={dispatch}
                toggleDrawer={toggleDrawerFilter}
            />

            <ModalDeleteCompany 
                isOpenModal={state.isOpenModalDelete}
                deleteCompany={state.deleteCompanyData}
                deleteCompanyFunction={deleteCompanyFunction}
                onCloseModal={closeModalDeleteHandler}
            />
        </>
    )
}

export default Companies
