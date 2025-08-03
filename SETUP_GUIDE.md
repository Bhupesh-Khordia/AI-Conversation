# AI Conversation App - Setup Guide

This guide will help you set up and run the AI Conversation app using Expo, NativeWind, and Gemini 2.5 Pro. Follow these steps carefully, even if you have limited technical knowledge.

## 📋 Prerequisites

Before you start, make sure you have the following installed on your computer:

### 1. Node.js (Required)
- Go to [https://nodejs.org/](https://nodejs.org/)
- Download the "LTS" version (Long Term Support)
- Install it by running the downloaded file
- To verify installation, open Command Prompt (Windows) or Terminal (Mac) and type:
  ```
  node --version
  npm --version
  ```
  Both commands should show version numbers.

### 2. Git (Required)
- Go to [https://git-scm.com/](https://git-scm.com/)
- Download and install Git
- To verify installation, type:
  ```
  git --version
  ```

### 3. Expo CLI (Required)
- After installing Node.js, open Command Prompt/Terminal and run:
  ```
  npm install -g @expo/cli
  ```
- To verify installation, type:
  ```
  expo --version
  ```

### 4. Mobile Device or Emulator
- **Option A: Physical Device (Recommended)**
  - Install "Expo Go" app from App Store (iOS) or Google Play Store (Android)
  
- **Option B: Android Emulator**
  - Install Android Studio from [https://developer.android.com/studio](https://developer.android.com/studio)
  - Set up an Android Virtual Device (AVD)

## 🚀 Installation Steps

### Step 1: Download the Project
1. Open Command Prompt (Windows) or Terminal (Mac)
2. Navigate to where you want to store the project:
   ```
   cd Desktop
   ```
3. Clone the project:
   ```
   git clone [YOUR_REPOSITORY_URL]
   cd AI-Conversation
   ```

### Step 2: Install Dependencies
1. In the project folder, run:
   ```
   npm install
   ```
2. Wait for the installation to complete (this may take a few minutes)

### Step 3: Get Your Gemini API Key

#### What is Gemini?
Gemini is Google's AI model (similar to ChatGPT) that we'll use for generating conversations and evaluations.

#### How to Get Your API Key:
1. **Go to Google AI Studio**
   - Visit [https://aistudio.google.com/](https://aistudio.google.com/)
   - Sign in with your Google account

2. **Create a New API Key**
   - Click on "Get API key" or "Create API key"
   - If you don't see this option, look for "API keys" in the menu
   - Click "Create API key in new project" or similar

3. **Copy Your API Key**
   - Your API key will look something like: `AIzaSyB...` (a long string of letters and numbers)
   - **IMPORTANT**: Keep this key secret and don't share it with anyone

### Step 4: Set Up Environment Variables (SECURE WAY)

#### Why Environment Variables?
Instead of putting your API key directly in the code (which could be exposed if you share the code), we use environment variables to keep it secure.

1. **Create Environment File**
   - In the project folder, create a new file called `.env` (exactly this name, with the dot)
   - You can do this by:
     - **Windows**: Right-click → New → Text Document → Name it `.env` (make sure to include the dot)
     - **Mac**: In Terminal, run: `touch .env`
     - **VS Code**: File → New File → Save as `.env`

2. **Add Your API Key to .env File**
   - Open the `.env` file in any text editor
   - Add this line (replace with your actual API key):
     ```
     GEMINI_API_KEY=AIzaSyB...your_actual_key_here
     ```
   - Save the file

3. **Verify the Setup**
   - The `.env` file should be in the same folder as `package.json`
   - The file should contain only your API key (no extra spaces or characters)
   - **IMPORTANT**: The `.env` file is automatically ignored by Git, so your API key won't be shared

#### Example .env File:
```
GEMINI_API_KEY=AIzaSyB1234567890abcdefghijklmnopqrstuvwxyz
```

### Step 5: Run the App

#### Option A: Using Physical Device (Recommended)
1. **Start the Development Server**
   - In the project folder, run:
     ```
     expo start
     ```
   - This will open a web page with a QR code

2. **Connect Your Device**
   - Open the "Expo Go" app on your phone
   - Scan the QR code:
     - **iOS**: Use your phone's camera
     - **Android**: Use the Expo Go app's QR scanner
   - The app will load on your device

#### Option B: Using Android Emulator
1. **Start Android Emulator**
   - Open Android Studio
   - Go to "AVD Manager" and start your virtual device

2. **Start the Development Server**
   - In the project folder, run:
     ```
     expo start
     ```
   - Press `a` in the terminal to open on Android emulator

## 🎯 How to Use the App

### 1. **Home Screen**
- You'll see a welcome screen with app information
- Tap "Start Conversation" to begin

### 2. **Starting a Conversation**
- The app will randomly assign an AI persona (Friendly Stranger, Witty Friend, etc.)
- The AI will greet you with its assigned personality
- You'll hear the AI speak the greeting

### 3. **Voice Interaction**
- **To Speak**: Tap the microphone button (it will turn red when listening)
- **To Stop**: Tap the button again
- **To Listen**: The AI will automatically speak its responses

### 4. **Conversation Flow**
- Have a natural conversation with the AI
- Talk about any topic you want
- The AI will respond based on its assigned persona
- After 10+ exchanges, you'll get an evaluation

### 5. **Evaluation**
- The app analyzes your conversation for:
  - **Humor**: How funny and witty you were
  - **Engagement**: How well you kept the conversation flowing
  - **Creativity**: How unique and creative your responses were
- You'll get scores and improvement suggestions

## 🔧 Troubleshooting

### Common Issues and Solutions:

#### 1. **"npm install" fails**
- **Solution**: Make sure you have Node.js installed correctly
- Try running: `npm cache clean --force` then `npm install`

#### 2. **"expo start" fails**
- **Solution**: Make sure Expo CLI is installed: `npm install -g @expo/cli`
- Try: `npx expo start` instead

#### 3. **App won't load on phone**
- **Solution**: Make sure your phone and computer are on the same WiFi network
- Try closing and reopening the Expo Go app

#### 4. **API Key not working**
- **Solution**: 
  - Check that you created the `.env` file (not `.env.txt` or similar)
  - Make sure the API key in `.env` is correct (no extra spaces)
  - Verify your API key is active in Google AI Studio
  - Try restarting the development server: `expo start`

#### 5. **Voice not working**
- **Solution**: 
  - Grant microphone permissions when prompted
  - Make sure your device's microphone is working
  - Try restarting the app

#### 6. **App crashes or freezes**
- **Solution**: 
  - Close the Expo Go app completely
  - Restart the development server: `expo start`
  - Try clearing the Expo Go app cache

#### 7. **Environment variable not found**
- **Solution**:
  - Make sure the `.env` file is in the root project folder (same level as `package.json`)
  - Check that the variable name is exactly `GEMINI_API_KEY` (no spaces)
  - Restart the development server after creating the `.env` file

### Getting Help:
- Check the console output in your terminal for error messages
- Make sure all dependencies are installed correctly
- Verify your API key is valid and has sufficient quota
- Ensure the `.env` file is properly formatted

## 🔒 Security Best Practices

### API Key Security:
- ✅ **Use `.env` file**: Never put API keys directly in code
- ✅ **Keep `.env` private**: The file is automatically ignored by Git
- ✅ **Don't share keys**: Never commit or share your actual API key
- ✅ **Use example file**: The `env.example` file shows the format without real keys

### What's Protected:
- Your Gemini API key is stored securely in the `.env` file
- The `.env` file is automatically ignored by version control
- Only the example file (`env.example`) is shared, which contains no real keys

## 📱 Demo Flow for Interview

When demonstrating the app to your interviewer:

### 1. **Setup Demonstration**
- Show the clean, modern UI
- Explain the tech stack: Expo, NativeWind, Gemini 2.5 Pro
- Mention the secure environment variable setup
- Highlight the voice-based interaction

### 2. **Conversation Demo**
- Start a conversation and let the AI greet you
- Have a natural conversation about any topic
- Show how the AI maintains its persona throughout
- Demonstrate voice input and output

### 3. **Evaluation Showcase**
- After several exchanges, show the evaluation screen
- Explain the scoring system (Humor, Engagement, Creativity)
- Show the detailed feedback and suggestions
- Highlight the personalized improvement tips

### 4. **Technical Highlights**
- **AI Persona System**: Explain how the AI assumes different human roles
- **Voice Integration**: Show speech-to-text and text-to-speech
- **Real-time Analysis**: Explain how the app analyzes conversation quality
- **Gemini Integration**: Mention using the latest Gemini 2.5 Pro model
- **Security**: Explain the environment variable approach for API keys

### 5. **Business Logic Focus**
- **Prompt Engineering**: How the AI maintains consistent personas
- **Context Analysis**: How the app understands conversation flow
- **Evaluation Algorithm**: How it calculates humor, engagement, and creativity scores
- **Feedback Generation**: How it provides actionable improvement suggestions

## 🎉 Success!

Once everything is working, you'll have a fully functional AI conversation app that:
- Uses modern React Native with Expo
- Has beautiful styling with NativeWind
- Integrates with Gemini 2.5 Pro for AI responses
- Provides voice-based interaction
- Evaluates conversation quality
- Gives personalized feedback
- **Securely handles API keys** using environment variables

This demonstrates your ability to work with modern mobile development tools, AI integration, security best practices, and create user-friendly applications with sophisticated business logic.

Good luck with your interview! 🚀 