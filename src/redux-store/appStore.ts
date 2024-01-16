/* eslint-disable @typescript-eslint/no-explicit-any */
import { useDispatch } from 'react-redux';
import {
	combineReducers,
	configureStore
} from '@reduxjs/toolkit';
import{ COMPANY_SLICE } from './companiesSlice/companies.slice';
import { configureMiddleware } from './redux-middleware';

const DEV =
	import.meta.env.VITE_ENV !== 'test' && import.meta.env.VITE_ENV !== 'production';

export const rootReducer = combineReducers({
	[COMPANY_SLICE.name] : COMPANY_SLICE.reducer
});

/**
 * Creates a redux store using redux toolkit.
 */
export const AppStore = configureStore({
	middleware: configureMiddleware(DEV),
	devTools: DEV,
	reducer: {
		[COMPANY_SLICE.name] : COMPANY_SLICE.reducer
	}
});

export type RootState = ReturnType<typeof rootReducer>

export type AppState = ReturnType<typeof AppStore.getState>;

export type AppDispatch = typeof AppStore.dispatch<any>;

export const useAppDispatch = () => useDispatch()

export default AppStore



