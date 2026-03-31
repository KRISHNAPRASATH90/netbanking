
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // localStorageimport {configureStore} from "@reduxjs/toolkit"
import adminReducer from "../Slicers/adminSlice"
import userReducer from "../Slicers/userSlice"

const persistConfig = {
  key: 'root',
  storage, // use sessionStorage if needed
};


const rootReducer = combineReducers({
  adminStore: adminReducer,
  userStore:userReducer
});

const persistedReducer = persistReducer(persistConfig, rootReducer);


export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // required for redux-persist
    }),
});

export const persistor = persistStore(store);