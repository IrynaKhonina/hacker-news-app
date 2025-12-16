import React from 'react'
import NewsList from '@/components/NewsList/NewsList'
import styles from './HomePage.module.css'

const HomePage: React.FC = () => {
    return (
        <div className={styles.homePage}>
            <NewsList />
        </div>
    )
}

export default HomePage