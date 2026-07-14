import { configureStore } from '@reduxjs/toolkit';
import {BaseApi} from '@/app/Api/BaseApi'
import {appReducer, appSlice} from '@/app/ui/App/Slices/app-slice'
import {favoritesReducer, favoritesSlice} from '@/app/ui/App/Slices/favorites-slice'


export const store = configureStore({
    reducer: {
        [appSlice.name]: appReducer,
        [BaseApi.reducerPath]: BaseApi.reducer,
        [favoritesSlice.name]: favoritesReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(BaseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;