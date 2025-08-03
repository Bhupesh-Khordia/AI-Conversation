import * as Speech from 'expo-speech';
import * as Audio from 'expo-av';
import { Platform, Alert } from 'react-native';
import { VOICE_CONFIG } from '../config/api.js';
import SpeechRecognitionService from './SpeechRecognitionService.js';

class VoiceService {
  constructor() {
    this.isListening = false;
    this.isSpeaking = false;
    this.recording = null;
    this.sound = null;
    this.speechRecognition = new SpeechRecognitionService();
    this.callbacks = {
      onSpeechStart: null,
      onSpeechEnd: null,
      onSpeechResults: null,
      onSpeechError: null,
      onTtsStart: null,
      onTtsFinish: null,
      onTtsError: null,
    };
    this.listeningTimeout = null;
    this.setupSpeechRecognitionCallbacks();
  }

  setupSpeechRecognitionCallbacks() {
    this.speechRecognition.setCallbacks({
      onSpeechStart: () => {
        this.isListening = true;
        if (this.callbacks.onSpeechStart) {
          this.callbacks.onSpeechStart();
        }
      },
      onSpeechEnd: () => {
        this.isListening = false;
        if (this.callbacks.onSpeechEnd) {
          this.callbacks.onSpeechEnd();
        }
      },
      onSpeechResults: (results) => {
        if (this.callbacks.onSpeechResults) {
          this.callbacks.onSpeechResults(results);
        }
      },
      onSpeechError: (error) => {
        this.isListening = false;
        if (this.callbacks.onSpeechError) {
          this.callbacks.onSpeechError(error);
        }
      },
    });
  }

  async initializeVoice() {
    try {
      if (!this.speechRecognition.isAvailable()) {
        console.warn('Speech recognition not available, falling back to text input');
        return false;
      }
      console.log('Voice service initialized successfully');
      return true;
    } catch (error) {
      console.error('Error initializing voice service:', error);
      return false;
    }
  }

  async startListening() {
    try {
      if (this.isListening) {
        console.log('Already listening');
        return;
      }

      if (!this.speechRecognition.isAvailable()) {
        Alert.alert(
          'Speech Recognition Unavailable',
          'Speech recognition is not available in this environment. Please use the text input option.',
          [{ text: 'OK' }]
        );
        return;
      }

      console.log('Started listening - speak now!');
      await this.speechRecognition.startListening();
      
      // Set a timeout to automatically stop listening after 15 seconds
      this.listeningTimeout = setTimeout(() => {
        this.stopListening();
      }, 15000);
      
    } catch (error) {
      console.error('Error starting listening:', error);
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
      if (this.listeningTimeout) {
        clearTimeout(this.listeningTimeout);
        this.listeningTimeout = null;
      }

      await this.speechRecognition.stopListening();
      console.log('Stopped listening');
    } catch (error) {
      console.error('Error stopping listening:', error);
      if (this.callbacks.onSpeechError) {
        this.callbacks.onSpeechError(error);
      }
    }
  }

  // New method to handle text input directly
  handleTextInput(text) {
    if (this.callbacks.onSpeechResults) {
      this.callbacks.onSpeechResults([text]);
    }
  }

  async speakText(text) {
    try {
      if (this.isSpeaking) {
        await Speech.stop(); // Stop current speech if any
      }

      this.isSpeaking = true;

      if (this.callbacks.onTtsStart) {
        this.callbacks.onTtsStart();
      }

      const options = {
        rate: VOICE_CONFIG.speechRate,
        pitch: VOICE_CONFIG.pitch,
        language: VOICE_CONFIG.language,
        voice: Platform.OS === 'ios' ? VOICE_CONFIG.voice : VOICE_CONFIG.androidVoice,
        onDone: () => {
          this.isSpeaking = false;
          if (this.callbacks.onTtsFinish) {
            this.callbacks.onTtsFinish();
          }
        },
        onError: (error) => {
          this.isSpeaking = false;
          console.error('TTS Error:', error);
          if (this.callbacks.onTtsError) {
            this.callbacks.onTtsError(error);
          }
        },
      };

      await Speech.speak(text, options);
    } catch (error) {
      this.isSpeaking = false;
      console.error('Error speaking text:', error);
      if (this.callbacks.onTtsError) {
        this.callbacks.onTtsError(error);
      }
    }
  }

  async stopSpeaking() {
    try {
      if (this.isSpeaking) {
        await Speech.stop();
        this.isSpeaking = false;

        if (this.callbacks.onTtsFinish) {
          this.callbacks.onTtsFinish();
        }
      }
    } catch (error) {
      console.error('Error stopping speech:', error);
    }
  }

  async checkVoiceAvailability() {
    try {
      return this.speechRecognition.isAvailable();
    } catch (error) {
      console.error('Error checking voice availability:', error);
      return false;
    }
  }

  async getAvailableVoices() {
    try {
      return [];
    } catch (error) {
      console.error('Error getting available voices:', error);
      return [];
    }
  }

  setCallbacks(callbacks) {
    this.callbacks = { ...this.callbacks, ...callbacks };
  }

  // Event handlers for text-to-speech
  onTtsStart() {
    if (this.callbacks.onTtsStart) {
      this.callbacks.onTtsStart();
    }
  }

  onTtsFinish() {
    if (this.callbacks.onTtsFinish) {
      this.callbacks.onTtsFinish();
    }
  }

  onTtsError(error) {
    if (this.callbacks.onTtsError) {
      this.callbacks.onTtsError(error);
    }
  }

  // Helper methods for natural speech
  addNaturalPauses(text) {
    return text
      .replace(/\./g, '... ')
      .replace(/,/g, ', ')
      .replace(/!/g, '! ')
      .replace(/\?/g, '? ');
  }

  async speakNaturally(text) {
    const naturalText = this.addNaturalPauses(text);
    await this.speakText(naturalText);
  }

  // Cleanup method
  cleanup() {
    if (this.recording) {
      this.recording.stopAndUnloadAsync();
    }
    if (this.isSpeaking) {
      Speech.stop();
    }
    if (this.listeningTimeout) {
      clearTimeout(this.listeningTimeout);
    }
    this.speechRecognition.cleanup();
    this.isListening = false;
    this.isSpeaking = false;
  }
}

export default VoiceService; 