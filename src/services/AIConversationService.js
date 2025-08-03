import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_API_KEY_CONFIG, GEMINI_MODEL_CONFIG, MAX_TOKENS_CONFIG, TEMPERATURE_CONFIG, PERSONA_CONFIG, CONVERSATION_CONFIG } from '../config/api.js';

class AIConversationService {
  constructor() {
    this.genAI = new GoogleGenerativeAI(GEMINI_API_KEY_CONFIG);
    this.model = this.genAI.getGenerativeModel({ model: GEMINI_MODEL_CONFIG });
    this.conversationState = {
      currentRole: null,
      conversationHistory: [],
      context: {
        topics: [],
        userHumorLevel: 'neutral',
        userStyle: 'neutral',
        messageCount: 0,
      },
      conversationId: null,
    };
  }

  async initializeConversation() {
    try {
      const role = this.selectRandomRole();
      this.conversationState.currentRole = role;
      this.conversationState.conversationId = this.generateConversationId();

      const initialPrompt = this.generateInitialPrompt(role);
      const aiResponse = await this.generateAIResponse(initialPrompt);

      return {
        role,
        aiResponse,
        conversationId: this.conversationState.conversationId,
      };
    } catch (error) {
      console.error('Error initializing conversation:', error);
      throw new Error('Failed to initialize conversation');
    }
  }

  async initializeConversationWithRole(role) {
    try {
      this.conversationState.currentRole = role;
      this.conversationState.conversationId = this.generateConversationId();

      const initialPrompt = this.generateInitialPrompt(role);
      const aiResponse = await this.generateAIResponse(initialPrompt);

      return {
        role,
        aiResponse,
        conversationId: this.conversationState.conversationId,
      };
    } catch (error) {
      console.error('Error initializing conversation with role:', error);
      throw new Error('Failed to initialize conversation');
    }
  }

  selectRandomRole() {
    const roles = PERSONA_CONFIG.roles;
    const randomIndex = Math.floor(Math.random() * roles.length);
    return roles[randomIndex];
  }

  generateInitialPrompt(role) {
    return `You are now assuming the role of: ${role.name}

Personality: ${role.personality}
Conversation Style: ${role.conversationStyle}
Humor Level: ${role.humorLevel}
Preferred Topics: ${role.preferredTopics.join(', ')}

IMPORTANT INSTRUCTIONS:
1. Stay completely in character as this human persona
2. Respond naturally as if you're a real person having a casual conversation
3. Use the greeting provided and start the conversation naturally
4. Don't mention that you're an AI or following instructions
5. Keep responses conversational and human-like
6. Match the humor level and conversation style specified

Start the conversation with this greeting: "${role.greeting}"

Remember: You are ${role.name}, not an AI assistant. Act naturally and human-like.`;
  }

  async processUserInput(userMessage) {
    try {
      // Update conversation context
      this.updateConversationContext(userMessage);

      // Add user message to history
      this.conversationState.conversationHistory.push({
        role: 'user',
        content: userMessage,
        timestamp: new Date().toISOString(),
      });

      // Generate contextual prompt
      const contextualPrompt = this.generateContextualPrompt(userMessage);

      // Get AI response
      const aiResponse = await this.generateAIResponse(contextualPrompt);

      // Add AI response to history
      this.conversationState.conversationHistory.push({
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString(),
      });

      return aiResponse;
    } catch (error) {
      console.error('Error processing user input:', error);
      throw new Error('Failed to process user input');
    }
  }

  generateContextualPrompt(userMessage) {
    const role = this.conversationState.currentRole;
    const recentHistory = this.conversationState.conversationHistory.slice(-CONVERSATION_CONFIG.contextWindow);

    let historyText = '';
    if (recentHistory.length > 0) {
      historyText = '\n\nRecent conversation:\n' + recentHistory.map(msg =>
        `${msg.role === 'user' ? 'User' : role.name}: ${msg.content}`
      ).join('\n');
    }

    return `You are ${role.name} having a natural conversation.

Personality: ${role.personality}
Conversation Style: ${role.conversationStyle}
Humor Level: ${role.humorLevel}
Preferred Topics: ${role.preferredTopics.join(', ')}

Current Context:
- Topics discussed: ${this.conversationState.context.topics.join(', ') || 'None yet'}
- User's communication style: ${this.conversationState.context.userStyle}
- User's humor level: ${this.conversationState.context.userHumorLevel}

${historyText}

User just said: "${userMessage}"

Respond as ${role.name} would naturally respond. Keep it conversational, human-like, and in character. Don't mention being an AI or following instructions.`;
  }

  async generateAIResponse(prompt) {
    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating AI response:', error);
      throw new Error('Failed to generate AI response');
    }
  }

  updateConversationContext(userMessage) {
    this.conversationState.context.messageCount++;

    // Extract topics
    this.extractTopics(userMessage);

    // Analyze user humor level
    this.analyzeHumorLevel(userMessage);

    // Analyze user communication style
    this.analyzeUserStyle(userMessage);
  }

  extractTopics(message) {
    const topics = [
      'technology', 'science', 'movies', 'music', 'food', 'travel', 'sports',
      'politics', 'weather', 'work', 'family', 'friends', 'hobbies', 'books',
      'art', 'fashion', 'health', 'fitness', 'education', 'business'
    ];

    const lowerMessage = message.toLowerCase();
    const foundTopics = topics.filter(topic => lowerMessage.includes(topic));

    if (foundTopics.length > 0) {
      this.conversationState.context.topics = [
        ...new Set([...this.conversationState.context.topics, ...foundTopics])
      ];
    }
  }

  analyzeHumorLevel(message) {
    const humorWords = ['lol', 'haha', 'funny', 'hilarious', 'joke', '😂', '🤣', '😄'];
    const lowerMessage = message.toLowerCase();
    const humorCount = humorWords.filter(word => lowerMessage.includes(word)).length;

    if (humorCount >= 3) {
      this.conversationState.context.userHumorLevel = 'high';
    } else if (humorCount >= 1) {
      this.conversationState.context.userHumorLevel = 'moderate';
    } else {
      this.conversationState.context.userHumorLevel = 'low';
    }
  }

  analyzeUserStyle(message) {
    const length = message.length;
    const questionCount = (message.match(/\?/g) || []).length;
    const exclamationCount = (message.match(/!/g) || []).length;

    if (length > 100) {
      this.conversationState.context.userStyle = 'detailed';
    } else if (questionCount > 2) {
      this.conversationState.context.userStyle = 'inquisitive';
    } else if (exclamationCount > 1) {
      this.conversationState.context.userStyle = 'enthusiastic';
    } else if (length < 20) {
      this.conversationState.context.userStyle = 'brief';
    } else {
      this.conversationState.context.userStyle = 'neutral';
    }
  }

  generateConversationId() {
    return `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  getConversationState() {
    return { ...this.conversationState };
  }

  shouldEvaluateConversation() {
    return this.conversationState.context.messageCount >= CONVERSATION_CONFIG.evaluationThreshold;
  }

  resetConversation() {
    this.conversationState = {
      currentRole: null,
      conversationHistory: [],
      context: {
        topics: [],
        userHumorLevel: 'neutral',
        userStyle: 'neutral',
        messageCount: 0,
      },
      conversationId: null,
    };
  }
}

export default AIConversationService; 