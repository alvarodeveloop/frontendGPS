import { IActionReducer, IInitialStateReducer } from "../types/Companies.dto";
import { CompaniesActions } from "./company.actions";

const editCompanyInitialState = {
        cedula: 0,
        direccion: '',
        estado: '',
        id: 0,
        id_estado: 0,
        id_municipio : 0,
        municipio: '',
        razon_social: '',
        rif: '' ,
        fecha_impositiva: '',
        contribuyente_especial: 0,
        rrll: []

}

const deleteCompanyDataInitial = {
        id: 0,
        razon_social: ''
}

const companyFiltersInitial = {
    razon_social: '',
    rif: '',
    id_estado: 0,
    id_municipio: 0,
    limit: 6,
    offset: 1,
    shouldFetchAll: true
}

export const CompanyReducerInitialState: IInitialStateReducer = {
    isLoading: true,
    isOpenDrawer: false,
    isOpenDrawerFilter: false,
    estados: [],
    companies: [],
    fetchCompanies: true,
    editCompany: editCompanyInitialState,
    isOpenModalDelete: false,
    deleteCompanyData: deleteCompanyDataInitial,
    companyFilters: companyFiltersInitial,
    totalCompanies: 0
} 

export const CompanyReducer =  (state: IInitialStateReducer,action: IActionReducer): IInitialStateReducer => {
    const {payload, type} = action;

    const parsePayload = payload as IInitialStateReducer;

    switch (type) {   
        case CompaniesActions.FETCH_COMPANIES:
            return {
                ...state,
                isLoading: true,
                fetchCompanies: true
            }
        
        case CompaniesActions.TOGGLE_DRAWER:
            return {
                ...state,
                isOpenDrawer: !state.isOpenDrawer,
                editCompany: editCompanyInitialState
            }

        case CompaniesActions.TOGGLE_DRAWER_FILTER:
            return {
                ...state,
                isOpenDrawerFilter: !state.isOpenDrawerFilter
            }
        
        case CompaniesActions.FETCHED_COMPANIES:
            if(!payload) return state;
            return {
                ...state,
                companies: parsePayload.companies,
                isLoading: false,   
                fetchCompanies: false,
                totalCompanies: parsePayload.totalCompanies,
                estados: parsePayload.estados ?? state.estados, 
                isOpenDrawer: false,
                isOpenModalDelete: false,
                companyFilters: {
                    ...state.companyFilters,
                    shouldFetchAll: false
                }
            }
        
        case CompaniesActions.EDIT_COMPANY:
            if(!payload) return state;
            return {
                ...state,
                editCompany: parsePayload.editCompany,
                isOpenDrawer: !state.isOpenDrawer
            }
        
        case CompaniesActions.CLOSE_MODAL_DELETE:
            return {
                ...state,
                isOpenModalDelete: false,
                deleteCompanyData: deleteCompanyDataInitial
            }
        
        case CompaniesActions.CLOSE_MODAL_DELETE_SUCCESS:
            return {
                ...state,
                isOpenModalDelete: false,
                deleteCompanyData: deleteCompanyDataInitial,
                fetchCompanies: !state.fetchCompanies,
                isLoading: true
            }
        
        case CompaniesActions.OPEN_MODAL_DELETE:
            return {
                ...state,
                isOpenModalDelete: true,
                deleteCompanyData: parsePayload.deleteCompanyData
            }
        
        case CompaniesActions.FILTER_COMPANIES:
            return {
                ...state,
                fetchCompanies: true,
                companyFilters: {
                    ...parsePayload.companyFilters,
                    limit: state.companyFilters.limit,
                    offset: 1
                },
                isLoading: !state.isLoading,
                isOpenDrawerFilter: false
            }
        case CompaniesActions.CLEAR_FILTERS:
            return {
                ...state,
                fetchCompanies: true,
                companyFilters: {
                    ...companyFiltersInitial,
                    shouldFetchAll: false
                },
                isOpenDrawerFilter: false,
                isLoading: !state.isLoading
            }
        
        case CompaniesActions.GET_COMPANIES_BY_PAGINATION:
            return {
                ...state,
                fetchCompanies: true,
                companyFilters: {
                    ...state.companyFilters,
                    ...parsePayload.companyFilters
                },
                isLoading: !state.isLoading
            }
        default: 
            return state
    }
}