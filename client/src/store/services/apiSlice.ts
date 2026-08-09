import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from '../store';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_DEPLOY_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
    prepareHeaders: (headers, { getState }) => {
      const state = getState() as RootState;
      let token = state.auth.token;
      if (!token && typeof window !== 'undefined') {
        token = localStorage.getItem('token');
      }
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Car', 'Bid', 'Wishlist', 'User', 'Payment', 'Contact', 'Admin'],
  endpoints: (builder) => ({
    // Auth
    register: builder.mutation({
      query: (credentials) => ({
        url: '/auth/register',
        method: 'POST',
        body: credentials,
      }),
    }),
    login: builder.mutation({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    getMe: builder.query({
      query: () => '/auth/me',
      providesTags: ['User'],
    }),

    // Cars & Auctions
    getCars: builder.query({
      query: (params) => ({
        url: '/cars',
        params,
      }),
      providesTags: (result) =>
        result
          ? [
            ...result.map(({ _id }: { _id: string }) => ({ type: 'Car' as const, id: _id })),
            { type: 'Car', id: 'LIST' },
          ]
          : [{ type: 'Car', id: 'LIST' }],
    }),
    getCarById: builder.query({
      query: (id) => `/cars/${id}`,
      providesTags: (result, error, id) => [{ type: 'Car', id }],
    }),
    getCarFilters: builder.query({
      query: () => '/cars/filters',
    }),
    getCategories: builder.query({
      query: () => '/cars/categories',
    }),
    getMyCars: builder.query({
      query: () => '/cars/my-cars',
      providesTags: [{ type: 'Car', id: 'MY_CARS' }],
    }),
    createCar: builder.mutation({
      query: (carData) => ({
        url: '/cars',
        method: 'POST',
        body: carData,
      }),
      invalidatesTags: [{ type: 'Car', id: 'LIST' }, { type: 'Car', id: 'MY_CARS' }],
    }),

    // Bids
    placeBid: builder.mutation({
      query: (bidData) => ({
        url: '/bids',
        method: 'POST',
        body: bidData,
      }),
      invalidatesTags: (result, error, { carId }) => [
        { type: 'Car', id: carId },
        { type: 'Bid', id: carId },
        { type: 'Bid', id: 'MY_BIDS' },
      ],
    }),
    getBidsForCar: builder.query({
      query: (carId) => `/bids/car/${carId}`,
      providesTags: (result, error, carId) => [{ type: 'Bid', id: carId }],
    }),
    getUserBids: builder.query({
      query: () => '/bids/my-bids',
      providesTags: [{ type: 'Bid', id: 'MY_BIDS' }],
    }),

    // Profile & Wishlist
    getProfile: builder.query({
      query: () => '/users/profile',
      providesTags: ['User'],
    }),
    updateProfile: builder.mutation({
      query: (data) => ({
        url: '/users/profile',
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),
    uploadAvatar: builder.mutation({
      query: (formData) => ({
        url: '/users/avatar',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['User'],
    }),
    toggleWishlist: builder.mutation({
      query: (carId) => ({
        url: `/users/wishlist/${carId}`,
        method: 'POST',
      }),
      invalidatesTags: ['Wishlist', 'User'],
    }),
    getWishlist: builder.query({
      query: () => '/users/wishlist',
      providesTags: ['Wishlist'],
    }),

    // Payments
    processPayment: builder.mutation({
      query: (paymentData) => ({
        url: '/payments',
        method: 'POST',
        body: paymentData,
      }),
      invalidatesTags: (result, error, { carId }) => [
        { type: 'Car', id: carId },
        { type: 'Payment', id: carId },
      ],
    }),
    getPaymentByCar: builder.query({
      query: (carId) => `/payments/car/${carId}`,
      providesTags: (result, error, carId) => [{ type: 'Payment', id: carId }],
    }),

    // Contacts
    submitContact: builder.mutation({
      query: (data) => ({
        url: '/contacts',
        method: 'POST',
        body: data,
      }),
    }),

    // Admin
    getWonAuctions: builder.query({
      query: () => '/admin/won-auctions',
      providesTags: [{ type: 'Admin', id: 'WON' }],
    }),
    updateShipping: builder.mutation({
      query: ({ carId, shippingStatus }) => ({
        url: `/admin/shipping/${carId}`,
        method: 'PATCH',
        body: { shippingStatus },
      }),
      invalidatesTags: [{ type: 'Admin', id: 'WON' }],
    }),
    getAdminContacts: builder.query({
      query: () => '/admin/contacts',
      providesTags: [{ type: 'Contact', id: 'LIST' }],
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useGetMeQuery,
  useGetCarsQuery,
  useGetCarByIdQuery,
  useGetCarFiltersQuery,
  useGetCategoriesQuery,
  useGetMyCarsQuery,
  useCreateCarMutation,
  usePlaceBidMutation,
  useGetBidsForCarQuery,
  useGetUserBidsQuery,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useUploadAvatarMutation,
  useToggleWishlistMutation,
  useGetWishlistQuery,
  useProcessPaymentMutation,
  useGetPaymentByCarQuery,
  useSubmitContactMutation,
  useGetWonAuctionsQuery,
  useUpdateShippingMutation,
  useGetAdminContactsQuery,
} = apiSlice;
