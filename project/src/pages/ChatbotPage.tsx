import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Mic, MicOff, Loader2 } from 'lucide-react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import Button from '../components/ui/Button';
import Card, { CardContent, CardHeader } from '../components/ui/Card';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

// Mock AI responses for health chatbot
const generateBotResponse = async (message: string): Promise<string> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello! I'm MediConnect's AI Health Assistant. I'm here to help you with health information, answer your medical questions, and guide you to appropriate resources. How can I assist you today?";
  }

  if (lowerMessage.includes('headache')) {
    return "Headaches can have various causes including tension, dehydration, lack of sleep, or stress. For tension headaches, try:\n\n• Rest in a quiet, dark room\n• Apply a cold or warm compress\n• Stay hydrated\n• Practice relaxation techniques\n• Consider over-the-counter pain relievers\n\nIf headaches are severe, frequent, or accompanied by other symptoms like fever, vision changes, or neck stiffness, please consult a healthcare professional immediately.";
  }

  if (lowerMessage.includes('fever')) {
    return "Fever is usually a sign that your body is fighting an infection. For fever management:\n\n• Stay hydrated with plenty of fluids\n• Get adequate rest\n• Take fever-reducing medication as directed\n• Use cool compresses on forehead\n• Wear light, breathable clothing\n\nSeek medical attention if fever exceeds 103°F (39.4°C), persists for more than 3 days, or is accompanied by severe symptoms like difficulty breathing, persistent vomiting, or severe headache.";
  }

  if (lowerMessage.includes('cough')) {
    return "Coughs can be caused by various factors including viral infections, allergies, or irritants. To manage a cough:\n\n• Stay hydrated to thin mucus\n• Use a humidifier or breathe steam\n• Try honey (for ages 1+ only)\n• Avoid irritants like smoke\n• Consider over-the-counter cough suppressants\n\nConsult a doctor if the cough:\n• Persists more than 2-3 weeks\n• Produces blood\n• Is accompanied by high fever\n• Causes difficulty breathing";
  }

  if (lowerMessage.includes('stomach') || lowerMessage.includes('nausea') || lowerMessage.includes('vomiting')) {
    return "Stomach issues can result from food poisoning, viral infections, stress, or dietary factors. For stomach discomfort:\n\n• Stay hydrated with small, frequent sips of clear fluids\n• Try the BRAT diet (bananas, rice, applesauce, toast)\n• Avoid dairy, caffeine, alcohol, and fatty foods\n• Get plenty of rest\n• Consider ginger tea for nausea\n\nSeek medical care if you experience:\n• Severe dehydration\n• Blood in vomit or stool\n• High fever\n• Severe abdominal pain\n• Signs of dehydration";
  }

  if (lowerMessage.includes('emergency') || lowerMessage.includes('911')) {
    return "🚨 EMERGENCY SITUATIONS 🚨\n\nCall 911 immediately if you experience:\n• Difficulty breathing or shortness of breath\n• Chest pain or pressure\n• Severe bleeding\n• Signs of stroke (FAST: Face drooping, Arm weakness, Speech difficulty, Time to call)\n• Loss of consciousness\n• Severe allergic reactions\n• Severe burns\n• Suspected poisoning\n\nFor non-life-threatening urgent care needs, consider visiting an urgent care center or contacting your healthcare provider.";
  }

  if (lowerMessage.includes('mental health') || lowerMessage.includes('depression') || lowerMessage.includes('anxiety')) {
    return "Mental health is just as important as physical health. If you're experiencing mental health challenges:\n\n• Reach out to a mental health professional\n• Contact your primary care doctor\n• Use crisis resources if needed:\n  - National Suicide Prevention Lifeline: 988\n  - Crisis Text Line: Text HOME to 741741\n• Practice self-care and stress management\n• Connect with supportive friends and family\n\nRemember, seeking help is a sign of strength, not weakness. Professional support can make a significant difference.";
  }

  if (lowerMessage.includes('medication') || lowerMessage.includes('drug')) {
    return "For medication-related questions:\n\n• Always follow your healthcare provider's instructions\n• Read medication labels carefully\n• Be aware of potential side effects\n• Don't share prescription medications\n• Store medications properly\n• Check expiration dates\n\nImportant reminders:\n• Never stop prescribed medications without consulting your doctor\n• Be cautious with drug interactions\n• Keep a list of all your medications\n\nFor specific medication questions, consult your pharmacist or healthcare provider.";
  }

  if (lowerMessage.includes('diet') || lowerMessage.includes('nutrition') || lowerMessage.includes('food')) {
    return "Good nutrition is fundamental to health. For a balanced diet:\n\n• Eat a variety of fruits and vegetables\n• Choose whole grains over refined grains\n• Include lean proteins (fish, poultry, beans, nuts)\n• Limit processed foods and added sugars\n• Stay hydrated with water\n• Practice portion control\n\nSpecial dietary considerations:\n• Consult a nutritionist for personalized advice\n• Consider food allergies and intolerances\n• Maintain regular meal times\n\nFor specific dietary needs or medical conditions, work with a registered dietitian or your healthcare provider.";
  }

  // Default response
  return "Thank you for your question. While I can provide general health information, I recommend consulting with a qualified healthcare professional for personalized medical advice. They can properly evaluate your symptoms and provide appropriate treatment recommendations.\n\nIf this is a medical emergency, please call 911 immediately.\n\nIs there any other general health information I can help you with today?";
};

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI Health Assistant. I can help you with general health information, wellness tips, and guide you to appropriate medical resources. What would you like to know about today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const { voiceEnabled } = useAccessibility();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const botResponse = await generateBotResponse(inputMessage);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm sorry, I'm having trouble processing your request right now. Please try again or consult with a healthcare professional if you need immediate assistance.",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceInput = () => {
    if (!voiceEnabled || !('webkitSpeechRecognition' in window)) {
      alert('Voice input is not supported in your browser');
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    setIsListening(true);
    recognition.start();

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputMessage(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  };

  const formatMessage = (text: string) => {
    return text.split('\n').map((line, index) => (
      <React.Fragment key={index}>
        {line}
        {index < text.split('\n').length - 1 && <br />}
      </React.Fragment>
    ));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          AI Health Assistant
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Get instant answers to your health questions with our AI-powered assistant. Available 24/7 for general health guidance.
        </p>
      </div>

      {/* Chat Interface */}
      <Card className="h-[600px] flex flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`flex max-w-xs lg:max-w-md xl:max-w-lg ${
                  message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {/* Avatar */}
                <div className={`flex-shrink-0 ${message.sender === 'user' ? 'ml-3' : 'mr-3'}`}>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.sender === 'user'
                        ? 'bg-primary-600 text-white'
                        : 'bg-secondary-100 dark:bg-secondary-900 text-secondary-600 dark:text-secondary-400'
                    }`}
                  >
                    {message.sender === 'user' ? (
                      <User className="h-5 w-5" />
                    ) : (
                      <Bot className="h-5 w-5" />
                    )}
                  </div>
                </div>

                {/* Message */}
                <div
                  className={`rounded-lg px-4 py-2 ${
                    message.sender === 'user'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                  }`}
                >
                  <div className="text-sm">{formatMessage(message.text)}</div>
                  <div
                    className={`text-xs mt-1 ${
                      message.sender === 'user'
                        ? 'text-primary-100'
                        : 'text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Loading indicator */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex flex-row">
                <div className="flex-shrink-0 mr-3">
                  <div className="w-8 h-8 rounded-full bg-secondary-100 dark:bg-secondary-900 text-secondary-600 dark:text-secondary-400 flex items-center justify-center">
                    <Bot className="h-5 w-5" />
                  </div>
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg px-4 py-2">
                  <div className="flex items-center space-x-1">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Thinking...
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4">
          <form onSubmit={handleSubmit} className="flex space-x-3">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your health question here..."
                rows={1}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-800 dark:text-gray-100 resize-none"
                disabled={isLoading}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e as any);
                  }
                }}
              />
              {voiceEnabled && (
                <button
                  type="button"
                  onClick={handleVoiceInput}
                  className="absolute right-2 top-2 p-1 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  disabled={isListening || isLoading}
                  aria-label="Voice input"
                >
                  {isListening ? (
                    <MicOff className="h-5 w-5 animate-pulse text-primary-600" />
                  ) : (
                    <Mic className="h-5 w-5" />
                  )}
                </button>
              )}
            </div>
            <Button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              loading={isLoading}
              icon={Send}
              size="md"
            >
              Send
            </Button>
          </form>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            This AI assistant provides general health information only. For medical emergencies, call 911.
          </p>
        </div>
      </Card>

      {/* Health Resources */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-error-100 dark:bg-error-900 text-error-600 dark:text-error-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold">911</span>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Emergency</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Life-threatening emergencies
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-warning-100 dark:bg-warning-900 text-warning-600 dark:text-warning-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl font-bold">988</span>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Crisis Line</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Mental health crisis support
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-success-100 dark:bg-success-900 text-success-600 dark:text-success-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xs font-bold">741741</span>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Text HOME</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Crisis text line support
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}