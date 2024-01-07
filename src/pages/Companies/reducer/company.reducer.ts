import { IActionReducer, IInitialStateReducer } from "../types/Companies.dto";
import { CompaniesActions } from "./company.actions";

export const CompanyReducerInitialState: IInitialStateReducer = {
    isLoading: true,
    isOpenDrawer: false,
    isOpenDrawerFilter: false,
    estados: [],
    companies: [],
    fetchCompanies: false
} 

export const CompanyReducer =  (state: IInitialStateReducer,action: IActionReducer): IInitialStateReducer => {
    const {payload, type} = action;

    switch (type) {
        case CompaniesActions.INITIAL_RENDER:
            if(!payload) return state;
            return {
                ...state,
                companies: payload.companies,
                isLoading: payload.isLoading,
                estados: payload.estados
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
                isOpenDrawer: !state.isOpenDrawer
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
                companies: payload.companies,
                isLoading: false,
                fetchCompanies: !state.fetchCompanies
            }
        
        default: 
            return state
    }
}