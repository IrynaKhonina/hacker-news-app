
import styles from './ErrorBoundary.module.css'
import {Component, ErrorInfo, ReactNode} from "react";

interface Props {
    children: ReactNode
}

interface State {
    hasError: boolean
    error: Error | null
}

class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null
    }

    public static getDerivedStateFromError(error: Error): State {
        return {
            hasError: true,
            error
        }
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error:', error, errorInfo)
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className={styles.errorBoundary}>
                    <div className={styles.errorContent}>
                        <h2>Something went wrong</h2>
                        <p className={styles.errorMessage}>
                            {this.state.error?.message || 'An unexpected error occurred'}
                        </p>
                        <button
                            className={styles.retryButton}
                            onClick={() => this.setState({ hasError: false, error: null })}
                        >
                            Try again
                        </button>
                    </div>
                </div>
            )
        }

        return this.props.children
    }
}

export default ErrorBoundary