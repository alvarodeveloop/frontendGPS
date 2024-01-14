import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import companiesRoutes from '@main/api/routes/companies.routes';
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast';
import { ICompaniesSlice, ICompaniesStoreSlice, ICompanySice, ICurrentCompanySlice } from './companies.slice.dto';


export const getAllCompanies = createAsyncThunk('get/companies/all', async (): Promise<ICompaniesSlice> => {
    try {
        const resources = await companiesRoutes.getAllCompanies();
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

const getCurrentCompany = (companies: ICompanySice[]): ICurrentCompanySlice => {
    if(companies.length > 0){
        return {
            idPeriod: companies[0].periods[0].id,
            razon_social: companies[0].razon_social,
            period: companies[0].periods[0].period
        }
    }

    return initialCurrentCompanyState
}

export default COMPANY_SLICE.reducer;
