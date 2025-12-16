import React, {useCallback, useEffect, useRef, useState} from 'react'
import {Link, useNavigate, useParams} from 'react-router-dom'
import {useDispatch} from 'react-redux'
import Loading from '@/components/Loading/Loading'
import CommentTree from '@/components/CommentTree/CommentTree'
import {setCommentsUpdated} from '@/store/slices/commentsSlice'
import {useGetStoryQuery, useLazyGetCommentQuery} from '@/store/api/hackerNewsApi'
import {formatTime} from '@/utils/helpers'
import styles from './NewsDetailPage.module.css'

const NewsDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [getComment] = useLazyGetCommentQuery()

    const { data: story, isLoading, error, refetch } = useGetStoryQuery(Number(id), {
        skip: !id
    })

    const [autoRefresh, setAutoRefresh] = useState(true)
    const [commentsRefreshing, setCommentsRefreshing] = useState(false)
    const autoRefreshRef = useRef<NodeJS.Timeout>()

    const handleRefreshComments = useCallback(async () => {
        if (story?.kids && story.kids.length > 0) {
            setCommentsRefreshing(true)
            try {
                // Загружаем каждый комментарий по отдельности для обновления
                const promises = story.kids.map(id => getComment(id).unwrap())
                await Promise.all(promises)
                dispatch(setCommentsUpdated())
            } catch (error) {
                console.error('Failed to refresh comments:', error)
            } finally {
                setCommentsRefreshing(false)
            }
        }
    }, [story?.kids, getComment, dispatch])

    useEffect(() => {
        if (autoRefresh && story?.kids && story.kids.length > 0) {
            autoRefreshRef.current = setInterval(() => {
                handleRefreshComments()
            }, 60000)
        }

        return () => {
            if (autoRefreshRef.current) {
                clearInterval(autoRefreshRef.current)
            }
        }
    }, [autoRefresh, story?.kids, handleRefreshComments])

    const handleManualRefresh = () => {
        refetch()
        handleRefreshComments()
    }

    const handleToggleAutoRefresh = () => {
        setAutoRefresh(!autoRefresh)
    }

    if (isLoading) {
        return <Loading message="Loading story..." />
    }

    if (error || !story) {
        return (
            <div className={styles.errorContainer}>
                <h2>Story not found</h2>
                <p>The story you're looking for doesn't exist or has been removed.</p>
                <Link to="/" className={styles.backLink}>
                    ← Back to Home
                </Link>
            </div>
        )
    }

    return (
        <div className={styles.newsDetailPage}>
            <div className={styles.header}>
                <button onClick={() => navigate(-1)} className={styles.backButton}>
                    ← Back
                </button>
                <div className={styles.controls}>
                    <button
                        onClick={handleManualRefresh}
                        className={styles.refreshButton}
                        disabled={commentsRefreshing}
                    >
                        {commentsRefreshing ? 'Refreshing...' : '🔄 Refresh Comments'}
                    </button>
                    <label className={styles.autoRefreshToggle}>
                        <input
                            type="checkbox"
                            checked={autoRefresh}
                            onChange={handleToggleAutoRefresh}
                        />
                        <span className={styles.toggleSlider}></span>
                        <span className={styles.toggleLabel}>Auto-refresh (1min)</span>
                    </label>
                </div>
            </div>

            <article className={styles.story}>
                <div className={styles.storyHeader}>
                    <h1 className={styles.storyTitle}>
                        {story.url ? (
                            <a
                                href={story.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.storyLink}
                            >
                                {story.title}
                                <span className={styles.externalIcon}> ↗</span>
                            </a>
                        ) : (
                            story.title
                        )}
                    </h1>
                    <div className={styles.storyMeta}>
                        <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>Points:</span>
                            <span className={styles.metaValue}>{story.points || 0}</span>
                        </div>
                        <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>Author:</span>
                            <span className={styles.metaValue}>{story.user || 'anonymous'}</span>
                        </div>
                        <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>Date:</span>
                            <span className={styles.metaValue}>{formatTime(story.time)}</span>
                        </div>
                        <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>Comments:</span>
                            <span className={styles.metaValue}>{story.comments_count || 0}</span>
                        </div>
                    </div>
                </div>

                {story.content && (
                    <div
                        className={styles.storyContent}
                        dangerouslySetInnerHTML={{ __html: story.content }}
                    />
                )}

                <div className={styles.commentsHeader}>
                    <h2 className={styles.commentsTitle}>
                        Comments ({story.comments_count || 0})
                    </h2>
                </div>
            </article>

            {story.kids && story.kids.length > 0 ? (
                <div className={styles.commentsSection}>
                    <CommentTree
                        commentIds={story.kids}
                        storyId={story.id}
                    />
                </div>
            ) : (
                <div className={styles.noComments}>
                    No comments yet. Be the first to comment!
                </div>
            )}

            <div className={styles.pageFooter}>
                <Link to="/" className={styles.homeLink}>
                    ← Back to Home
                </Link>
            </div>
        </div>
    )
}

export default NewsDetailPage