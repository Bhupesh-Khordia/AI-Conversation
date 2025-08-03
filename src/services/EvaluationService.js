import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_API_KEY_CONFIG, GEMINI_MODEL_CONFIG, EVALUATION_CRITERIA, HUMOR_PATTERNS } from '../config/api.js';

class EvaluationService {
  constructor() {
    this.genAI = new GoogleGenerativeAI(GEMINI_API_KEY_CONFIG);
    this.model = this.genAI.getGenerativeModel({ model: GEMINI_MODEL_CONFIG });
  }

  async evaluateConversation(conversationHistory, role) {
    try {
      // Calculate individual scores
      const humorScore = this.calculateHumorScore(conversationHistory);
      const engagementScore = this.calculateEngagementScore(conversationHistory);
      const creativityScore = this.calculateCreativityScore(conversationHistory);

      // Calculate weighted overall score
      const overallScore = (
        humorScore * EVALUATION_CRITERIA.humor.weight +
        engagementScore * EVALUATION_CRITERIA.engagement.weight +
        creativityScore * EVALUATION_CRITERIA.creativity.weight
      );

      // Generate detailed feedback
      const detailedFeedback = await this.generateDetailedFeedback(
        conversationHistory,
        role,
        { humorScore, engagementScore, creativityScore, overallScore }
      );

      // Generate improvement suggestions
      const suggestions = this.generateImprovementSuggestions(
        { humorScore, engagementScore, creativityScore },
        conversationHistory
      );

      return {
        scores: {
          humor: Math.round(humorScore * 100),
          engagement: Math.round(engagementScore * 100),
          creativity: Math.round(creativityScore * 100),
          overall: Math.round(overallScore * 100),
        },
        feedback: detailedFeedback,
        suggestions,
        conversationLength: conversationHistory.length,
      };
    } catch (error) {
      console.error('Error evaluating conversation:', error);
      throw new Error('Failed to evaluate conversation');
    }
  }

  calculateHumorScore(conversationHistory) {
    let totalHumorScore = 0;
    let messageCount = 0;

    conversationHistory.forEach(message => {
      if (message.role === 'user') {
        const humorScore = this.analyzeMessageHumor(message.content);
        totalHumorScore += humorScore;
        messageCount++;
      }
    });

    return messageCount > 0 ? totalHumorScore / messageCount : 0;
  }

  analyzeMessageHumor(message) {
    const lowerMessage = message.toLowerCase();
    let humorScore = 0;

    // Check for humor words
    const humorWords = HUMOR_PATTERNS.words.filter(word => 
      lowerMessage.includes(word)
    );
    humorScore += humorWords.length * 0.2;

    // Check for humor emojis
    const humorEmojis = HUMOR_PATTERNS.emojis.filter(emoji => 
      message.includes(emoji)
    );
    humorScore += humorEmojis.length * 0.3;

    // Check for humor phrases
    const humorPhrases = HUMOR_PATTERNS.phrases.filter(phrase => 
      lowerMessage.includes(phrase)
    );
    humorScore += humorPhrases.length * 0.4;

    // Check for wordplay and puns
    if (this.detectWordplay(message)) {
      humorScore += 0.5;
    }

    // Check for situational humor
    if (this.detectSituationalHumor(message)) {
      humorScore += 0.3;
    }

    return Math.min(humorScore, 1.0);
  }

  detectWordplay(message) {
    const wordplayPatterns = [
      /\b(\w+)\s+\1\b/i, // Repeated words
      /\b(\w+)\s+(\w+)\s+\1\b/i, // Palindrome-like patterns
      /\b(\w+)\s+(\w+)\s+\2\b/i, // Rhyming patterns
    ];

    return wordplayPatterns.some(pattern => pattern.test(message));
  }

  detectSituationalHumor(message) {
    const situationalPatterns = [
      /ironic/i,
      /coincidence/i,
      /timing/i,
      /perfect timing/i,
      /of all places/i,
      /of all times/i,
    ];

    return situationalPatterns.some(pattern => pattern.test(message));
  }

  calculateEngagementScore(conversationHistory) {
    const topicVariety = this.calculateTopicVariety(conversationHistory);
    const responseQuality = this.calculateResponseQuality(conversationHistory);
    const conversationFlow = this.calculateConversationFlow(conversationHistory);
    const interestLevel = this.calculateInterestLevel(conversationHistory);

    const factors = EVALUATION_CRITERIA.engagement.factors;
    return (
      topicVariety * factors.topicVariety +
      responseQuality * factors.responseQuality +
      conversationFlow * factors.conversationFlow +
      interestLevel * factors.interestLevel
    );
  }

  calculateTopicVariety(conversationHistory) {
    const topics = new Set();
    const topicKeywords = [
      'technology', 'science', 'movies', 'music', 'food', 'travel', 'sports',
      'politics', 'weather', 'work', 'family', 'friends', 'hobbies', 'books',
      'art', 'fashion', 'health', 'fitness', 'education', 'business'
    ];

    conversationHistory.forEach(message => {
      const lowerMessage = message.content.toLowerCase();
      topicKeywords.forEach(topic => {
        if (lowerMessage.includes(topic)) {
          topics.add(topic);
        }
      });
    });

    return Math.min(topics.size / 10, 1.0); // Normalize to 0-1
  }

  calculateResponseQuality(conversationHistory) {
    let totalLength = 0;
    let messageCount = 0;

    conversationHistory.forEach(message => {
      if (message.role === 'user') {
        totalLength += message.content.length;
        messageCount++;
      }
    });

    const avgLength = messageCount > 0 ? totalLength / messageCount : 0;
    return Math.min(avgLength / 100, 1.0); // Normalize to 0-1
  }

  calculateConversationFlow(conversationHistory) {
    let questions = 0;
    let exclamations = 0;
    let messageCount = 0;

    conversationHistory.forEach(message => {
      if (message.role === 'user') {
        questions += (message.content.match(/\?/g) || []).length;
        exclamations += (message.content.match(/!/g) || []).length;
        messageCount++;
      }
    });

    const engagementIndicators = questions + exclamations;
    return Math.min(engagementIndicators / (messageCount * 2), 1.0);
  }

  calculateInterestLevel(conversationHistory) {
    const interestWords = [
      'interesting', 'fascinating', 'amazing', 'wow', 'cool', 'awesome',
      'love', 'like', 'enjoy', 'excited', 'curious', 'wonder'
    ];

    let interestCount = 0;
    let messageCount = 0;

    conversationHistory.forEach(message => {
      if (message.role === 'user') {
        const lowerMessage = message.content.toLowerCase();
        interestWords.forEach(word => {
          if (lowerMessage.includes(word)) {
            interestCount++;
          }
        });
        messageCount++;
      }
    });

    return Math.min(interestCount / (messageCount * 3), 1.0);
  }

  calculateCreativityScore(conversationHistory) {
    const uniqueResponses = this.calculateUniqueResponses(conversationHistory);
    const unexpectedTwists = this.calculateUnexpectedTwists(conversationHistory);
    const originalThoughts = this.calculateOriginalThoughts(conversationHistory);

    const factors = EVALUATION_CRITERIA.creativity.factors;
    return (
      uniqueResponses * factors.uniqueResponses +
      unexpectedTwists * factors.unexpectedTwists +
      originalThoughts * factors.originalThoughts
    );
  }

  calculateUniqueResponses(conversationHistory) {
    const responses = conversationHistory
      .filter(message => message.role === 'user')
      .map(message => message.content.toLowerCase());

    const uniqueResponses = new Set(responses);
    return Math.min(uniqueResponses.size / responses.length, 1.0);
  }

  calculateUnexpectedTwists(conversationHistory) {
    const twistIndicators = [
      'actually', 'but', 'however', 'surprisingly', 'unexpectedly',
      'on the other hand', 'come to think of it', 'you know what'
    ];

    let twistCount = 0;
    let messageCount = 0;

    conversationHistory.forEach(message => {
      if (message.role === 'user') {
        const lowerMessage = message.content.toLowerCase();
        twistIndicators.forEach(indicator => {
          if (lowerMessage.includes(indicator)) {
            twistCount++;
          }
        });
        messageCount++;
      }
    });

    return Math.min(twistCount / (messageCount * 2), 1.0);
  }

  calculateOriginalThoughts(conversationHistory) {
    const originalIndicators = [
      'i think', 'in my opinion', 'personally', 'i believe',
      'from my experience', 'i feel like', 'my take on this'
    ];

    let originalCount = 0;
    let messageCount = 0;

    conversationHistory.forEach(message => {
      if (message.role === 'user') {
        const lowerMessage = message.content.toLowerCase();
        originalIndicators.forEach(indicator => {
          if (lowerMessage.includes(indicator)) {
            originalCount++;
          }
        });
        messageCount++;
      }
    });

    return Math.min(originalCount / (messageCount * 2), 1.0);
  }

  async generateDetailedFeedback(conversationHistory, role, scores) {
    try {
      const conversationText = conversationHistory
        .map(msg => `${msg.role === 'user' ? 'User' : role.name}: ${msg.content}`)
        .join('\n');

      const prompt = `Analyze this conversation and provide detailed feedback in JSON format.

Conversation:
${conversationText}

Role: ${role.name}
Scores: ${JSON.stringify(scores)}

Provide feedback in this exact JSON format:
{
  "overallAssessment": "Brief overall assessment",
  "strengths": ["strength1", "strength2", "strength3"],
  "weaknesses": ["weakness1", "weakness2"],
  "humorAnalysis": "Detailed analysis of humor in the conversation",
  "engagementAnalysis": "Analysis of how engaging the conversation was",
  "creativityAnalysis": "Analysis of creative elements in the conversation",
  "improvementAreas": ["area1", "area2", "area3"]
}

Focus on natural conversation flow, humor quality, engagement level, and creativity. Be specific and constructive.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const feedbackText = response.text();
      
      // Try to parse JSON from the response
      try {
        const jsonMatch = feedbackText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      } catch (parseError) {
        console.warn('Failed to parse JSON feedback, using fallback');
      }

      // Fallback feedback if JSON parsing fails
      return {
        overallAssessment: "The conversation showed good engagement with room for improvement in humor and creativity.",
        strengths: ["Good conversation flow", "Natural responses", "Appropriate topic variety"],
        weaknesses: ["Could use more humor", "Limited creative elements"],
        humorAnalysis: "The conversation had some humorous moments but could benefit from more wit and playful language.",
        engagementAnalysis: "Good engagement with questions and responses, though could be more dynamic.",
        creativityAnalysis: "Some creative elements present, but could explore more unique perspectives and unexpected twists.",
        improvementAreas: ["Add more humor and wit", "Include more creative responses", "Vary conversation style"]
      };
    } catch (error) {
      console.error('Error generating detailed feedback:', error);
      throw new Error('Failed to generate detailed feedback');
    }
  }

  generateImprovementSuggestions(scores, conversationHistory) {
    const suggestions = [];

    if (scores.humorScore < 0.6) {
      suggestions.push("Try adding more humor with jokes, puns, or witty observations");
      suggestions.push("Use playful language and emojis to make conversations more fun");
    }

    if (scores.engagementScore < 0.6) {
      suggestions.push("Ask more follow-up questions to keep the conversation flowing");
      suggestions.push("Share personal experiences or opinions to make responses more engaging");
    }

    if (scores.creativityScore < 0.6) {
      suggestions.push("Try unexpected responses or unique perspectives on topics");
      suggestions.push("Use creative language and metaphors to express ideas");
    }

    if (conversationHistory.length < 10) {
      suggestions.push("Have longer conversations to explore topics more deeply");
    }

    if (suggestions.length === 0) {
      suggestions.push("Great conversation! Keep up the engaging and creative dialogue");
    }

    return suggestions.slice(0, 3); // Return top 3 suggestions
  }
}

export default EvaluationService; 