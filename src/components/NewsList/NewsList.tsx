import React, { useEffect, useRef, useCallback } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import NewsItem from '../NewsItem/NewsItem'
import Loading from '../Loading/Loading'
import { setNews, setLoading, setError, manualRefresh, toggleAutoRefresh } from '@/store/slices/newsSlice'

import { NewsItem as NewsItemType, HackerNewsItem } from '@/types'
import { RootState } from '@/store'
import styles from './NewsList.module.css'
import {useTopStories} from "@/src/hooks/useTopStories.ts";

// Тип для успешного промиса с HackerNewsItem
type FulfilledResult = PromiseFulfilledResult<HackerNewsItem>

const NewsList: React.FC = () => {
    const dispatch = useDispatch()

    // Используем кастомный хук
    const {
        data: storyIds = [],
        isLoading: isLoadingIds,
        error,
        refetch
    } = useTopStories()

    const { items: newsItems, lastUpdated, autoRefresh } = useSelector((state: RootState) => state.news)

    const autoRefreshRef = useRef<NodeJS.Timeout>()
    const lastUpdateRef = useRef<number | null>(null)

    // Функция для загрузки деталей новостей
    const fetchNewsDetails = useCallback(async (ids: number[]) => {
        dispatch(setLoading(true))

        try {
            const responses = await Promise.allSettled(
                ids.slice(0, 100).map(id =>
                    fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(res => res.json())
                )
            )

            const news: NewsItemType[] = responses
                .filter((result): result is FulfilledResult =>
                    result.status === 'fulfilled' &&
                    result.value &&
                    result.value.type === 'story' &&
                    !result.value.deleted
                )
                .map(result => {
                    const item = result.value
                    return {
                        id: item.id,
                        title: item.title || '',
                        points: item.score || 0,
                        user: item.by || 'anonymous',
                        time: item.time,
                        time_ago: '',
                        comments_count: item.descendants || 0,
                        type: item.type,
                        url: item.url,
                        domain: item.url ? new URL(item.url).hostname : '',
                        kids: item.kids || []
                    }
                })
                .sort((a, b) => b.time - a.time)

            dispatch(setNews(news))
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to fetch news'
            dispatch(setError(errorMessage))
            console.error('Error fetching news:', err)
        }
    }, [dispatch])

    // Загрузка новостей при получении ID
    useEffect(() => {
        if (storyIds.length > 0) {
            fetchNewsDetails(storyIds)
        }
    }, [storyIds, fetchNewsDetails])

    // Создаем handleRefresh с useCallback, чтобы избежать циклических зависимостей
    const handleRefresh = useCallback(() => {
        refetch()
        dispatch(manualRefresh())
        lastUpdateRef.current = Date.now()
    }, [refetch, dispatch])

    // Настройка автообновления
    useEffect(() => {
        if (autoRefresh) {
            autoRefreshRef.current = setInterval(() => {
                handleRefresh()
            }, 60000) // 1 минута
        }

        return () => {
            if (autoRefreshRef.current) {
                clearInterval(autoRefreshRef.current)
            }
        }
    }, [autoRefresh, handleRefresh])

    const formatLastUpdated = useCallback(() => {
        if (!lastUpdated) return ''
        const diff = Date.now() - lastUpdated
        const minutes = Math.floor(diff / 60000)
        return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`
    }, [lastUpdated])

    if (isLoadingIds && newsItems.length === 0) {
        return <Loading message="Loading latest news..." />
    }

    if (error) {
        return (
            <div className={styles.errorContainer}>
                <h2>Error loading news</h2>
                <p>Please try again later</p>
                <button onClick={handleRefresh} className={styles.retryButton}>
                    Retry
                </button>
            </div>
        )
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Hacker News</h1>
                <div className={styles.controls}>
                    <div className={styles.lastUpdated}>
                        Last updated: {formatLastUpdated()}
                    </div>
                    <button onClick={handleRefresh} className={styles.refreshButton}>
                        🔄 Refresh
                    </button>
                    <div className={styles.autoRefresh}>
                        <label className={styles.switch}>
                            <input
                                type="checkbox"
                                checked={autoRefresh}
                                onChange={() => dispatch(toggleAutoRefresh())}
                            />
                            <span className={styles.slider}></span>
                        </label>
                        <span className={styles.autoRefreshLabel}>Auto-refresh</span>
                    </div>
                </div>
            </div>

            <div className={styles.newsList}>
                {newsItems.map((news, index) => (
                    <NewsItem key={news.id} news={news} index={index} />
                ))}
            </div>

            {isLoadingIds && newsItems.length > 0 && (
                <div className={styles.loadingMore}>
                    <Loading message="Updating news..." />
                </div>
            )}
        </div>
    )
}

export default NewsList