import { useState } from 'react'
import LandingPage from './components/LandingPage'
import MonitoringDashboard from './components/MonitoringDashboard'

function App() {
    const [currentPage, setCurrentPage] = useState<'landing' | 'dashboard'>('landing')

    return (
        <div className="min-h-screen">
            {currentPage === 'landing' ? (
                <LandingPage onStartMonitoring={() => setCurrentPage('dashboard')} />
            ) : (
                <MonitoringDashboard onBack={() => setCurrentPage('landing')} />
            )}
        </div>
    )
}

export default App
