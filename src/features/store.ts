import { configureStore } from "@reduxjs/toolkit";
import sensorsReducer from "./sensorsSlice";
import windCalculatorReducer from "./windCalculatorSlice";
import nfsReducer from "./nfsSlice";
import qrReducer from "./qrSlice";
import themeReducer from "./themeSlice";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";


export const store = configureStore({
  reducer: {
    sensors: sensorsReducer,
    windCalculator: windCalculatorReducer,
    nfs: nfsReducer,
    qr: qrReducer,
    theme: themeReducer,
  },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
