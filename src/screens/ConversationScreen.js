import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import Modal from 'react-native-modal';
import AIConversationService from '../services/AIConversationService';
import VoiceService from '../services/VoiceService';
import EvaluationService from '../services/EvaluationService';

const ConversationScreen = ({ navigation, route }) => {
  const { selectedPersonality } = route.params || {};
  
  const [conversation, setConversation] = useState({
    messages: [],
    currentRole: selectedPersonality,
    isInitialized: false,
  });
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showEvaluation, setShowEvaluation] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [textInput, setTextInput] = useState('');
  const [showTextInput, setShowTextInput] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const aiService = useRef(new AIConversationService());
  const voiceService = useRef(new VoiceService());
  const evaluationService = useRef(new EvaluationService());
  const scrollViewRef = useRef();
  const textInputRef = useRef();

  useEffect(() => {
    initializeConversation();
    setupVoiceCallbacks();
    
    return () => {
      voiceService.current.cleanup();
    };
  }, []);

  const initializeConversation = async () => {
    try {
      setIsProcessing(true);
      
      // Use selected personality or get a random one
      const role = selectedPersonality || aiService.current.selectRandomRole();
      
      const result = await aiService.current.initializeConversationWithRole(role);
      
      setConversation(prev => ({
        ...prev,
        currentRole: role,
        isInitialized: true,
        messages: [
          {
            id: Date.now(),
            role: 'assistant',
            content: result.aiResponse,
            timestamp: new Date().toISOString(),
          },
        ],
      }));

      // Speak the initial response
      await voiceService.current.speakText(result.aiResponse);
    } catch (error) {
      console.error('Error initializing conversation:', error);
      Alert.alert('Error', 'Failed to start conversation');
    } finally {
      setIsProcessing(false);
    }
  };

  const setupVoiceCallbacks = () => {
    voiceService.current.setCallbacks({
      onSpeechStart: () => setIsListening(true),
      onSpeechEnd: () => setIsListening(false),
      onSpeechResults: handleSpeechResults,
      onSpeechError: handleSpeechError,
      onTtsStart: () => setIsSpeaking(true),
      onTtsFinish: () => setIsSpeaking(false),
      onTtsError: handleTtsError,
    });
  };

  const handleSpeechResults = async (results) => {
    if (results && results.length > 0) {
      const userMessage = results[0];
      await processUserInput(userMessage);
    }
  };

  const handleSpeechError = (error) => {
    console.error('Speech recognition error:', error);
    Alert.alert('Speech Recognition Error', 'Failed to recognize speech. Please try again or use text input.');
  };

  const handleTtsError = (error) => {
    console.error('TTS error:', error);
    setIsSpeaking(false);
  };

  const processUserInput = async (userMessage) => {
    try {
      setIsProcessing(true);
      
      // Add user message to conversation
      const userMsg = {
        id: Date.now(),
        role: 'user',
        content: userMessage,
        timestamp: new Date().toISOString(),
      };

      setConversation(prev => ({
        ...prev,
        messages: [...prev.messages, userMsg],
      }));

      // Get AI response
      const aiResponse = await aiService.current.processUserInput(userMessage);
      
      // Add AI response to conversation
      const aiMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString(),
      };

      setConversation(prev => ({
        ...prev,
        messages: [...prev.messages, aiMsg],
      }));

      // Speak the AI response
      await voiceService.current.speakText(aiResponse);
    } catch (error) {
      console.error('Error processing user input:', error);
      Alert.alert('Error', 'Failed to process your message');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTextSubmit = async () => {
    if (textInput.trim()) {
      await processUserInput(textInput.trim());
      setTextInput('');
      setShowTextInput(false);
    }
  };

  const handleTextInputKeyPress = ({ nativeEvent }) => {
    if (nativeEvent.key === 'Enter' && !nativeEvent.shiftKey) {
      handleTextSubmit();
    }
  };

  const evaluateConversation = async () => {
    if (isEvaluating) return; // Prevent spam clicking
    
    try {
      setIsEvaluating(true);
      const conversationState = aiService.current.getConversationState();
      const result = await evaluationService.current.evaluateConversation(
        conversationState.conversationHistory,
        conversationState.currentRole
      );
      
      setEvaluation(result);
      setShowEvaluation(true);
    } catch (error) {
      console.error('Error evaluating conversation:', error);
      Alert.alert('Evaluation Error', 'Failed to evaluate conversation.');
    } finally {
      setIsEvaluating(false);
    }
  };

  const toggleListening = async () => {
    if (isListening) {
      await voiceService.current.stopListening();
    } else {
      await voiceService.current.startListening();
    }
  };

  const toggleTextInput = () => {
    setShowTextInput(!showTextInput);
    if (!showTextInput) {
      // Focus the text input when opening
      setTimeout(() => {
        textInputRef.current?.focus();
      }, 100);
    }
  };

  const endConversation = async () => {
    try {
      await voiceService.current.stopListening();
      await voiceService.current.stopSpeaking();
      navigation.goBack();
    } catch (error) {
      console.error('Error ending conversation:', error);
      navigation.goBack();
    }
  };

  const renderMessage = (message) => {
    const isUser = message.role === 'user';
    
    return (
      <Animatable.View
        key={message.id}
        animation="fadeInUp"
        duration={500}
        style={[styles.messageContainer, isUser ? styles.userMessage : styles.aiMessage]}
      >
        <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.aiBubble]}>
          <Text style={[styles.messageText, isUser ? styles.userText : styles.aiText]}>
            {message.content}
          </Text>
          <Text style={[styles.timestamp, isUser ? styles.userTimestamp : styles.aiTimestamp]}>
            {new Date(message.timestamp).toLocaleTimeString()}
          </Text>
        </View>
      </Animatable.View>
    );
  };

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      style={styles.container}
    >
      {/* Fixed Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.headerButton}
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>
              {conversation.currentRole?.name || 'AI Conversation'}
            </Text>
            <Text style={styles.headerSubtitle}>
              {conversation.currentRole?.personality || 'Loading...'}
            </Text>
            <Text style={styles.demoIndicator}>🎤 Demo Mode - Speech Recognition Simulated for Interview</Text>
          </View>
          
          <TouchableOpacity
            onPress={endConversation}
            style={styles.headerButton}
          >
            <Ionicons name="close" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Messages */}
      <KeyboardAvoidingView 
        style={styles.messagesContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.scrollView}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd()}
          showsVerticalScrollIndicator={false}
        >
          {conversation.messages.map(renderMessage)}
          
          {isProcessing && (
            <View style={styles.processingContainer}>
              <ActivityIndicator size="small" color="white" />
              <Text style={styles.processingText}>AI is thinking...</Text>
            </View>
          )}
        </ScrollView>

        {/* Text Input */}
        {showTextInput && (
          <View style={styles.textInputContainer}>
            <View style={styles.textInputWrapper}>
              <TextInput
                ref={textInputRef}
                style={styles.textInput}
                value={textInput}
                onChangeText={setTextInput}
                placeholder="Type your message..."
                placeholderTextColor="#9ca3af"
                multiline
                maxLength={500}
                onKeyPress={handleTextInputKeyPress}
                returnKeyType="send"
                blurOnSubmit={false}
              />
            </View>
            <TouchableOpacity
              onPress={handleTextSubmit}
              disabled={!textInput.trim()}
              style={[styles.sendButton, !textInput.trim() && styles.sendButtonDisabled]}
            >
              <Ionicons name="send" size={20} color={textInput.trim() ? 'white' : '#9ca3af'} />
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>

      {/* Fixed Bottom Controls */}
      <View style={styles.bottomControls}>
        {/* Voice Controls */}
        <View style={styles.voiceControls}>
          <TouchableOpacity
            onPress={toggleListening}
            disabled={isProcessing || isSpeaking}
            style={[
              styles.voiceButton,
              isListening && styles.voiceButtonActive,
              (isProcessing || isSpeaking) && styles.voiceButtonDisabled
            ]}
          >
            <Ionicons
              name={isListening ? 'stop' : 'mic'}
              size={24}
              color={isListening ? 'white' : '#667eea'}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={toggleTextInput}
            style={[styles.textButton, showTextInput && styles.textButtonActive]}
          >
            <Ionicons name="create-outline" size={24} color={showTextInput ? '#667eea' : 'white'} />
          </TouchableOpacity>

          {isSpeaking && (
            <View style={styles.speakingContainer}>
              <ActivityIndicator size="small" color="white" />
              <Text style={styles.speakingText}>Speaking...</Text>
            </View>
          )}
        </View>

        {/* Evaluation Button */}
        {conversation.messages.length > 2 && (
          <TouchableOpacity
            onPress={evaluateConversation}
            disabled={isEvaluating}
            style={[styles.evaluateButton, isEvaluating && styles.evaluateButtonDisabled]}
          >
            {isEvaluating ? (
              <>
                <ActivityIndicator size="small" color="white" />
                <Text style={styles.evaluateButtonText}>Evaluating...</Text>
              </>
            ) : (
              <>
                <Ionicons name="analytics" size={20} color="white" />
                <Text style={styles.evaluateButtonText}>Evaluate Chat</Text>
              </>
            )}
          </TouchableOpacity>
        )}

        <Text style={styles.voiceHint}>
          {isListening
            ? '🎤 Recording... Speak now! (Demo Mode)'
            : isProcessing
            ? '🔄 Processing speech recognition...'
            : isSpeaking
            ? '🗣️ AI is speaking...'
            : showTextInput
            ? '✏️ Type your message (Enter to send)'
            : '🎤 Tap mic to speak (Demo Mode) or ✏️ pencil to type'}
        </Text>
      </View>

      {/* Evaluation Modal */}
      <Modal
        isVisible={showEvaluation}
        onBackdropPress={() => setShowEvaluation(false)}
        style={styles.modal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Conversation Evaluation</Text>

            {evaluation && (
              <>
                {/* Scores */}
                <View style={styles.scoresContainer}>
                  <View style={styles.scoreItem}>
                    <Text style={styles.scoreLabel}>Humor</Text>
                    <Text style={styles.scoreValue}>{evaluation.scores.humor}%</Text>
                  </View>
                  <View style={styles.scoreBar}>
                    <View
                      style={[styles.scoreBarFill, { width: `${evaluation.scores.humor}%` }]}
                    />
                  </View>

                  <View style={styles.scoreItem}>
                    <Text style={styles.scoreLabel}>Engagement</Text>
                    <Text style={styles.scoreValue}>{evaluation.scores.engagement}%</Text>
                  </View>
                  <View style={styles.scoreBar}>
                    <View
                      style={[styles.scoreBarFill, { width: `${evaluation.scores.engagement}%` }]}
                    />
                  </View>

                  <View style={styles.scoreItem}>
                    <Text style={styles.scoreLabel}>Creativity</Text>
                    <Text style={styles.scoreValue}>{evaluation.scores.creativity}%</Text>
                  </View>
                  <View style={styles.scoreBar}>
                    <View
                      style={[styles.scoreBarFill, { width: `${evaluation.scores.creativity}%` }]}
                    />
                  </View>

                  <View style={styles.scoreItem}>
                    <Text style={styles.scoreLabel}>Overall</Text>
                    <Text style={styles.overallScore}>{evaluation.scores.overall}%</Text>
                  </View>
                </View>

                {/* Feedback */}
                <View style={styles.feedbackContainer}>
                  <Text style={styles.feedbackTitle}>Feedback:</Text>
                  <Text style={styles.feedbackText}>
                    {evaluation.feedback.overallAssessment}
                  </Text>
                </View>

                {/* Suggestions */}
                <View style={styles.suggestionsContainer}>
                  <Text style={styles.suggestionsTitle}>Suggestions:</Text>
                  {evaluation.suggestions.map((suggestion, index) => (
                    <Text key={index} style={styles.suggestionText}>
                      • {suggestion}
                    </Text>
                  ))}
                </View>
              </>
            )}

            {/* Action Buttons */}
            <View style={styles.modalButtons}>
              <TouchableOpacity
                onPress={() => {
                  setShowEvaluation(false);
                  aiService.current.resetConversation();
                  navigation.navigate('PersonalitySelection');
                }}
                style={styles.modalButtonSecondary}
              >
                <Text style={styles.modalButtonSecondaryText}>New Conversation</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                onPress={() => setShowEvaluation(false)}
                style={styles.modalButtonPrimary}
              >
                <Text style={styles.modalButtonPrimaryText}>Continue</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 48,
    paddingBottom: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  headerButton: {
    padding: 8,
  },
  headerCenter: {
    flex: 1,
    marginHorizontal: 16,
  },
  headerTitle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    textAlign: 'center',
  },
  demoIndicator: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
  messagesContainer: {
    flex: 1,
    marginTop: 100, // Account for fixed header
    marginBottom: 120, // Account for fixed bottom controls
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  messageContainer: {
    marginBottom: 16,
  },
  userMessage: {
    alignItems: 'flex-end',
  },
  aiMessage: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
  },
  userBubble: {
    backgroundColor: '#3b82f6',
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: '#e5e7eb',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
  },
  userText: {
    color: 'white',
  },
  aiText: {
    color: '#374151',
  },
  timestamp: {
    fontSize: 12,
    marginTop: 4,
  },
  userTimestamp: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  aiTimestamp: {
    color: '#6b7280',
  },
  processingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  processingText: {
    color: 'white',
    marginLeft: 8,
  },
  textInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    gap: 8,
  },
  textInputWrapper: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    maxHeight: 100,
  },
  textInput: {
    fontSize: 16,
    minHeight: 20,
    maxHeight: 80,
  },
  sendButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  bottomControls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 16,
  },
  voiceControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  voiceButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
  },
  voiceButtonActive: {
    backgroundColor: '#ef4444',
  },
  voiceButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  textButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
  },
  textButtonActive: {
    backgroundColor: 'white',
  },
  speakingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 16,
  },
  speakingText: {
    color: 'white',
    marginLeft: 8,
  },
  evaluateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  evaluateButtonDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  evaluateButtonText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 8,
  },
  voiceHint: {
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    fontSize: 12,
  },
  modal: {
    margin: 0,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#374151',
  },
  scoresContainer: {
    marginBottom: 24,
  },
  scoreItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  scoreLabel: {
    color: '#6b7280',
    fontSize: 16,
  },
  scoreValue: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  overallScore: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  scoreBar: {
    width: '100%',
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    height: 8,
    marginBottom: 16,
  },
  scoreBarFill: {
    backgroundColor: '#3b82f6',
    borderRadius: 4,
    height: 8,
  },
  feedbackContainer: {
    marginBottom: 24,
  },
  feedbackTitle: {
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
    fontSize: 16,
  },
  feedbackText: {
    color: '#6b7280',
    fontSize: 14,
    lineHeight: 20,
  },
  suggestionsContainer: {
    marginBottom: 24,
  },
  suggestionsTitle: {
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
    fontSize: 16,
  },
  suggestionText: {
    color: '#6b7280',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 4,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButtonSecondary: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalButtonSecondaryText: {
    fontWeight: '500',
    color: '#374151',
  },
  modalButtonPrimary: {
    flex: 1,
    backgroundColor: '#3b82f6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalButtonPrimaryText: {
    fontWeight: '500',
    color: 'white',
  },
});

export default ConversationScreen; 