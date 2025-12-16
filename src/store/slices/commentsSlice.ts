import { createSlice, PayloadAction } from '@reduxjs/toolkit'


interface CommentsState {
    expandedComments: Set<number>
    loadingComments: Set<number>
    lastUpdated: number | null
}

const initialState: CommentsState = {
    expandedComments: new Set<number>(),
    loadingComments: new Set<number>(),
    lastUpdated: null
}

const commentsSlice = createSlice({
    name: 'comments',
    initialState,
    reducers: {
        toggleComment: (state, action: PayloadAction<number>) => {
            const id = action.payload
            if (state.expandedComments.has(id)) {
                state.expandedComments.delete(id)
            } else {
                state.expandedComments.add(id)
            }
        },
        addLoadingComment: (state, action: PayloadAction<number>) => {
            state.loadingComments.add(action.payload)
        },
        removeLoadingComment: (state, action: PayloadAction<number>) => {
            state.loadingComments.delete(action.payload)
        },
        setCommentsUpdated: (state) => {
            state.lastUpdated = Date.now()
        }
    }
})

export const {
    toggleComment,
    addLoadingComment,
    removeLoadingComment,
    setCommentsUpdated
} = commentsSlice.actions
export default commentsSlice.reducer