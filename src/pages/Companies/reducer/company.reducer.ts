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
        fecha_impositiva: new Date(),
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
    offset: 1
}

export const CompanyReducerInitialState: IInitialStateReducer = {
    isLoading: true,
    isOpenDrawer: false,
    isOpenDrawerFilter: false,
    estados: [],
    companies: [],
    fetchCompanies: false,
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
        case CompaniesActions.INITIAL_RENDER:
            return {
                ...state,
                companies: parsePayload.companies,
                isLoading: parsePayload.isLoading,
                estados: parsePayload.estados,
                totalCompanies: parsePayload.totalCompanies
            }    
        case CompaniesActions.STORE_COMPANY:
            return {
                ...state,
                isLoading: !state.isLoading,
                isOpenDrawer: !state.isOpenDrawer,
                fetchCompanies: !state.fetchCompanies
            }

        case CompaniesActions.IS_LOADING:
            return {
                ...state,
                isLoading: !state.isLoading,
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
        
        case CompaniesActions.FETCH_COMPANIES:
            if(!payload) return state;
            return {
                ...state,
                companies: parsePayload.companies,
                isLoading: false,
                fetchCompanies: !state.fetchCompanies,
                editCompany: editCompanyInitialState,
                totalCompanies: parsePayload.totalCompanies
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
                fetchCompanies: !state.fetchCompanies,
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
                fetchCompanies: !state.fetchCompanies,
                companyFilters: companyFiltersInitial,
                isOpenDrawerFilter: false,
                isLoading: !state.isLoading
            }
        
        case CompaniesActions.GET_COMPANIES_BY_PAGINATION:
            return {
                ...state,
                fetchCompanies: !state.fetchCompanies,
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