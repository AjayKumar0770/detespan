import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { formatTime } from '../utils/formatters'
import type { TranscriptEntry } from '../hooks/useAudioMonitor'

interface TranscriptViewProps {
    entries: TranscriptEntry[]
}

export default function TranscriptView({ entries }: TranscriptViewProps) {
    const scrollRef = useRef<HTMLDivElement>(null)

    // Auto-scroll to bottom when new entries arrive
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [entries])

    const getRiskColor = (riskLevel: string) => {
        switch (riskLevel) {
            case 'high':
                return 'border-l-danger-500 bg-danger-500/5'
            case 'medium':
                return 'border-l-warning-500 bg-warning-500/5'
            case 'low':
                return 'border-l-yellow-400 bg-yellow-400/5'
            default:
                return 'border-l-safe-500 bg-safe-500/5'
        }
    }

    return (
        <div className="card h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Live Transcript</h3>
                <span className="text-sm text-gray-400">{entries.length} entries</span>
            </div>

            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto space-y-3 pr-2"
                style={{ maxHeight: '400px' }}
            >
                {entries.length === 0 ? (
                    <div className="text-center text-gray-500 py-8">
                        <p>Waiting for speech...</p>
                        <p className="text-sm mt-2">Start speaking to see the transcript</p>
                    </div>
                ) : (
                    entries.map((entry) => (
                        <motion.div
                            key={entry.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`border-l-4 pl-4 py-2 rounded-r ${getRiskColor(entry.riskLevel)}`}
                        >
                            <div className="flex items-start justify-between gap-2 mb-1">
                                <span className="text-xs text-gray-400">
                                    {formatTime(entry.timestamp)}
                                </span>
                                {entry.riskLevel !== 'safe' && (
                                    <span className="text-xs font-semibold uppercase px-2 py-0.5 rounded bg-white/10">
                                        {entry.riskLevel} risk
                                    </span>
                                )}
                            </div>
                            <p className="text-white leading-relaxed">{entry.text}</p>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    )
}
