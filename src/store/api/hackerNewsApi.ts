import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { HackerNewsItem, Story, Comment } from '@/types'

const BASE_URL = 'https://hacker-news.firebaseio.com/v0'

export const hackerNewsApi = createApi({
    reducerPath: 'hackerNewsApi',
    baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
    tagTypes: ['News', 'Story', 'Comment'],
    endpoints: (builder) => ({
        getTopStories: builder.query<number[], void>({
            query: () => ({
                url: '/topstories.json',
                method: 'GET'
            }),
            providesTags: ['News'],
            transformResponse: (response: number[]) => response.slice(0, 100)
        }),

        getStory: builder.query<Story, number>({
            query: (id) => `/item/${id}.json`,
            providesTags: (_result, _error, id) => [{ type: 'Story', id }],
            transformResponse: (response: HackerNewsItem): Story => ({
                id: response.id,
                title: response.title || '',
                points: response.score || 0,
                user: response.by || 'anonymous',
                time: response.time,
                time_ago: '',
                comments_count: response.descendants || 0,
                type: response.type,
                url: response.url,
                domain: response.url ? new URL(response.url).hostname : '',
                content: response.text || '',
                comments: [],
                kids: response.kids || []
            })
        }),

        getComment: builder.query<Comment, number>({
            query: (id) => `/item/${id}.json`,
            providesTags: (_result, _error, id) => [{ type: 'Comment', id }],
            transformResponse: (response: HackerNewsItem): Comment => ({
                id: response.id,
                user: response.by || null,
                time: response.time,
                time_ago: '',
                content: response.text || '',
                comments: [],
                level: 0,
                kids: response.kids || []
            })
        })
    })
})

export const {
    useGetTopStoriesQuery,
    useGetStoryQuery,
    useGetCommentQuery,
    useLazyGetCommentQuery
} = hackerNewsApi