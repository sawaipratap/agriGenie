# 🌱 AgriGenie - Agricultural AI Assistant

A modern React Native application that provides an intuitive interface for agricultural AI assistance through multiple specialized modules.

## 📱 App Overview

AgriGenie is a two-page mobile application designed to provide agricultural assistance through AI-powered chatbots. The app features a clean, green-themed interface that reflects its agricultural focus.

### 🎯 Key Features

- **6 Specialized Modules**: Each represented by an interactive card
- **AI Chatbot Interface**: Full-page conversational interface
- **Modern UI/UX**: Clean, intuitive design with green agricultural theme
- **Multi-Input Support**: Text, voice, and image input capabilities
- **Responsive Design**: Optimized for mobile devices

## 🏗️ App Architecture

### Page Structure

#### **Page 1: Home Screen**
- **6 Interactive Cards** arranged in a 2-column grid
- **Card Names**: "Temporary 1" through "Temporary 6"
- **Placeholder Images**: Color-coded placeholder images for each card
- **Navigation**: Tapping any card navigates to the chatbot interface

#### **Page 2: Chatbot Interface**
- **Full-Screen Chat Interface**: Covers the complete screen
- **Dynamic Header**: Shows selected module name (e.g., "Temporary 1 Assistant")
- **Input Controls**:
  - Text input field for typing messages
  - Voice input button (🎤)
  - Image input button (📷)
  - Send button for message submission
- **Welcome Message**: Contextual greeting based on selected module

## 🎨 Design System

### Color Palette
- **Primary Green**: `#4caf50` (Material Design Green 500)
- **Dark Green**: `#1b5e20` (for text elements)
- **Light Green**: `#f0f8f0` (for backgrounds)
- **Medium Green**: `#2e7d32` (for accents)
- **Light Accent**: `#66bb6a` (for secondary buttons)

### Typography
- **Title**: 28px, bold, dark green
- **Card Text**: 16px, semi-bold, dark green
- **Chatbot Title**: 20px, bold, white
- **Welcome Text**: 18px, medium green
- **Input Text**: 16px, standard

### Components

#### Cards
- **Size**: 48% width (2-column layout)
- **Styling**: White background, rounded corners (12px)
- **Shadow**: Green-tinted shadow with 5px elevation
- **Border**: Subtle green border (`#e8f5e8`)
- **Image**: 120x80px with 8px border radius

#### Chatbot Interface
- **Header**: Green background with white text
- **Input Area**: White background with green borders
- **Buttons**: Circular design with green color scheme
- **Layout**: Full-screen with proper spacing

## 🛠️ Technical Implementation

### Dependencies
```json
{
  "@react-navigation/native": "^6.x",
  "@react-navigation/native-stack": "^6.x",
  "react-native": "^0.72.x"
}
```

### File Structure
```
AgriGenie/
├── App.tsx                 # Main application file
├── README.md              # This documentation
└── package.json           # Dependencies and scripts
```

### Core Components

#### HomeScreen Component
```typescript
function HomeScreen({ navigation }: any) {
  const cards = [
    { id: 1, name: 'Temporary 1', image: 'placeholder_url' },
    // ... 5 more cards
  ];
  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🌱 AgriGenie</Text>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.cardsContainer}>
          {cards.map((card) => (
            <TouchableOpacity
              key={card.id}
              style={styles.card}
              onPress={() => navigation.navigate('Chatbot', { cardName: card.name })}
            >
              <Image source={{ uri: card.image }} style={styles.cardImage} />
              <Text style={styles.cardText}>{card.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
```

#### ChatbotScreen Component
```typescript
function ChatbotScreen({ navigation, route }: any) {
  const { cardName } = route.params;
  const [inputText, setInputText] = React.useState('');

  const handleVoiceInput = () => {
    // Voice input functionality
  };

  const handleImageInput = () => {
    // Image input functionality
  };

  const handleSendMessage = () => {
    // Message sending logic
  };

  return (
    <SafeAreaView style={styles.chatbotContainer}>
      {/* Header with back button and title */}
      {/* Chat area with welcome message */}
      {/* Input controls with text, voice, image, and send buttons */}
    </SafeAreaView>
  );
}
```

### Navigation Setup
```typescript
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Chatbot" 
          component={ChatbotScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- React Native development environment
- Android Studio (for Android development)
- Xcode (for iOS development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AgriGenie
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start Metro bundler**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on device/simulator**
   ```bash
   # Android
   npm run android
   # or
   yarn android

   # iOS
   npm run ios
   # or
   yarn ios
   ```

## 🔧 Customization

### Adding Real Images
Replace placeholder images in the `cards` array:
```typescript
const cards = [
  { 
    id: 1, 
    name: 'Crop Analysis', 
    image: 'https://your-domain.com/crop-analysis.jpg' 
  },
  // ... other cards
];
```

### Implementing Voice Input
Add voice recognition functionality:
```typescript
import { Audio } from 'expo-av';

const handleVoiceInput = async () => {
  const { status } = await Audio.requestPermissionsAsync();
  if (status === 'granted') {
    // Implement voice recording logic
  }
};
```

### Implementing Image Input
Add image picker functionality:
```typescript
import * as ImagePicker from 'expo-image-picker';

const handleImageInput = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [4, 3],
    quality: 1,
  });
  
  if (!result.canceled) {
    // Handle selected image
  }
};
```

### Adding AI Integration
Connect to your preferred AI service:
```typescript
const handleSendMessage = async () => {
  if (inputText.trim()) {
    try {
      const response = await fetch('your-ai-api-endpoint', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputText,
          module: cardName,
        }),
      });
      
      const data = await response.json();
      // Handle AI response
    } catch (error) {
      console.error('Error sending message:', error);
    }
  }
};
```

## 📱 User Experience

### Navigation Flow
1. **Home Screen** → User sees 6 module cards
2. **Card Selection** → User taps any card
3. **Chatbot Screen** → User enters specialized chat interface
4. **Back Navigation** → User can return to home screen

### Interaction Patterns
- **Card Selection**: Single tap to navigate
- **Text Input**: Multi-line text input with send button
- **Voice Input**: Tap microphone button for voice recording
- **Image Input**: Tap camera button for image selection
- **Navigation**: Back button to return to home

## 🎯 Future Enhancements

### Planned Features
- **Real AI Integration**: Connect to agricultural AI services
- **Voice Recognition**: Implement speech-to-text functionality
- **Image Analysis**: Add image recognition for crop/plant analysis
- **Offline Support**: Cache responses for offline usage
- **User Authentication**: Add user accounts and preferences
- **Data Persistence**: Save chat history and user preferences

### Technical Improvements
- **TypeScript**: Add proper type definitions
- **State Management**: Implement Redux or Context API
- **Testing**: Add unit and integration tests
- **Performance**: Optimize rendering and memory usage
- **Accessibility**: Improve accessibility features

## 🐛 Troubleshooting

### Common Issues

#### Metro bundler not starting
```bash
# Clear Metro cache
npx react-native start --reset-cache
```

#### Android build issues
```bash
# Clean and rebuild
cd android
./gradlew clean
cd ..
npx react-native run-android
```

#### iOS build issues
```bash
# Clean and reinstall pods
cd ios
rm -rf Pods
pod install
cd ..
npx react-native run-ios
```

### Performance Optimization
- Use `React.memo()` for component optimization
- Implement lazy loading for images
- Optimize bundle size with code splitting
- Use FlatList for large datasets

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation for common solutions

---

**AgriGenie** - Empowering agriculture through AI technology 🌱