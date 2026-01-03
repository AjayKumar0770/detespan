import { useState, useEffect, useCallback } from 'react'
import { audioCapture } from '../services/audioCapture'
import { speechToText } from '../services/speechToText'
import { scamDetector, type ThreatDetection, type DetectedThreat } from '../services/scamDetector'

export interface TranscriptEntry {
    id: string
    text: string
    timestamp: Date
    riskLevel: 'safe' | 'low' | 'medium' | 'high'
}

export function useAudioMonitor() {
    const [isMonitoring, setIsMonitoring] = useState(false)
    const [transcript, setTranscript] = useState<TranscriptEntry[]>([])
    const [currentThreat, setCurrentThreat] = useState<ThreatDetection | null>(null)
    const [allThreats, setAllThreats] = useState<DetectedThreat[]>([])
    const [error, setError] = useState<string | null>(null)
    const [duration, setDuration] = useState(0)

    // Duration timer
    useEffect(() => {
        let interval: NodeJS.Timeout | null = null

        if (isMonitoring) {
            interval = setInterval(() => {
                setDuration((prev) => prev + 1)
            }, 1000)
        } else {
            setDuration(0)
        }

        return () => {
            if (interval) clearInterval(interval)
        }
    }, [isMonitoring])

    // Handle new transcript
    const handleTranscript = useCallback((text: string) => {
        // Analyze for scam patterns
        const detection = scamDetector.analyzeText(text)

        // Add to transcript
        const entry: TranscriptEntry = {
            id: Date.now().toString(),
            text,
            timestamp: new Date(),
            riskLevel: detection.riskLevel,
        }

        setTranscript((prev) => [...prev, entry])
        setCurrentThreat(detection)

        // Add new threats to all threats
        if (detection.threats.length > 0) {
            setAllThreats((prev) => [...prev, ...detection.threats])
        }
    }, [])

    // Handle errors
    const handleError = useCallback((errorMessage: string) => {
        setError(errorMessage)
        setIsMonitoring(false)
    }, [])

    // Start monitoring
    const startMonitoring = useCallback(async () => {
        try {
            setError(null)
            setTranscript([])
            setAllThreats([])
            setCurrentThreat(null)

            // Check if speech recognition is supported
            if (!speechToText.isSupported()) {
                throw new Error('Speech recognition is not supported in this browser. Please use Chrome or Edge.')
            }

            // Start audio capture
            await audioCapture.startCapture()

            // Start speech recognition
            speechToText.startRecognition(handleTranscript, handleError)

            setIsMonitoring(true)
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Failed to start monitoring'
            setError(message)
            setIsMonitoring(false)
        }
    }, [handleTranscript, handleError])

    // Stop monitoring
    const stopMonitoring = useCallback(() => {
        audioCapture.stopCapture()
        speechToText.stopRecognition()
        setIsMonitoring(false)
    }, [])

    return {
        isMonitoring,
        transcript,
        currentThreat,
        allThreats,
        error,
        duration,
        startMonitoring,
        stopMonitoring,
    }
}
