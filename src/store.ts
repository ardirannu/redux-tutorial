import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './slices/counterSlice';
import postReducer from './slices/postSlice';
import { apiSlice } from "./slices/apiSlice";

// Membuat store utama Redux
export const store = configureStore({
    reducer: {
        // Menambahkan reducer untuk counter
        counter: counterReducer,

        // Menambahkan reducer untuk post
        post: postReducer,

        // Menambahkan reducer bawaan dari RTK Query API slice
        [apiSlice.reducerPath]: apiSlice.reducer,
    },

    // Menambahkan middleware bawaan + middleware dari RTK Query
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiSlice.middleware),
});

// ------------------------------------------------------------
// Tipe bawaan Redux Toolkit (berguna untuk TypeScript)
// ------------------------------------------------------------

// RootState → merepresentasikan seluruh state global aplikasi
// (hasil dari kombinasi semua reducer di atas)
export type RootState = ReturnType<typeof store.getState>;

// AppDispatch → tipe khusus untuk fungsi dispatch Redux
// digunakan agar dispatch dikenali oleh TypeScript saat memanggil action
export type AppDispatch = typeof store.dispatch;
