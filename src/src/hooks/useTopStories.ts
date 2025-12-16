import { useGetTopStoriesQuery } from '@/store/api/hackerNewsApi'

export const useTopStories = () => {
    return useGetTopStoriesQuery(undefined)
}