import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export type Post = {
    id: string;
    title: string;
    views: number;
};

// ------------------------------------------------------------
// Membuat RTK Query API Slice
// ------------------------------------------------------------
// createApi digunakan untuk membuat endpoint API secara deklaratif
export const apiSlice = createApi({
    // Nama unik untuk slice reducer di store
    reducerPath: 'data',

    // baseQuery adalah konfigurasi dasar request (URL API utama)
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:3000', // Base URL API
    }),

    tagTypes: ['Posts'],

    // Daftar endpoint (request yang bisa dipanggil)
    endpoints: (builder) => ({
        // Endpoint GET untuk mengambil semua data posts
        getPosts: builder.query<Post[], void>({
            // Fungsi query menentukan path atau parameter dari request
            query: () => '/posts', // berarti GET http://localhost:3000/posts
            providesTags: ['Posts']
        }),
        getPost: builder.query<Post, number>({
            query: (id) => `/posts/${id}`
        }),
        // Endpoint Post untuk menambah data post
        createPost: builder.mutation<Post, Partial<Post>>({
            query: (newPost) => ({
                url: '/posts',
                method: 'POST',
                body: newPost
            }),
            invalidatesTags: ['Posts']
        })
    }),
});

// ------------------------------------------------------------
// Auto-generated Hook dari RTK Query
// ------------------------------------------------------------
// Hook ini otomatis dibuat berdasarkan nama endpoint di atas.
// Digunakan di komponen React untuk memanggil data dengan mudah.
export const { useGetPostsQuery, useLazyGetPostQuery, useCreatePostMutation } = apiSlice;
