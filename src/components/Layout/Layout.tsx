import React, { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './Layout.module.css'

interface LayoutProps {
    children: ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className={styles.layout}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <Link to="/" className={styles.logo}>
                        <span className={styles.logoH}>H</span>
                        <span className={styles.logoN}>N</span>
                    </Link>

                    <nav className={styles.nav}>
                        <Link to="/" className={styles.navLink}>
                            Home
                        </Link>
                        <a
                            href="https://news.ycombinator.com/newest"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.navLink}
                        >
                            New
                        </a>
                        <a
                            href="https://news.ycombinator.com/ask"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.navLink}
                        >
                            Ask
                        </a>
                        <a
                            href="https://news.ycombinator.com/show"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.navLink}
                        >
                            Show
                        </a>
                    </nav>

                    <div className={styles.themeToggle}>
                        <button className={styles.themeButton}>
                            <span className={styles.themeIcon}>🌙</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className={styles.main}>
                {children}
            </main>

            <footer className={styles.footer}>
                <div className={styles.footerContent}>
                    <p className={styles.footerText}>
                        Built with React, Redux Toolkit & TypeScript
                    </p>
                    <p className={styles.footerLinks}>
                        <a
                            href="https://github.com/HackerNews/API"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.footerLink}
                        >
                            Hacker News API
                        </a>
                        •
                        <a
                            href="https://news.ycombinator.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.footerLink}
                        >
                            Original Site
                        </a>
                        •
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.footerLink}
                        >
                            Source Code
                        </a>
                    </p>
                </div>
            </footer>
        </div>
    )
}

export default Layout