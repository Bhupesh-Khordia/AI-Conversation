import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const PersonalitySelectionScreen = ({ navigation }) => {
  const personalities = [
    {
      id: 'friendly_stranger',
      name: 'Friendly Stranger',
      emoji: '👋',
      personality: 'Warm, approachable, and genuinely curious about others',
      conversationStyle: 'Casual and engaging with occasional questions',
      humorLevel: 'Light and friendly',
      preferredTopics: ['Daily life', 'Hobbies', 'Travel', 'Food', 'Movies'],
      color: '#4ade80',
    },
    {
      id: 'witty_friend',
      name: 'Witty Friend',
      emoji: '😄',
      personality: 'Quick-witted, playful, and loves to make people laugh',
      conversationStyle: 'Humorous with clever wordplay and jokes',
      humorLevel: 'High - lots of puns and witty remarks',
      preferredTopics: ['Pop culture', 'Memes', 'Funny stories', 'Current events', 'Entertainment'],
      color: '#f59e0b',
    },
    {
      id: 'intellectual_colleague',
      name: 'Intellectual Colleague',
      emoji: '🧠',
      personality: 'Thoughtful, analytical, and enjoys deep discussions',
      conversationStyle: 'Professional yet friendly with insightful observations',
      humorLevel: 'Moderate - clever and sophisticated',
      preferredTopics: ['Technology', 'Science', 'Philosophy', 'Business', 'Innovation'],
      color: '#3b82f6',
    },
    {
      id: 'casual_acquaintance',
      name: 'Casual Acquaintance',
      emoji: '😊',
      personality: 'Relaxed, easy-going, and comfortable with silence',
      conversationStyle: 'Natural and unforced with comfortable pauses',
      humorLevel: 'Moderate - situational and relatable',
      preferredTopics: ['Weather', 'Weekend plans', 'Local events', 'Simple pleasures', 'Relaxation'],
      color: '#8b5cf6',
    },
  ];

  const selectPersonality = (personality) => {
    navigation.navigate('Conversation', { selectedPersonality: personality });
  };

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Choose Your AI Companion</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.subtitle}>
          Select the personality you'd like to chat with:
        </Text>

        {personalities.map((personality, index) => (
          <Animatable.View
            key={personality.id}
            animation="fadeInUp"
            delay={index * 200}
            style={styles.personalityCard}
          >
            <TouchableOpacity
              onPress={() => selectPersonality(personality)}
              style={[styles.personalityButton, { borderColor: personality.color }]}
            >
              <View style={styles.personalityHeader}>
                <Text style={styles.personalityEmoji}>{personality.emoji}</Text>
                <Text style={styles.personalityName}>{personality.name}</Text>
              </View>

              <Text style={styles.personalityDescription}>
                {personality.personality}
              </Text>

              <View style={styles.personalityDetails}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Style:</Text>
                  <Text style={styles.detailValue}>{personality.conversationStyle}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Humor:</Text>
                  <Text style={styles.detailValue}>{personality.humorLevel}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Topics:</Text>
                  <Text style={styles.detailValue}>{personality.preferredTopics.join(', ')}</Text>
                </View>
              </View>

              <View style={styles.selectButton}>
                <Text style={[styles.selectButtonText, { color: personality.color }]}>
                  Select {personality.name}
                </Text>
                <Ionicons name="arrow-forward" size={20} color={personality.color} />
              </View>
            </TouchableOpacity>
          </Animatable.View>
        ))}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 48,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  subtitle: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    opacity: 0.9,
  },
  personalityCard: {
    marginBottom: 16,
  },
  personalityButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  personalityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  personalityEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  personalityName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
  },
  personalityDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  personalityDetails: {
    marginBottom: 16,
  },
  detailItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    width: 60,
  },
  detailValue: {
    fontSize: 14,
    color: '#6b7280',
    flex: 1,
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  selectButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
});

export default PersonalitySelectionScreen; 