export interface NewsItem {
    id: number
    title: string
    points: number | null
    user: string | null
    time: number
    time_ago: string
    comments_count: number
    type: string
    url?: string
    domain?: string
    kids?: number[] // добавляем kids
}

export interface Comment {
    id: number
    user: string | null
    time: number
    time_ago: string
    content: string
    comments: Comment[]
    level: number
    kids?: number[] // добавляем kids
    deleted?: boolean
}

export interface Story extends NewsItem {
    content?: string
    comments: Comment[]
    kids?: number[]
}

export type ItemType = 'job' | 'story' | 'comment' | 'poll' | 'pollopt'

export interface HackerNewsItem {
    id: number
    deleted?: boolean
    type: ItemType
    by?: string
    time: number
    text?: string
    dead?: boolean
    parent?: number
    poll?: number
    kids?: number[]
    url?: string
    score?: number
    title?: string
    parts?: number[]
    descendants?: number
}

export interface HackerNewsStory {
    id: number
    title?: string
    score?: number
    by?: string
    time: number
    descendants?: number
    type: string
    url?: string
    kids?: number[]
    deleted?: boolean
}