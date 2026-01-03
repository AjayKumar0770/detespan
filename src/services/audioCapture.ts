export interface AudioCaptureService {
    startCapture: () => Promise<MediaStream>
    stopCapture: () => void
    getAudioChunks: () => Blob[]
}

class AudioCapture implements AudioCaptureService {
    private mediaStream: MediaStream | null = null
    private mediaRecorder: MediaRecorder | null = null
    private audioChunks: Blob[] = []

    async startCapture(): Promise<MediaStream> {
        try {
            // Request microphone permission
            this.mediaStream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    sampleRate: 44100,
                },
            })

            // Initialize MediaRecorder for chunking
            this.mediaRecorder = new MediaRecorder(this.mediaStream, {
                mimeType: 'audio/webm',
            })

            this.audioChunks = []

            this.mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    this.audioChunks.push(event.data)
                }
            }

            // Start recording with 1-second chunks
            this.mediaRecorder.start(1000)

            return this.mediaStream
        } catch (error) {
            console.error('Error accessing microphone:', error)
            throw new Error('Microphone access denied or not available')
        }
    }

    stopCapture(): void {
        if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
            this.mediaRecorder.stop()
        }

        if (this.mediaStream) {
            this.mediaStream.getTracks().forEach((track) => track.stop())
            this.mediaStream = null
        }

        this.mediaRecorder = null
    }

    getAudioChunks(): Blob[] {
        return this.audioChunks
    }
}

export const audioCapture = new AudioCapture()
