import React from 'react'
import styles from './CommentItem.module.css'
import { Comment } from '@/types'
import { formatTime } from '@/utils/helpers'

interface CommentItemProps {
    comment: Comment
    level: number
    isExpanded: boolean
    hasChildren: boolean
    onToggle: () => void
    isLoading: boolean
}

const CommentItem: React.FC<CommentItemProps> = ({
                                                     comment,
                                                     level,
                                                     isExpanded,
                                                     hasChildren,
                                                     onToggle,
                                                     isLoading
                                                 }) => {
    const marginLeft = Math.min(level * 2, 8)

    return (
        <div
            className={styles.commentItem}
            style={{ marginLeft: `${marginLeft}rem` }}
            data-level={level}
        >
            <div className={styles.commentHeader}>
                <span className={styles.user}>{comment.user || 'anonymous'}</span>
                <span className={styles.time}>{formatTime(comment.time)}</span>
            </div>

            <div
                className={styles.content}
                dangerouslySetInnerHTML={{ __html: comment.content || '' }}
            />

            {hasChildren && (
                <button
                    onClick={onToggle}
                    className={styles.toggleButton}
                    disabled={isLoading}
                    aria-label={isExpanded ? 'Collapse comments' : 'Expand comments'}
                >
          <span className={styles.toggleIcon}>
            {isLoading ? '⏳' : (isExpanded ? '▼' : '▶')}
          </span>
                    <span className={styles.toggleText}>
            {isExpanded ? 'Hide replies' : 'Show replies'}
                        {isLoading && ' (loading...)'}
          </span>
                </button>
            )}
        </div>
    )
}

export default React.memo(CommentItem)