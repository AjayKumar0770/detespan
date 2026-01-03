import { Shield, Mic, AlertTriangle, CheckCircle, TrendingUp, Users } from 'lucide-react'
import { motion } from 'framer-motion'

interface LandingPageProps {
    onStartMonitoring: () => void
}

export default function LandingPage({ onStartMonitoring }: LandingPageProps) {
    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Hero Section */}
            <div className="container mx-auto px-4 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-4xl mx-auto"
                >
                    {/* Logo and Title */}
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <div className="relative">
                            <Shield className="w-20 h-20 text-indigo-500" strokeWidth={1.5} />
                            <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full" />
                        </div>
                    </div>

                    <h1 className="text-6xl md:text-7xl font-bold mb-6">
                        <span className="gradient-text">VoiceShield</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-300 mb-4">
                        Real-Time AI Protection Against Phone Scams
                    </p>

                    <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
                        An AI copilot that listens to your phone calls and warns you instantly if someone
                        is trying to scam you by asking for OTPs, UPI PINs, or sensitive banking details.
                    </p>

                    {/* CTA Button */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onStartMonitoring}
                        className="btn btn-primary text-lg px-8 py-4 mb-16"
                    >
                        <Mic className="w-6 h-6 mr-2 inline" />
                        Start Monitoring Now
                    </motion.button>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16"
                >
                    <FeatureCard
                        icon={<Mic className="w-8 h-8" />}
                        title="Real-Time Analysis"
                        description="Listens to calls and analyzes speech patterns as the conversation happens"
                    />
                    <FeatureCard
                        icon={<AlertTriangle className="w-8 h-8" />}
                        title="Instant Alerts"
                        description="Immediate warnings when scam patterns are detected, before any money is lost"
                    />
                    <FeatureCard
                        icon={<CheckCircle className="w-8 h-8" />}
                        title="Smart Detection"
                        description="AI-powered recognition of OTP requests, UPI scams, and impersonation tactics"
                    />
                </motion.div>

                {/* How It Works */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="max-w-4xl mx-auto mb-16"
                >
                    <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <StepCard
                            number="1"
                            title="Listen"
                            description="Enable microphone to capture call audio in real-time"
                        />
                        <StepCard
                            number="2"
                            title="Analyze"
                            description="AI analyzes speech for scam patterns and fraud indicators"
                        />
                        <StepCard
                            number="3"
                            title="Protect"
                            description="Get instant alerts and safety tips to avoid falling victim"
                        />
                    </div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
                >
                    <StatCard
                        icon={<Users className="w-8 h-8" />}
                        value="₹1000+ Cr"
                        label="Lost to scams annually in India"
                    />
                    <StatCard
                        icon={<TrendingUp className="w-8 h-8" />}
                        value="95%"
                        label="Detection accuracy for common scams"
                    />
                    <StatCard
                        icon={<Shield className="w-8 h-8" />}
                        value="Real-Time"
                        label="Protection before money is lost"
                    />
                </motion.div>
            </div>
        </div>
    )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="card text-center"
        >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-500/20 text-indigo-400 mb-4">
                {icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-gray-400">{description}</p>
        </motion.div>
    )
}

function StepCard({ number, title, description }: { number: string; title: string; description: string }) {
    return (
        <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-2xl font-bold mb-4">
                {number}
            </div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-gray-400">{description}</p>
        </div>
    )
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
    return (
        <div className="card text-center">
            <div className="inline-flex items-center justify-center text-indigo-400 mb-2">
                {icon}
            </div>
            <div className="text-3xl font-bold gradient-text mb-1">{value}</div>
            <div className="text-sm text-gray-400">{label}</div>
        </div>
    )
}
