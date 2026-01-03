export interface ScamPattern {
    keywords: string[]
    category: 'financial' | 'urgency' | 'impersonation' | 'remote_access' | 'refund'
    riskLevel: 'low' | 'medium' | 'high'
    description: string
    explanation: string
}

export const scamPatterns: ScamPattern[] = [
    // Financial credential patterns - HIGHEST RISK
    {
        keywords: ['otp', 'one time password', 'one-time password', 'verification code', '6 digit', 'six digit'],
        category: 'financial',
        riskLevel: 'high',
        description: 'OTP/Verification Code Request',
        explanation: 'Legitimate organizations NEVER ask for OTP over phone. This is a common scam tactic.',
    },
    {
        keywords: ['upi pin', 'upi password', 'mpin', 'm-pin', 'atm pin', 'debit card pin'],
        category: 'financial',
        riskLevel: 'high',
        description: 'UPI/ATM PIN Request',
        explanation: 'Banks and payment apps NEVER ask for your PIN. Sharing this gives complete access to your account.',
    },
    {
        keywords: ['cvv', 'cvv number', 'card verification', 'security code', 'cvc'],
        category: 'financial',
        riskLevel: 'high',
        description: 'CVV/Security Code Request',
        explanation: 'CVV is only needed for online transactions. No legitimate caller will ask for this.',
    },
    {
        keywords: ['account number', 'bank account', 'account details', 'routing number', 'ifsc'],
        category: 'financial',
        riskLevel: 'medium',
        description: 'Bank Account Details Request',
        explanation: 'Be cautious when sharing account details. Verify the caller\'s identity first.',
    },
    {
        keywords: ['credit card number', 'debit card number', 'card number', '16 digit'],
        category: 'financial',
        riskLevel: 'high',
        description: 'Card Number Request',
        explanation: 'Never share your full card number over phone unless you initiated the call to a verified number.',
    },

    // Urgency and threat tactics
    {
        keywords: ['urgent', 'immediately', 'right now', 'within 24 hours', 'last chance', 'final notice'],
        category: 'urgency',
        riskLevel: 'medium',
        description: 'Urgency Pressure Tactic',
        explanation: 'Scammers create false urgency to prevent you from thinking clearly. Take your time.',
    },
    {
        keywords: ['account blocked', 'account suspended', 'account frozen', 'deactivated', 'locked'],
        category: 'urgency',
        riskLevel: 'high',
        description: 'Account Threat',
        explanation: 'Banks notify account issues through official channels, not unsolicited calls.',
    },
    {
        keywords: ['police', 'arrest', 'legal action', 'court', 'warrant', 'investigation'],
        category: 'urgency',
        riskLevel: 'high',
        description: 'Legal Threat',
        explanation: 'Police and courts do NOT call to demand payment or personal information.',
    },
    {
        keywords: ['tax department', 'income tax', 'gst', 'penalty', 'fine'],
        category: 'impersonation',
        riskLevel: 'high',
        description: 'Tax Authority Impersonation',
        explanation: 'Tax departments communicate through official letters, not threatening phone calls.',
    },

    // Impersonation patterns
    {
        keywords: ['bank representative', 'calling from bank', 'bank security', 'fraud department'],
        category: 'impersonation',
        riskLevel: 'medium',
        description: 'Bank Impersonation',
        explanation: 'Verify caller by hanging up and calling your bank\'s official number.',
    },
    {
        keywords: ['kyc update', 'kyc verification', 'kyc expired', 'update kyc', 'complete kyc'],
        category: 'impersonation',
        riskLevel: 'high',
        description: 'KYC Update Scam',
        explanation: 'Banks don\'t call for KYC updates. They send official letters or app notifications.',
    },
    {
        keywords: ['customer care', 'tech support', 'technical support', 'helpdesk'],
        category: 'impersonation',
        riskLevel: 'low',
        description: 'Customer Support Impersonation',
        explanation: 'Verify you\'re speaking to official support by calling the company\'s verified number.',
    },

    // Remote access scams
    {
        keywords: ['anydesk', 'teamviewer', 'remote access', 'screen share', 'install app', 'download app'],
        category: 'remote_access',
        riskLevel: 'high',
        description: 'Remote Access Request',
        explanation: 'NEVER install remote access apps requested by callers. This gives them full control of your device.',
    },
    {
        keywords: ['share screen', 'screen sharing', 'show your screen'],
        category: 'remote_access',
        riskLevel: 'high',
        description: 'Screen Sharing Request',
        explanation: 'Scammers use screen sharing to see your passwords and banking details.',
    },

    // Refund and payment scams
    {
        keywords: ['refund', 'cashback', 'reward', 'prize', 'won', 'lottery', 'congratulations'],
        category: 'refund',
        riskLevel: 'medium',
        description: 'Refund/Prize Scam',
        explanation: 'Unsolicited refund or prize calls are usually scams. Verify independently.',
    },
    {
        keywords: ['payment request', 'collect request', 'approve payment', 'accept request', 'upi request'],
        category: 'financial',
        riskLevel: 'high',
        description: 'Payment Request Scam',
        explanation: 'To receive money, you NEVER need to approve a request. Scammers trick you into sending money.',
    },
    {
        keywords: ['wrong transaction', 'sent by mistake', 'return money', 'sent to wrong number'],
        category: 'refund',
        riskLevel: 'medium',
        description: 'Wrong Transaction Scam',
        explanation: 'Scammers send small amounts then claim it was a mistake to get larger amounts back.',
    },
]

// Safety tips based on RBI and cybersecurity guidelines
export const safetyTips = [
    {
        title: 'Never Share OTP',
        description: 'OTP is like your password. Banks, payment apps, and government agencies NEVER ask for OTP over phone, SMS, or email.',
        icon: '🔐',
    },
    {
        title: 'Never Share PIN/CVV',
        description: 'Your UPI PIN, ATM PIN, and CVV should NEVER be shared with anyone, including bank staff.',
        icon: '🚫',
    },
    {
        title: 'Verify Caller Identity',
        description: 'If someone claims to be from your bank, hang up and call the official number on your bank\'s website or card.',
        icon: '✅',
    },
    {
        title: 'No Remote Access',
        description: 'Never install apps like AnyDesk or TeamViewer at a caller\'s request. This gives them full control of your device.',
        icon: '📱',
    },
    {
        title: 'Beware of Urgency',
        description: 'Scammers create false urgency ("account will be blocked", "legal action"). Take time to verify.',
        icon: '⏰',
    },
    {
        title: 'KYC Updates',
        description: 'Banks don\'t call for KYC updates. They send official letters or in-app notifications.',
        icon: '📄',
    },
    {
        title: 'Payment Requests',
        description: 'To RECEIVE money, you never need to "approve" or "accept" anything. That\'s for SENDING money.',
        icon: '💰',
    },
    {
        title: 'Report Scams',
        description: 'Report scams to Cybercrime Portal (cybercrime.gov.in) or call 1930 (National Cyber Crime Helpline).',
        icon: '📞',
    },
]
