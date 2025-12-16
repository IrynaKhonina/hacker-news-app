import React, { useEffect, useState, useCallback } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import CommentItem from '../CommentItem/CommentItem'
import { Comment } from '@/types'
import {
    toggleComment,
    addLoadingComment,
    removeLoadingComment
} from '@/store/slices/commentsSlice'
import { useLazyGetCommentQuery } from '@/store/api/hackerNewsApi'
import { RootState } from '@/store'
import styles from './CommentTree.module.css'

interface CommentTreeProps {
    commentIds: number[]
    level?: number
    storyId?: number
}

interface CommentWithChildren extends Comment {
    children?: CommentWithChildren[]
}

const CommentTree: React.FC<CommentTreeProps> = ({
                                                     commentIds,
                                                     level = 0,
                                                     storyId
                                                 }) => {
    const dispatch = useDispatch()
    const [getComment] = useLazyGetCommentQuery()
    const [comments, setComments] = useState<CommentWithChildren[]>([])
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set())

    const expandedComments = useSelector(
        (state: RootState) => state.comments.expandedComments
    )

    // Функция для загрузки одного комментария
    const loadSingleComment = useCallback(async (id: number): Promise<CommentWithChildren | null> => {
        try {
            const { data } = await getComment(id)
            if (data) {
                return {
                    ...data,
                    children: []
                }
            }
        } catch (error) {
            console.error('Failed to load comment:', error)
        }
        return null
    }, [getComment])

    // Загрузка комментариев
    const loadComments = useCallback(async (ids: number[]) => {
        try {
            const commentsPromises = ids.map(id => loadSingleComment(id))
            const loadedComments = await Promise.all(commentsPromises)
            const validComments = loadedComments.filter((comment): comment is CommentWithChildren => comment !== null)
            setComments(validComments)
        } catch (error) {
            console.error('Failed to load comments:', error)
        }
    }, [loadSingleComment])

    useEffect(() => {
        if (commentIds.length > 0) {
            loadComments(commentIds)
        }
    }, [commentIds, loadComments])

    const loadChildComments = useCallback(async (parentId: number, childIds: number[]) => {
        dispatch(addLoadingComment(parentId))
        setLoadingIds(prev => new Set([...prev, parentId]))

        try {
            const childrenPromises = childIds.map(id => loadSingleComment(id))
            const loadedChildren = await Promise.all(childrenPromises)
            const validChildren = loadedChildren.filter((comment): comment is CommentWithChildren => comment !== null)

            setComments(prev => {
                const updateComments = (commentsList: CommentWithChildren[]): CommentWithChildren[] => {
                    return commentsList.map(comment => {
                        if (comment.id === parentId) {
                            return {
                                ...comment,
                                children: validChildren
                            }
                        }
                        if (comment.children && comment.children.length > 0) {
                            return {
                                ...comment,
                                children: updateComments(comment.children)
                            }
                        }
                        return comment
                    })
                }
                return updateComments(prev)
            })
        } catch (error) {
            console.error('Failed to load child comments:', error)
        } finally {
            dispatch(removeLoadingComment(parentId))
            setLoadingIds(prev => {
                const next = new Set(prev)
                next.delete(parentId)
                return next
            })
        }
    }, [dispatch, loadSingleComment])

    const handleToggleComment = useCallback(async (comment: CommentWithChildren) => {
        const isExpanded = expandedComments.has(comment.id)
        dispatch(toggleComment(comment.id))

        if (!isExpanded && comment.kids && comment.kids.length > 0 && comment.children?.length === 0) {
            await loadChildComments(comment.id, comment.kids)
        }
    }, [dispatch, expandedComments, loadChildComments])

    const renderComment = useCallback((comment: CommentWithChildren) => {
        const isExpanded = expandedComments.has(comment.id)
        const hasChildren = (comment.kids && comment.kids.length > 0) || false
        const isLoading = loadingIds.has(comment.id)

        return (
            <div key={comment.id} className={styles.commentWrapper}>
                <CommentItem
                    comment={comment}
                    level={level}
                    isExpanded={isExpanded}
                    hasChildren={hasChildren}
                    onToggle={() => handleToggleComment(comment)}
                    isLoading={isLoading}
                />

                {isExpanded && comment.children && comment.children.length > 0 && (
                    <div className={styles.children}>
                        <CommentTree
                            commentIds={comment.children.map(c => c.id)}
                            level={level + 1}
                            storyId={storyId}
                        />
                    </div>
                )}
            </div>
        )
    }, [expandedComments, loadingIds, level, storyId, handleToggleComment])

    if (comments.length === 0) {
        return (
            <div className={styles.noComments}>
                No comments yet
            </div>
        )
    }

    return (
        <div className={styles.commentTree}>
            {comments.map(renderComment)}
        </div>
    )
}

export default React.memo(CommentTree)