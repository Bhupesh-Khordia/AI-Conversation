# AI Conversation App

A voice-based conversation mobile application where AI assumes human roles and provides personalized feedback on conversation quality, humor, and engagement.

## 🚀 Tech Stack

- **Framework**: Expo (React Native)
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **AI Integration**: Google Gemini 2.5 Pro
- **Voice**: Expo Speech & Audio APIs
- **Navigation**: React Navigation
- **UI Components**: React Native Animatable, Linear Gradient
- **Security**: Environment Variables for API keys

## ✨ Features

### 🎭 AI Persona System
- **Dynamic Role Assignment**: AI randomly assumes different human personas
- **Personality Types**:
  - **Friendly Stranger**: Warm, approachable, curious about others
  - **Witty Friend**: Quick-witted, playful, loves jokes and puns
  - **Intellectual Colleague**: Thoughtful, analytical, enjoys deep discussions
  - **Casual Acquaintance**: Relaxed, easy-going, comfortable with silence

### 🗣️ Voice-Based Interaction
- **Speech-to-Text**: Convert voice to text for AI processing
- **Text-to-Speech**: AI responses spoken naturally
- **Natural Pauses**: Human-like speech patterns
- **Real-time Processing**: Instant voice recognition and response

### 📊 Conversation Evaluation
- **Multi-dimensional Scoring**:
  - **Humor Score**: Jokes, witty responses, playful language, wordplay
  - **Engagement Score**: Topic variety, response quality, conversation flow
  - **Creativity Score**: Unique responses, unexpected twists, original thoughts
- **Real-time Analysis**: Continuous conversation quality assessment
- **Personalized Feedback**: Detailed improvement suggestions

### 🔒 Security Features
- **Environment Variables**: Secure API key management
- **Git Ignore**: Automatic protection of sensitive files
- **No Hardcoded Secrets**: API keys never stored in source code

### 🎯 Business Logic Highlights

#### AI Role Management
- **Contextual Prompts**: AI maintains consistent persona throughout conversation
- **Dynamic Adaptation**: AI adjusts responses based on user communication style
- **Topic Awareness**: AI understands and builds on conversation context

#### Evaluation Algorithm
- **Pattern Recognition**: Detects humor indicators, engagement markers, creative elements
- **Weighted Scoring**: Sophisticated algorithm combining multiple factors
- **Context Analysis**: Considers conversation flow and user interaction patterns

#### Feedback Generation
- **AI-Powered Analysis**: Gemini 2.5 Pro generates detailed, contextual feedback
- **Actionable Suggestions**: Specific, personalized improvement recommendations
- **Strengths Recognition**: Highlights what users do well

## 🏗️ Architecture

```
src/
├── config/
│   └── api.js              # Gemini API & app configuration
├── services/
│   ├── AIConversationService.js    # AI conversation management
│   ├── EvaluationService.js        # Conversation evaluation logic
│   └── VoiceService.js             # Voice recognition & TTS
├── screens/
│   ├── HomeScreen.js               # Welcome & app introduction
│   └── ConversationScreen.js       # Main conversation interface
└── App.js                          # Navigation setup
```

## 🎨 UI/UX Features

- **Modern Design**: Clean, intuitive interface with gradient backgrounds
- **Responsive Layout**: Adapts to different screen sizes
- **Smooth Animations**: Engaging transitions and micro-interactions
- **Accessibility**: Voice-first design with clear visual feedback
- **NativeWind Styling**: Consistent, maintainable CSS-in-JS approach

## 📱 Installation & Setup

### Quick Start
1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Environment Variables**
   - Copy `env.example` to `.env`
   - Get API key from [Google AI Studio](https://aistudio.google.com/)
   - Add your API key to `.env` file:
     ```
     GEMINI_API_KEY=your_actual_api_key_here
     ```

3. **Run the App**
   ```bash
   expo start
   ```

4. **Test on Device**
   - Install Expo Go app on your phone
   - Scan QR code to run the app

### Detailed Setup Guide
See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for comprehensive installation instructions.

## 🔧 Configuration

### Environment Variables (`.env` file)
```bash
# Required
GEMINI_API_KEY=your_gemini_api_key_here

# Optional
GEMINI_MODEL=gemini-2.0-flash-exp
MAX_TOKENS=1000
TEMPERATURE=0.8
```

### Voice Configuration
```javascript
export const VOICE_CONFIG = {
  speechRate: 0.8,
  pitch: 1.0,
  language: 'en-US',
};
```

### Persona Configuration
Each AI persona includes:
- Personality traits
- Conversation style
- Humor level
- Preferred topics
- Custom greeting

## 🔒 Security Best Practices

### API Key Management:
- ✅ **Environment Variables**: API keys stored in `.env` file
- ✅ **Git Protection**: `.env` file automatically ignored by version control
- ✅ **Example File**: `env.example` shows format without real keys
- ✅ **No Hardcoding**: API keys never committed to source code

### What's Protected:
- Your Gemini API key is stored securely in the `.env` file
- The `.env` file is automatically ignored by Git
- Only the example file (`env.example`) is shared publicly

## 🎯 Demo Flow

### For Interviewers
1. **Setup Showcase**: Demonstrate modern tech stack and secure configuration
2. **Conversation Demo**: Show natural AI interaction with voice
3. **Evaluation Display**: Present sophisticated scoring and feedback system
4. **Security Highlight**: Explain environment variable approach for API keys
5. **Technical Deep-dive**: Explain business logic and AI integration

### Key Talking Points
- **Expo Development**: Simplified React Native development
- **NativeWind**: Modern styling approach
- **Gemini Integration**: Latest AI model for natural conversations
- **Voice Technology**: Speech-to-text and text-to-speech
- **Evaluation Algorithm**: Multi-dimensional conversation analysis
- **Security**: Environment variables for API key protection

## 🚀 Performance Features

- **Optimized Rendering**: Efficient React Native components
- **Memory Management**: Proper cleanup of voice and audio resources
- **Error Handling**: Graceful fallbacks for API failures
- **Offline Support**: Basic functionality without internet

## 🔒 Security & Privacy

- **API Key Security**: Secure storage using environment variables
- **Voice Privacy**: Local voice processing where possible
- **Data Handling**: Minimal data collection and storage
- **Permission Management**: Clear microphone usage explanations

## 📈 Future Enhancements

- **Multi-language Support**: International conversation capabilities
- **Advanced Analytics**: Detailed conversation insights
- **Custom Personas**: User-defined AI personalities
- **Voice Customization**: Adjustable speech patterns and voices
- **Social Features**: Share conversation highlights

## 🤝 Contributing

This project demonstrates:
- Modern mobile development practices
- AI integration and prompt engineering
- Voice technology implementation
- User experience design
- Performance optimization
- **Security best practices** for API key management

## 📄 License

This project is created for interview demonstration purposes.

---

**Built with ❤️ using Expo, NativeWind, and Gemini 2.5 Pro** 