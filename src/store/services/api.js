import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
  }),
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: () => '/categories/all',
    }),
    getCategoryProducts: builder.query({
  query: (id) => `/categories/${id}`,
}),

getProductById: builder.query({
  query: (id) => `/products/${id}`,
}),
sendOrder: builder.mutation({
  query: (body) => ({ url: '/order/send', method: 'POST', body }),
}),

sendCoupon: builder.mutation({
  query: (body) => ({ url: '/sale/send', method: 'POST', body }),
}),


    getAllProducts: builder.query({
      query: () => '/products/all',
    }),
  }),
});


export const {
  useGetCategoriesQuery,
  useGetAllProductsQuery,
  useGetProductByIdQuery,
  useSendOrderMutation,
  useSendCouponMutation,
  useGetCategoryProductsQuery,
} = api;