import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import companiesRoutes from '@main/api/routes/companies.routes';
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast';
import { ICompaniesSlice, ICompaniesStoreSlice, ICompanySice, ICurrentCompanySlice } from './companies.slice.dto';
import { AppDispatch } from '../appStore';
import { type PayloadAction } from '@reduxjs/toolkit';


export const getAllCompanies = createAsyncThunk('get/companies/all', async (): Promise<ICompaniesSlice> => {
    try {
        
        const currentCompaniesStorage = localStorage.getItem('currentUserCompanies');
        if(currentCompaniesStorage) return JSON.parse(currentCompaniesStorage);

        const resources = await companiesRoutes.getAllCompanies();
        localStorage.setItem('currentUserCompanies',JSON.stringify(resources.data));
        
        return resources.data;
    } catch (error: unknown) {
        displayToastErrorMessages('Ha ocurrido un error buscando las empresas , contacte con el administrador');
        throw new Error();
    }

});

const initialCurrentCompanyState = {
    idPeriod: 0,
    razon_social: '',
    period: 0
}

const initialState: ICompaniesStoreSlice = {
    companies: [],
    loading: false,
    error: false,
    currentCompany: initialCurrentCompanyState
}

export const COMPANY_SLICE = createSlice({
    initialState,
    name: 'companyReducer',
    reducers: {
        setCurrentCompany : (state, action: PayloadAction<ICurrentCompanySlice> ) => {
            state.currentCompany = {
                idPeriod: action.payload.idPeriod,
                period: action.payload.period,
                razon_social: action.payload.razon_social
            }
        }
    },
    extraReducers(builder) {
        builder.addCase(getAllCompanies.pending, (state) => {
            state.loading = true
            state.error = false;
            state.companies = []
        })
        .addCase(getAllCompanies.fulfilled,(state,actions) => {
            state.loading = false;
            state.companies = actions.payload.companies;
            state.error = false;
            state.currentCompany = getCurrentCompany(actions.payload.companies);
        })
        .addCase(getAllCompanies.rejected,(state) => {
            state.loading = false;
            state.error = true;
            state.companies = []
        })
    }
});

export const {
    setCurrentCompany
} = COMPANY_SLICE.actions

const getCurrentCompany = (companies: ICompanySice[]): ICurrentCompanySlice => {

    const commonKey = 'currentCompany';
    const getCurrentCompanyStorage = localStorage.getItem(commonKey);
    
    if(getCurrentCompanyStorage) return JSON.parse(getCurrentCompanyStorage);

    if(companies.length > 0){
        const currentCompanyToStorage = {
            idPeriod: companies[0].periods[0].id,
            razon_social: companies[0].razon_social,
            period: companies[0].periods[0].period
        }
        localStorage.setItem(commonKey, JSON.stringify(currentCompanyToStorage));
        return currentCompanyToStorage;
    }

    return initialCurrentCompanyState
}

export const setCurrentCompanyFC = (company:string , idPeriod: number, period: number) => 
    (dispatch: AppDispatch) => {
        dispatch(setCurrentCompany({
            razon_social: company,
            idPeriod,
            period
        }))
    }

export default COMPANY_SLICE.reducer;
