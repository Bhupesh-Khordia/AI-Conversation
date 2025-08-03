import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import VoiceService from '../services/VoiceService';

const HomeScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [voiceAvailable, setVoiceAvailable] = useState(true);
  const voiceService = new VoiceService();

  useEffect(() => {
    checkVoiceAvailability();
  }, []);

  const checkVoiceAvailability = async () => {
    try {
      const available = await voiceService.checkVoiceAvailability();
      setVoiceAvailable(available);
    } catch (error) {
      console.error('Error checking voice availability:', error);
      setVoiceAvailable(false);
    }
  };

  const startConversation = async () => {
    setLoading(true);
    try {
      // Initialize voice service
      const initialized = await voiceService.initializeVoice();
      if (!initialized) {
        Alert.alert('Error', 'Failed to initialize voice service');
        return;
      }

      // Navigate to personality selection screen
      navigation.navigate('PersonalitySelection');
    } catch (error) {
      console.error('Error starting conversation:', error);
      Alert.alert('Error', 'Failed to start conversation');
    } finally {
      setLoading(false);
    }
  };

  const showFeatures = () => {
    Alert.alert(
      'App Features',
      '🎭 Choose from 4 different AI personalities\n\n' +
      '🗣️ Voice-based conversations with text input\n\n' +
      '🎯 Manual conversation evaluation\n\n' +
      '📊 Humor, engagement & creativity scoring\n\n' +
      '💡 Personalized improvement suggestions\n\n' +
      '🎨 Natural, human-like interactions',
      [{ text: 'Got it!', style: 'default' }]
    );
  };

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* App Title */}
        <Animatable.View
          animation="fadeInDown"
          duration={1000}
          style={styles.titleContainer}
        >
          <Ionicons name="chatbubbles" size={80} color="white" />
          <Text style={styles.appTitle}>AI Conversation</Text>
          <Text style={styles.appSubtitle}>Choose your AI companion and start chatting</Text>
        </Animatable.View>

        {/* Welcome Text */}
        <Animatable.View
          animation="fadeInUp"
          delay={300}
          style={styles.welcomeContainer}
        >
          <Text style={styles.welcomeText}>
            Experience natural conversations with AI personalities.
            Choose your preferred companion and get personalized feedback on your
            conversation skills!
          </Text>
        </Animatable.View>

        {/* Features List */}
        <Animatable.View
          animation="fadeInUp"
          delay={600}
          style={styles.featuresContainer}
        >
          <View style={styles.featuresBox}>
            <Text style={styles.featuresTitle}>What you'll experience:</Text>
            <View style={styles.featuresList}>
              {[
                '🎭 Choose from 4 AI personalities',
                '🗣️ Voice & text conversations',
                '🎯 Manual evaluation control',
                '📊 Detailed scoring & feedback',
                '💡 Personalized improvement tips'
              ].map((feature, index) => (
                <Text key={index} style={styles.featureText}>
                  {feature}
                </Text>
              ))}
            </View>
          </View>
        </Animatable.View>

        {/* Start Button */}
        <Animatable.View
          animation="fadeInUp"
          delay={900}
          style={styles.buttonContainer}
        >
          <TouchableOpacity
            onPress={startConversation}
            disabled={loading}
            style={[styles.startButton, loading && styles.startButtonDisabled]}
          >
            <Text style={[styles.startButtonText, loading && styles.startButtonTextDisabled]}>
              {loading ? 'Initializing...' : 'Choose AI Companion'}
            </Text>
          </TouchableOpacity>
        </Animatable.View>

        {/* Info Button */}
        <Animatable.View
          animation="fadeInUp"
          delay={1200}
          style={styles.infoContainer}
        >
          <TouchableOpacity
            onPress={showFeatures}
            style={styles.infoButton}
          >
            <Text style={styles.infoButtonText}>Learn More</Text>
          </TouchableOpacity>
        </Animatable.View>

        {/* Voice Status */}
        <Animatable.View
          animation="fadeInUp"
          delay={1500}
          style={styles.statusContainer}
        >
          <Ionicons
            name={voiceAvailable ? 'mic' : 'mic-off'}
            size={20}
            color={voiceAvailable ? '#4ade80' : '#ef4444'}
          />
          <Text style={styles.statusText}>
            Voice {voiceAvailable ? 'Available' : 'Unavailable'}
          </Text>
        </Animatable.View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  appTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 16,
    marginBottom: 8,
  },
  appSubtitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  welcomeContainer: {
    marginBottom: 32,
  },
  welcomeText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    lineHeight: 24,
    marginBottom: 16,
  },
  featuresContainer: {
    marginBottom: 32,
    width: '100%',
  },
  featuresBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    padding: 16,
  },
  featuresTitle: {
    color: 'white',
    fontWeight: '600',
    fontSize: 18,
    marginBottom: 12,
    textAlign: 'center',
  },
  featuresList: {
    gap: 8,
  },
  featureText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 16,
  },
  buttonContainer: {
    width: '100%',
  },
  startButton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 8,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  startButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#667eea',
  },
  startButtonTextDisabled: {
    color: '#6b7280',
  },
  infoContainer: {
    marginTop: 16,
  },
  infoButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  infoButtonText: {
    color: 'white',
    fontWeight: '500',
  },
  statusContainer: {
    marginTop: 32,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    color: 'rgba(255, 255, 255, 0.8)',
    marginLeft: 8,
  },
});

export default HomeScreen; 