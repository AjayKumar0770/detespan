import { motion, AnimatePresence } from 'framer-motion'
import type { RiskLevel } from '../services/scamDetector'

interface RiskMeterProps {
    riskLevel: RiskLevel
    score: number
}

export default function RiskMeter({ riskLevel, score }: RiskMeterProps) {
    const getColor = () => {
        switch (riskLevel) {
            case 'safe':
                return '#22c55e'
            case 'low':
                return '#eab308'
            case 'medium':
                return '#f59e0b'
            case 'high':
                return '#ef4444'
            default:
                return '#6b7280'
        }
    }

    const getLabel = () => {
        switch (riskLevel) {
            case 'safe':
                return 'Safe'
            case 'low':
                return 'Low Risk'
            case 'medium':
                return 'Medium Risk'
            case 'high':
                return 'DANGER - Likely Scam'
            default:
                return 'Monitoring'
        }
    }

    const circumference = 2 * Math.PI * 70
    const strokeDashoffset = circumference - (score / 100) * circumference

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-48 h-48">
                {/* Background circle */}
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="96"
                        cy="96"
                        r="70"
                        stroke="rgba(255, 255, 255, 0.1)"
                        strokeWidth="12"
                        fill="none"
                    />
                    {/* Progress circle */}
                    <motion.circle
                        cx="96"
                        cy="96"
                        r="70"
                        stroke={getColor()}
                        strokeWidth="12"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                </svg>

                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={riskLevel}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-center"
                        >
                            <div
                                className="text-4xl font-bold mb-1"
                                style={{ color: getColor() }}
                            >
                                {Math.round(score)}
                            </div>
                            <div className="text-xs text-gray-400">Risk Score</div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Pulse effect for high risk */}
                {riskLevel === 'high' && (
                    <motion.div
                        className="absolute inset-0 rounded-full"
                        style={{
                            border: `4px solid ${getColor()}`,
                            opacity: 0.5,
                        }}
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.5, 0, 0.5],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                )}
            </div>

            {/* Risk label */}
            <motion.div
                key={riskLevel}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="mt-4 text-center"
            >
                <div
                    className="text-xl font-bold px-6 py-2 rounded-full inline-block"
                    style={{
                        color: getColor(),
                        backgroundColor: `${getColor()}20`,
                        border: `2px solid ${getColor()}40`,
                    }}
                >
                    {getLabel()}
                </div>
            </motion.div>
        </div>
    )
}
