import { useDispatch } from 'react-redux';
import {
	combineReducers,
	configureStore,
	type PreloadedState,
} from '@reduxjs/toolkit';
import { NAV_SLICE } from './navItems/navSlice';
import { configureMiddleware } from './redux-middleware';

const DEV =
	import.meta.env.VITE_ENV !== 'test' && import.meta.env.VITE_ENV !== 'production';

export const rootReducer = combineReducers({
	[NAV_SLICE.name]: NAV_SLICE.reducer
});

/**
 * Creates a redux store using redux toolkit.
 */
export const AppStore = configureStore({
	middleware: configureMiddleware(DEV),
	devTools: DEV,
	reducer: {
		[NAV_SLICE.name]: NAV_SLICE.reducer
	},
});

export type AppState = ReturnType<typeof AppStore.getState>;

export const setupStore = (preloadedState?: PreloadedState<AppState>) => {
	return configureStore({
		reducer: rootReducer,
		preloadedState,
	});
};

export type AppStoreType = ReturnType<typeof setupStore>;

export type AppDispatch = typeof AppStore.dispatch;

export const useAppDispatch = () => useDispatch();
