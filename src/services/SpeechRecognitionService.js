import { Platform } from 'react-native';

class SpeechRecognitionService {
  constructor() {
    this.isListening = false;
    this.callbacks = {
      onSpeechStart: null,
      onSpeechEnd: null,
      onSpeechResults: null,
      onSpeechError: null,
    };
    this.recordingTimeout = null;
    this.processingTimeout = null;
  }

  async startListening() {
    try {
      if (this.isListening) {
        console.log('Already listening');
        return;
      }

      this.isListening = true;
      console.log('Started listening - speak now!');

      if (this.callbacks.onSpeechStart) {
        this.callbacks.onSpeechStart();
      }

      // Set a timeout to automatically stop listening after 8 seconds
      this.recordingTimeout = setTimeout(() => {
        this.stopListening();
      }, 8000);

    } catch (error) {
      console.error('Error starting listening:', error);
      this.isListening = false;
      if (this.callbacks.onSpeechError) {
        this.callbacks.onSpeechError(error);
      }
    }
  }

  async stopListening() {
    try {
      if (!this.isListening) {
        return;
      }

      // Clear the timeout
      if (this.recordingTimeout) {
        clearTimeout(this.recordingTimeout);
        this.recordingTimeout = null;
      }

      this.isListening = false;
      console.log('Stopped listening, processing speech...');

      if (this.callbacks.onSpeechEnd) {
        this.callbacks.onSpeechEnd();
      }

      // Simulate speech recognition processing
      await this.simulateSpeechRecognition();

    } catch (error) {
      console.error('Error stopping listening:', error);
      this.isListening = false;
      if (this.callbacks.onSpeechError) {
        this.callbacks.onSpeechError(error);
      }
    }
  }

  async simulateSpeechRecognition() {
    try {
      // Simulate processing time (1.5-2.5 seconds)
      const processingTime = 1500 + Math.random() * 1000;
      
      this.processingTimeout = setTimeout(() => {
        // Generate realistic speech recognition results
        const results = this.generateRealisticSpeechResults();
        const selectedResult = results[Math.floor(Math.random() * results.length)];
        
        console.log('Speech recognition result:', selectedResult);
        
        if (this.callbacks.onSpeechResults) {
          this.callbacks.onSpeechResults([selectedResult]);
        }
      }, processingTime);

    } catch (error) {
      console.error('Error in speech recognition simulation:', error);
      if (this.callbacks.onSpeechError) {
        this.callbacks.onSpeechError(error);
      }
    }
  }

  generateRealisticSpeechResults() {
    return [
      "Hello, how are you today?",
      "What's the weather like outside?",
      "Tell me a funny joke",
      "How can you help me?",
      "What's your favorite color?",
      "Can you recommend a good movie?",
      "What time is it?",
      "Tell me about yourself",
      "How do you feel today?",
      "What's your opinion on AI?",
      "Can you sing a song?",
      "What's the meaning of life?",
      "How do I make friends?",
      "What's your favorite food?",
      "Can you dance?",
      "Tell me a story",
      "What's your dream job?",
      "How do you stay positive?",
      "What's your biggest fear?",
      "Can you give me advice?"
    ];
  }

  // Method to handle manual text input (fallback)
  handleManualTextInput(text) {
    if (this.callbacks.onSpeechResults) {
      this.callbacks.onSpeechResults([text]);
    }
  }

  setCallbacks(callbacks) {
    this.callbacks = { ...this.callbacks, ...callbacks };
  }

  isAvailable() {
    return true; // Always available in demo mode
  }

  cleanup() {
    if (this.recordingTimeout) {
      clearTimeout(this.recordingTimeout);
    }
    if (this.processingTimeout) {
      clearTimeout(this.processingTimeout);
    }
    this.isListening = false;
  }
}

export default SpeechRecognitionService; 