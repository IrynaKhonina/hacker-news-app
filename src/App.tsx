import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import HomePage from './pages/HomePage/HomePage'
import NewsDetailPage from './pages/NewsDetailPage/NewsDetailPage'

const App: React.FC = () => {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/news/:id" element={<NewsDetailPage />} />
            </Routes>
        </Layout>
    )
}

export default App