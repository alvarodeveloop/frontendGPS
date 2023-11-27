import { type Dispatch } from 'redux';
import AxiosInstance from "@main/api/axios.confg";
import { INavLink, INavReducer } from "./navTypes.dto";
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast';
import { AxiosError } from 'axios';
import { IErrorAxios } from '@main/common/errorAxios.dto';

const initialState: INavReducer & {error: boolean} = {
    navLinks: [],
    error: false
}

export const NAV_SLICE = createSlice({
    initialState,
    name: 'navReducer',
    reducers: {
        setNavItems: (state, action: PayloadAction<INavLink[]>) => {
			state.navLinks = action.payload
		},
        setHasError: (state, action: PayloadAction<boolean>) => {
			state.error = action.payload
		},
    }
});

export const {
	setNavItems,
    setHasError
} = NAV_SLICE.actions;

export const getNavItems = () => 
    async (dispatch: Dispatch) => {
        try {
            const resources = await AxiosInstance.get<INavLink[]>('/acceso/resources');
            dispatch(setNavItems(resources.data))            
        } catch (error: unknown) {
            displayToastErrorMessages(error as AxiosError<IErrorAxios>)            
            setHasError(true);
        }
    }
