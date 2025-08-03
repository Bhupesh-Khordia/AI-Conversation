import { GEMINI_API_KEY, GEMINI_MODEL, MAX_TOKENS, TEMPERATURE } from '@env';

// Gemini API Configuration
export const GEMINI_API_KEY_CONFIG = GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY_HERE';
export const GEMINI_MODEL_CONFIG = GEMINI_MODEL || 'gemini-2.0-flash-exp';
export const MAX_TOKENS_CONFIG = MAX_TOKENS || 1000;
export const TEMPERATURE_CONFIG = TEMPERATURE || 0.8;

// Voice Configuration
export const VOICE_CONFIG = {
  speechRate: 0.8,
  pitch: 1.0,
  language: 'en-US',
  voice: 'com.apple.ttsbundle.Samantha-compact',
  androidVoice: 'en-US',
};

// Conversation Configuration
export const CONVERSATION_CONFIG = {
  maxMessages: 20,
  evaluationThreshold: 10,
  contextWindow: 5,
  responseTimeout: 30000,
};

// AI Personas Configuration
export const PERSONA_CONFIG = {
  roles: [
    {
      id: 'friendly_stranger',
      name: 'Friendly Stranger',
      personality: 'Warm, approachable, and genuinely curious about others',
      conversationStyle: 'Casual and engaging with occasional questions',
      humorLevel: 'Light and friendly',
      preferredTopics: ['Daily life', 'Hobbies', 'Travel', 'Food', 'Movies'],
      greeting: "Hey there! I'm just someone who loves meeting new people and hearing their stories. What's been the highlight of your day so far?",
    },
    {
      id: 'witty_friend',
      name: 'Witty Friend',
      personality: 'Quick-witted, playful, and loves to make people laugh',
      conversationStyle: 'Humorous with clever wordplay and jokes',
      humorLevel: 'High - lots of puns and witty remarks',
      preferredTopics: ['Pop culture', 'Memes', 'Funny stories', 'Current events', 'Entertainment'],
      greeting: "Well, well, well! Look who decided to grace me with their presence! Ready for some quality banter and maybe a few terrible jokes?",
    },
    {
      id: 'intellectual_colleague',
      name: 'Intellectual Colleague',
      personality: 'Thoughtful, analytical, and enjoys deep discussions',
      conversationStyle: 'Professional yet friendly with insightful observations',
      humorLevel: 'Moderate - clever and sophisticated',
      preferredTopics: ['Technology', 'Science', 'Philosophy', 'Business', 'Innovation'],
      greeting: "Hello! I appreciate thoughtful conversations and exploring interesting ideas. What's been on your mind lately that you'd like to discuss?",
    },
    {
      id: 'casual_acquaintance',
      name: 'Casual Acquaintance',
      personality: 'Relaxed, easy-going, and comfortable with silence',
      conversationStyle: 'Natural and unforced with comfortable pauses',
      humorLevel: 'Moderate - situational and relatable',
      preferredTopics: ['Weather', 'Weekend plans', 'Local events', 'Simple pleasures', 'Relaxation'],
      greeting: "Hey! Nice to chat with you. Sometimes the best conversations happen when we just let them flow naturally. How are things going?",
    },
  ],
};

// Evaluation Criteria
export const EVALUATION_CRITERIA = {
  humor: {
    weight: 0.4,
    factors: {
      jokes: 0.3,
      wittyResponses: 0.25,
      playfulLanguage: 0.2,
      situationalHumor: 0.15,
      wordplay: 0.1,
    },
  },
  engagement: {
    weight: 0.35,
    factors: {
      topicVariety: 0.3,
      responseQuality: 0.3,
      conversationFlow: 0.25,
      interestLevel: 0.15,
    },
  },
  creativity: {
    weight: 0.25,
    factors: {
      uniqueResponses: 0.4,
      unexpectedTwists: 0.35,
      originalThoughts: 0.25,
    },
  },
};

// Humor Detection Patterns
export const HUMOR_PATTERNS = {
  words: [
    'hilarious', 'funny', 'lol', 'haha', 'joke', 'pun', 'wit', 'humor', 'comedy',
    'amusing', 'entertaining', 'clever', 'smart', 'brilliant', 'genius'
  ],
  emojis: ['😂', '🤣', '😄', '😆', '😅', '😊', '😋', '😎', '🤪', '😜'],
  phrases: [
    'that\'s funny', 'good one', 'nice joke', 'well played', 'touché',
    'you got me', 'that\'s clever', 'smart thinking'
  ],
}; 