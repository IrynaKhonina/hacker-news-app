import React from 'react'
import { Link } from 'react-router-dom'
import { formatTime } from '@/utils/helpers'
import styles from './NewsItem.module.css'
import { NewsItem as NewsItemType } from '@/types'

interface NewsItemProps {
    news: NewsItemType
    index: number
}

const NewsItem: React.FC<NewsItemProps> = ({ news, index }) => {
    return (
        <article className={styles.newsItem}>
            <div className={styles.rank}>{index + 1}</div>

            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.title}>
                        {news.url ? (
                            <a
                                href={news.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.titleLink}
                            >
                                {news.title}
                            </a>
                        ) : (
                            <Link to={`/news/${news.id}`} className={styles.titleLink}>
                                {news.title}
                            </Link>
                        )}
                    </h3>
                    {news.domain && (
                        <span className={styles.domain}>({news.domain})</span>
                    )}
                </div>

                <div className={styles.meta}>
                    <span className={styles.points}>{news.points || 0} points</span>
                    <span className={styles.separator}>•</span>
                    <span className={styles.user}>by {news.user || 'anonymous'}</span>
                    <span className={styles.separator}>•</span>
                    <span className={styles.time}>{formatTime(news.time)}</span>
                    <span className={styles.separator}>•</span>
                    <Link to={`/news/${news.id}`} className={styles.commentsLink}>
                        {news.comments_count} comments
                    </Link>
                </div>
            </div>
        </article>
    )
}

export default React.memo(NewsItem) 