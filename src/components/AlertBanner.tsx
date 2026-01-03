import { motion, AnimatePresence } from 'framer-motion'
import { X, AlertTriangle, AlertCircle, Info } from 'lucide-react'
import type { RiskLevel } from '../services/scamDetector'

interface AlertBannerProps {
    riskLevel: RiskLevel
    message: string
    explanation?: string
    onDismiss?: () => void
}

export default function AlertBanner({ riskLevel, message, explanation, onDismiss }: AlertBannerProps) {
    if (riskLevel === 'safe') return null

    const getConfig = () => {
        switch (riskLevel) {
            case 'high':
                return {
                    icon: <AlertTriangle className="w-6 h-6" />,
                    bgColor: 'bg-danger-500/10',
                    borderColor: 'border-danger-500',
                    textColor: 'text-danger-500',
                    title: '🚨 SCAM ALERT',
                }
            case 'medium':
                return {
                    icon: <AlertCircle className="w-6 h-6" />,
                    bgColor: 'bg-warning-500/10',
                    borderColor: 'border-warning-500',
                    textColor: 'text-warning-500',
                    title: '⚠️ WARNING',
                }
            case 'low':
                return {
                    icon: <Info className="w-6 h-6" />,
                    bgColor: 'bg-yellow-400/10',
                    borderColor: 'border-yellow-400',
                    textColor: 'text-yellow-400',
                    title: 'ℹ️ CAUTION',
                }
            default:
                return null
        }
    }

    const config = getConfig()
    if (!config) return null

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -100, opacity: 0 }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                className={`${config.bgColor} ${config.borderColor} border-2 rounded-xl p-4 mb-4 relative ${riskLevel === 'high' ? 'pulse-danger' : ''
                    }`}
            >
                <div className="flex items-start gap-3">
                    <div className={config.textColor}>{config.icon}</div>

                    <div className="flex-1">
                        <h3 className={`font-bold text-lg mb-1 ${config.textColor}`}>
                            {config.title}
                        </h3>
                        <p className="text-white font-semibold mb-1">{message}</p>
                        {explanation && (
                            <p className="text-sm text-gray-300">{explanation}</p>
                        )}
                    </div>

                    {onDismiss && (
                        <button
                            onClick={onDismiss}
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    )}
                </div>

                {riskLevel === 'high' && (
                    <div className="mt-3 pt-3 border-t border-danger-500/30">
                        <p className="text-sm font-semibold text-white">
                            🛑 DO NOT share any information. Consider ending this call immediately.
                        </p>
                    </div>
                )}
            </motion.div>
        </AnimatePresence>
    )
}
