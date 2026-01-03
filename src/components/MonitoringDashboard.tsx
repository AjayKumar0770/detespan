import { useState } from 'react'
import { ArrowLeft, Mic, MicOff, Clock, AlertTriangle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAudioMonitor } from '../hooks/useAudioMonitor'
import RiskMeter from './RiskMeter'
import AlertBanner from './AlertBanner'
import TranscriptView from './TranscriptView'
import SafetyTips from './SafetyTips'
import { formatDuration } from '../utils/formatters'

interface MonitoringDashboardProps {
    onBack: () => void
}

export default function MonitoringDashboard({ onBack }: MonitoringDashboardProps) {
    const {
        isMonitoring,
        transcript,
        currentThreat,
        allThreats,
        error,
        duration,
        startMonitoring,
        stopMonitoring,
    } = useAudioMonitor()

    const [dismissedAlerts, setDismissedAlerts] = useState<Set<string>>(new Set())

    const handleToggleMonitoring = async () => {
        if (isMonitoring) {
            stopMonitoring()
        } else {
            await startMonitoring()
        }
    }

    const currentRiskLevel = currentThreat?.riskLevel || 'safe'
    const currentScore = currentThreat?.overallScore || 0

    // Get the most recent high-priority threat
    const activeThreats = currentThreat?.threats.filter(
        (threat) => !dismissedAlerts.has(threat.timestamp.toISOString())
    ) || []

    return (
        <div className="min-h-screen">
            {/* Header */}
            <div className="border-b border-white/10 bg-black/20 backdrop-blur-lg sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={onBack}
                            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span>Back</span>
                        </button>

                        <div className="flex items-center gap-4">
                            {isMonitoring && (
                                <div className="flex items-center gap-2 text-gray-400">
                                    <Clock className="w-4 h-4" />
                                    <span className="font-mono">{formatDuration(duration)}</span>
                                </div>
                            )}

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleToggleMonitoring}
                                className={`btn ${isMonitoring
                                    ? 'bg-danger-500 hover:bg-danger-600'
                                    : 'btn-primary'
                                    } flex items-center gap-2`}
                            >
                                {isMonitoring ? (
                                    <>
                                        <MicOff className="w-5 h-5" />
                                        Stop Monitoring
                                    </>
                                ) : (
                                    <>
                                        <Mic className="w-5 h-5" />
                                        Start Monitoring
                                    </>
                                )}
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-8">
                {/* Error Display */}
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-danger-500/10 border border-danger-500 rounded-xl p-4 mb-6"
                    >
                        <div className="flex items-start gap-3">
                            <AlertTriangle className="w-6 h-6 text-danger-500 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold text-danger-500 mb-1">Error</h3>
                                <p className="text-white">{error}</p>
                                <p className="text-sm text-gray-400 mt-2">
                                    Make sure you're using Chrome or Edge browser and have granted microphone permissions.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeThreats.length > 0 && (
                    <div className="mb-6">
                        {activeThreats.slice(0, 3).map((threat) => (
                            <AlertBanner
                                key={threat.timestamp.toISOString()}
                                riskLevel={threat.pattern.riskLevel}
                                message={threat.pattern.description}
                                explanation={threat.pattern.explanation}
                                onDismiss={() => {
                                    setDismissedAlerts((prev) => new Set(prev).add(threat.timestamp.toISOString()))
                                }}
                            />
                        ))}
                    </div>
                )}

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Left Column - Risk Meter & Stats */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Risk Meter */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="card text-center"
                        >
                            <h3 className="text-lg font-semibold mb-6">Risk Level</h3>
                            <RiskMeter riskLevel={currentRiskLevel} score={currentScore} />

                            {isMonitoring && (
                                <div className="mt-6 pt-6 border-t border-white/10">
                                    <div className="flex items-center justify-center gap-2 text-sm">
                                        <div className="w-3 h-3 bg-danger-500 rounded-full animate-pulse" />
                                        <span className="text-gray-400">Monitoring Active</span>
                                    </div>
                                </div>
                            )}
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="card"
                        >
                            <h3 className="text-lg font-semibold mb-4">Session Stats</h3>
                            <div className="space-y-3">
                                <StatRow label="Threats Detected" value={allThreats.length} />
                                <StatRow label="Transcript Entries" value={transcript.length} />
                                <StatRow
                                    label="Highest Risk"
                                    value={
                                        allThreats.length > 0
                                            ? allThreats.some((t) => t.pattern.riskLevel === 'high')
                                                ? 'High'
                                                : allThreats.some((t) => t.pattern.riskLevel === 'medium')
                                                    ? 'Medium'
                                                    : 'Low'
                                            : 'None'
                                    }
                                />
                            </div>
                        </motion.div>
                    </div>

                    {/* Middle Column - Transcript */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-1"
                    >
                        <TranscriptView entries={transcript} />
                    </motion.div>

                    {/* Right Column - Safety Tips */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="lg:col-span-1"
                    >
                        <SafetyTips />
                    </motion.div>
                </div>

                {/* Instructions */}
                {!isMonitoring && transcript.length === 0 && !error && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-center mt-12 max-w-2xl mx-auto"
                    >
                        <div className="glass-strong rounded-2xl p-8">
                            <Mic className="w-16 h-16 text-indigo-400 mx-auto mb-4" />
                            <h3 className="text-2xl font-semibold mb-3">Ready to Protect You</h3>
                            <p className="text-gray-300 mb-6">
                                Click "Start Monitoring" to begin analyzing your call in real-time.
                                VoiceShield will listen for scam patterns and alert you immediately if anything suspicious is detected.
                            </p>
                            <div className="text-left space-y-2 text-sm text-gray-400">
                                <p>✓ Grant microphone permission when prompted</p>
                                <p>✓ Keep this tab open during your call</p>
                                <p>✓ Watch for real-time risk alerts</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    )
}

function StatRow({ label, value }: { label: string; value: string | number }) {
    return (
        <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm">{label}</span>
            <span className="font-semibold text-white">{value}</span>
        </div>
    )
}
