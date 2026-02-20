'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  BarChart, 
  Trash2, 
  DollarSign,
  Bot,
  User
} from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  hasAudio?: boolean;
}

interface ChatInterfaceProps {
  userProfile: any;
}

export function ChatInterface({ userProfile }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: `नमस्ते ${userProfile?.name}! मैं आपका VendorWise सहायक हूँ। आप मुझसे बिक्री रिकॉर्ड करने, बर्बादी ट्रैक करने, या सरकारी योजनाओं के बारे में पूछ सकते हैं। कैसे मदद कर सकता हूँ?`,
      timestamp: new Date(),
      hasAudio: true
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [volume, setVolume] = useState([0.8]);
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const quickReplies = [
    { text: 'बिक्री रिकॉर्ड करें', command: '/log sales' },
    { text: 'बर्बादी ट्रैक करें', command: '/log waste' },
    { text: 'आज की रिपोर्ट', command: '/show sales today' },
    { text: 'कल की भविष्यवाणी', command: '/predict tomorrow' },
    { text: 'सरकारी योजनाएं', command: '/schemes loan' },
  ];

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI processing
    setTimeout(() => {
      const botResponse = generateBotResponse(text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: botResponse,
        timestamp: new Date(),
        hasAudio: audioEnabled
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);

      // Text-to-speech simulation
      if (audioEnabled && botResponse) {
        playAudioResponse(botResponse);
      }
    }, 1000 + Math.random() * 2000);
  };

  const generateBotResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();

    // Sales logging
    if (lowerInput.includes('sales') || lowerInput.includes('बिक्री') || lowerInput.includes('sold')) {
      const numbers = input.match(/\d+/g);
      const items = extractItems(input);
      if (numbers && items.length > 0) {
        // Save to localStorage (simulation)
        const salesData = JSON.parse(localStorage.getItem('salesData') || '[]');
        salesData.push({
          date: new Date().toISOString(),
          item: items[0],
          quantity: parseInt(numbers[0]),
          vendorId: userProfile.id
        });
        localStorage.setItem('salesData', JSON.stringify(salesData));
        
        return `बढ़िया! मैंने रिकॉर्ड कर लिया है: ${numbers[0]} ${items[0]} बेचे गए। कुल बिक्री अपडेट हो गई है। 📊`;
      }
      return 'कृपया बताएं कि आपने क्या और कितना बेचा है। जैसे: "मैंने 20 समोसे बेचे"';
    }

    // Waste logging
    if (lowerInput.includes('waste') || lowerInput.includes('बर्बाद') || lowerInput.includes('खराब')) {
      const numbers = input.match(/\d+/g);
      const items = extractItems(input);
      if (numbers && items.length > 0) {
        const wasteData = JSON.parse(localStorage.getItem('wasteData') || '[]');
        wasteData.push({
          date: new Date().toISOString(),
          item: items[0],
          quantity: parseInt(numbers[0]),
          vendorId: userProfile.id
        });
        localStorage.setItem('wasteData', JSON.stringify(wasteData));
        
        return `समझ गया। ${numbers[0]} ${items[0]} की बर्बादी रिकॉर्ड कर दी गई है। भविष्य में बेहतर प्लानिंग के लिए सुझाव चाहिए? 💡`;
      }
      return 'बर्बादी की जानकारी दें। जैसे: "2 किलो टमाटर खराब हो गए"';
    }

    // Reports
    if (lowerInput.includes('report') || lowerInput.includes('show') || lowerInput.includes('रिपोर्ट')) {
      return 'आपकी आज की रिपोर्ट तैयार है! Dashboard में जाकर विस्तृत एनालिटिक्स देखें। 📈';
    }

    // Predictions
    if (lowerInput.includes('predict') || lowerInput.includes('भविष्यवाणी') || lowerInput.includes('कल')) {
      return 'कल के लिए भविष्यवाणी: समोसे की मांग 15% बढ़ सकती है। सब्जियों का स्टॉक 2 किलो कम रखें। मौसम अच्छा रहेगा! 🌤️';
    }

    // Schemes
    if (lowerInput.includes('scheme') || lowerInput.includes('योजना') || lowerInput.includes('loan')) {
      return 'आपके लिए उपलब्ध योजनाएं:\n• PM स्वनिधि (₹10,000 तक लोन)\n• मुद्रा योजना (₹50,000 तक)\n• स्किल डेवलपमेंट प्रोग्राम\n\nSchemes टैब में विस्तार से देखें! 🏛️';
    }

    // Default responses
    const responses = [
      'मैं आपकी मदद के लिए यहाँ हूँ! आप क्या जानना चाहते हैं?',
      'कोई खास जानकारी चाहिए? बिक्री, बर्बादी, या योजनाओं के बारे में पूछें।',
      'मैं आपके बिजनेस को बेहतर बनाने में मदद कर सकता हूँ। क्या सवाल है?'
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const extractItems = (text: string): string[] => {
    const foodItems = ['समोसा', 'समोसे', 'चाय', 'coffee', 'टमाटर', 'प्याज', 'आलू', 'चाट', 'पानी पूरी'];
    return foodItems.filter(item => text.toLowerCase().includes(item));
  };

  const playAudioResponse = (text: string) => {
    // Text-to-speech simulation
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'hi-IN';
      utterance.volume = volume[0];
      speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.lang = 'hi-IN';
      recognition.continuous = false;
      recognition.interimResults = false;

      setIsListening(true);
      recognition.start();

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
        toast.error('Voice recognition failed. Please try again.');
      };

      recognition.onend = () => {
        setIsListening(false);
      };
    } else {
      toast.error('Voice recognition not supported in this browser');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="h-[70vh] flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-orange-50 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-800">AI Assistant</h2>
              <p className="text-sm text-gray-600">Always ready to help</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setAudioEnabled(!audioEnabled)}
                >
                  {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4" />}
                </Button>
                {audioEnabled && (
                  <div className="w-20">
                    <Slider
                      value={volume}
                      onValueChange={setVolume}
                      max={1}
                      min={0}
                      step={0.1}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`flex items-start gap-3 max-w-[80%] ${
                    message.type === 'user' ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  <div
                    className={`p-2 rounded-full ${
                      message.type === 'user' 
                        ? 'bg-blue-600' 
                        : 'bg-gradient-to-r from-orange-500 to-red-500'
                    }`}
                  >
                    {message.type === 'user' ? (
                      <User className="h-4 w-4 text-white" />
                    ) : (
                      <Bot className="h-4 w-4 text-white" />
                    )}
                  </div>
                  
                  <div
                    className={`p-3 rounded-lg ${
                      message.type === 'user'
                        ? 'bg-blue-600 text-white ml-2'
                        : 'bg-white border shadow-sm mr-2'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-white border shadow-sm p-3 rounded-lg">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Quick Replies */}
        <div className="p-3 border-t bg-gray-50">
          <div className="flex flex-wrap gap-2 mb-3">
            {quickReplies.map((reply, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="cursor-pointer hover:bg-blue-100 transition-colors"
                onClick={() => handleSendMessage(reply.command)}
              >
                {reply.text}
              </Badge>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-4 border-t">
          <div className="flex gap-2">
            <Input
              placeholder="Type your message or use voice..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
              className="flex-1"
            />
            
            <Button
              variant="outline"
              size="icon"
              onClick={startListening}
              disabled={isListening}
              className={isListening ? 'animate-pulse bg-red-50' : ''}
            >
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </Button>
            
            <Button 
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim()}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}