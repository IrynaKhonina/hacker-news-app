import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { NewsItem } from '@/types'

interface NewsState {
    items: NewsItem[]
    lastUpdated: number | null
    autoRefresh: boolean
    loading: boolean
    error: string | null
}

const initialState: NewsState = {
    items: [],
    lastUpdated: null,
    autoRefresh: true,
    loading: false,
    error: null
}

const newsSlice = createSlice({
    name: 'news',
    initialState,
    reducers: {
        setNews: (state, action: PayloadAction<NewsItem[]>) => {
            state.items = action.payload
            state.lastUpdated = Date.now()
            state.loading = false
            state.error = null
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload
        },
        toggleAutoRefresh: (state) => {
            state.autoRefresh = !state.autoRefresh
        },
        manualRefresh: (state) => {
            state.lastUpdated = Date.now()
        }
    }
})

export const { setNews, setLoading, setError, toggleAutoRefresh, manualRefresh } = newsSlice.actions
export default newsSlice.reducer