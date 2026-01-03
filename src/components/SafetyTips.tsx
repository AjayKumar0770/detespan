import { motion } from 'framer-motion'
import { Shield, Lock, Phone } from 'lucide-react'
import { safetyTips } from '../data/scamPatterns'

export default function SafetyTips() {
    return (
        <div className="card h-full flex flex-col">
            <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-indigo-400" />
                <h3 className="text-lg font-semibold">Safety Tips</h3>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-2" style={{ maxHeight: '500px' }}>
                {safetyTips.map((tip, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="glass-strong rounded-lg p-3 hover:bg-white/10 transition-colors"
                    >
                        <div className="flex items-start gap-3">
                            <div className="text-2xl flex-shrink-0">{tip.icon}</div>
                            <div>
                                <h4 className="font-semibold text-white mb-1">{tip.title}</h4>
                                <p className="text-sm text-gray-300 leading-relaxed">{tip.description}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {/* Emergency Contact */}
                <div className="mt-6 p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-lg">
                    <h4 className="font-semibold text-indigo-400 mb-2 flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Report Scams
                    </h4>
                    <div className="space-y-1 text-sm text-gray-300">
                        <p>📞 National Cyber Crime Helpline: <strong className="text-white">1930</strong></p>
                        <p>🌐 Online: <strong className="text-white">cybercrime.gov.in</strong></p>
                        <p>💰 Financial Fraud: <strong className="text-white">155260</strong></p>
                    </div>
                </div>

                {/* RBI Guidelines */}
                <div className="mt-4 p-4 bg-safe-500/10 border border-safe-500/30 rounded-lg">
                    <h4 className="font-semibold text-safe-400 mb-2 flex items-center gap-2">
                        <Lock className="w-4 h-4" />
                        RBI Guidelines
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-300">
                        <li>✓ Banks never ask for OTP, PIN, or CVV</li>
                        <li>✓ KYC updates are done in-branch or via official app</li>
                        <li>✓ No legitimate caller will ask for remote access</li>
                        <li>✓ Refunds don't require payment approvals</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
