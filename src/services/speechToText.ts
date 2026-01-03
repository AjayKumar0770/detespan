export interface SpeechToTextService {
    startRecognition: (onTranscript: (text: string) => void, onError: (error: string) => void) => void
    stopRecognition: () => void
    isSupported: () => boolean
}

class SpeechRecognitionService implements SpeechToTextService {
    private recognition: any = null
    private isRecognizing = false

    constructor() {
        // Check for browser support
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

        if (SpeechRecognition) {
            this.recognition = new SpeechRecognition()
            this.recognition.continuous = true
            this.recognition.interimResults = true
            this.recognition.lang = 'en-IN' // Indian English for better local accent recognition
        }
    }

    isSupported(): boolean {
        return this.recognition !== null
    }

    startRecognition(
        onTranscript: (text: string) => void,
        onError: (error: string) => void
    ): void {
        if (!this.recognition) {
            onError('Speech recognition is not supported in this browser. Please use Chrome or Edge.')
            return
        }

        if (this.isRecognizing) {
            return
        }

        this.recognition.onresult = (event: any) => {
            let interimTranscript = ''
            let finalTranscript = ''

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript

                if (event.results[i].isFinal) {
                    finalTranscript += transcript + ' '
                } else {
                    interimTranscript += transcript
                }
            }

            // Send final transcript for analysis
            if (finalTranscript) {
                onTranscript(finalTranscript.trim())
            }
        }

        this.recognition.onerror = (event: any) => {
            console.error('Speech recognition error:', event.error)

            if (event.error === 'no-speech') {
                // This is normal, don't show error
                return
            }

            if (event.error === 'not-allowed') {
                onError('Microphone permission denied. Please allow microphone access.')
            } else {
                onError(`Speech recognition error: ${event.error}`)
            }
        }

        this.recognition.onend = () => {
            // Auto-restart if still supposed to be recognizing
            if (this.isRecognizing) {
                try {
                    this.recognition.start()
                } catch (error) {
                    console.error('Error restarting recognition:', error)
                }
            }
        }

        try {
            this.recognition.start()
            this.isRecognizing = true
        } catch (error) {
            console.error('Error starting recognition:', error)
            onError('Failed to start speech recognition')
        }
    }

    stopRecognition(): void {
        if (this.recognition && this.isRecognizing) {
            this.isRecognizing = false
            this.recognition.stop()
        }
    }
}

export const speechToText = new SpeechRecognitionService()
