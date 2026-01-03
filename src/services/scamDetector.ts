import { scamPatterns, type ScamPattern } from '../data/scamPatterns'

export type RiskLevel = 'safe' | 'low' | 'medium' | 'high'

export interface ThreatDetection {
    riskLevel: RiskLevel
    threats: DetectedThreat[]
    overallScore: number
}

export interface DetectedThreat {
    pattern: ScamPattern
    matchedKeywords: string[]
    context: string
    timestamp: Date
}

class ScamDetectorService {
    /**
     * Analyze text for scam patterns
     */
    analyzeText(text: string): ThreatDetection {
        const lowerText = text.toLowerCase()
        const threats: DetectedThreat[] = []

        // Check each scam pattern
        for (const pattern of scamPatterns) {
            const matchedKeywords: string[] = []

            // Check if any keywords match
            for (const keyword of pattern.keywords) {
                if (lowerText.includes(keyword.toLowerCase())) {
                    matchedKeywords.push(keyword)
                }
            }

            // If keywords matched, add to threats
            if (matchedKeywords.length > 0) {
                threats.push({
                    pattern,
                    matchedKeywords,
                    context: this.extractContext(text, matchedKeywords[0]),
                    timestamp: new Date(),
                })
            }
        }

        // Calculate overall risk
        const { riskLevel, score } = this.calculateRisk(threats)

        return {
            riskLevel,
            threats,
            overallScore: score,
        }
    }

    /**
     * Calculate overall risk level based on detected threats
     */
    private calculateRisk(threats: DetectedThreat[]): { riskLevel: RiskLevel; score: number } {
        if (threats.length === 0) {
            return { riskLevel: 'safe', score: 0 }
        }

        // Weight different risk levels
        const riskWeights = {
            low: 1,
            medium: 3,
            high: 5,
        }

        let totalScore = 0
        let highestRisk: RiskLevel = 'low'

        for (const threat of threats) {
            const weight = riskWeights[threat.pattern.riskLevel]
            totalScore += weight

            // Track highest risk level
            if (threat.pattern.riskLevel === 'high') {
                highestRisk = 'high'
            } else if (threat.pattern.riskLevel === 'medium' && highestRisk !== 'high') {
                highestRisk = 'medium'
            }
        }

        // Normalize score to 0-100
        const normalizedScore = Math.min(100, (totalScore / threats.length) * 20)

        // Determine overall risk level
        let overallRisk: RiskLevel = 'safe'

        if (normalizedScore >= 80 || highestRisk === 'high') {
            overallRisk = 'high'
        } else if (normalizedScore >= 50 || highestRisk === 'medium') {
            overallRisk = 'medium'
        } else if (normalizedScore >= 20) {
            overallRisk = 'low'
        }

        return { riskLevel: overallRisk, score: normalizedScore }
    }

    /**
     * Extract context around matched keyword
     */
    private extractContext(text: string, keyword: string, contextLength: number = 50): string {
        const lowerText = text.toLowerCase()
        const lowerKeyword = keyword.toLowerCase()
        const index = lowerText.indexOf(lowerKeyword)

        if (index === -1) {
            return text.substring(0, contextLength)
        }

        const start = Math.max(0, index - contextLength)
        const end = Math.min(text.length, index + keyword.length + contextLength)

        let context = text.substring(start, end)

        if (start > 0) context = '...' + context
        if (end < text.length) context = context + '...'

        return context
    }

    /**
     * Get risk color for UI
     */
    getRiskColor(riskLevel: RiskLevel): string {
        const colors = {
            safe: '#22c55e',
            low: '#eab308',
            medium: '#f59e0b',
            high: '#ef4444',
        }
        return colors[riskLevel]
    }

    /**
     * Get risk label
     */
    getRiskLabel(riskLevel: RiskLevel): string {
        const labels = {
            safe: 'Safe',
            low: 'Low Risk',
            medium: 'Medium Risk',
            high: 'High Risk - Likely Scam',
        }
        return labels[riskLevel]
    }
}

export const scamDetector = new ScamDetectorService()
