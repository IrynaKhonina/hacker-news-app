import { configureStore } from '@reduxjs/toolkit'
import { hackerNewsApi } from './api/hackerNewsApi'
import newsReducer from './slices/newsSlice'
import commentsReducer from './slices/commentsSlice'

export const store = configureStore({
    reducer: {
        [hackerNewsApi.reducerPath]: hackerNewsApi.reducer,
        news: newsReducer,
        comments: commentsReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(hackerNewsApi.middleware)
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch