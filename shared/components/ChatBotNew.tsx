'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface LeadData {
  name?: string;
  city?: string;
  experience?: string;
  whatsapp?: string;
  preferredTime?: string;
  step: number;
  language: 'ru' | 'kz';
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Привет! Я помогу тебе начать зарабатывать на Wildberries в Казахстане. Как тебя зовут?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [leadData, setLeadData] = useState<LeadData>({
    step: 1,
    language: 'ru'
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const detectLanguage = (text: string): 'ru' | 'kz' => {
    const kazakhChars = /[әғқңөұүһі]/i;
    return kazakhChars.test(text) ? 'kz' : 'ru';
  };

  const generateBotResponse = (userMessage: string): string => {
    const language = detectLanguage(userMessage);
    
    // Update language if changed
    if (language !== leadData.language) {
      setLeadData(prev => ({ ...prev, language }));
    }

    const responses = {
      ru: {
        step1: (name: string) => `${name}, здравствуйте! Я представляю партнерскую программу Wildberries от эксперта Армана Сыдыкбая. Мы находим проверенные ниши с высокой маржой и полностью организуем процесс — от закупки до доставки. В каком вы городе?`,
        step2: (city: string) => `${city} — отличный город! У нас там уже работают партнеры. Расскажите, есть ли у вас опыт работы с маркетплейсами?`,
        step3: (experience: string) => experience.includes('да') || experience.includes('есть') 
          ? 'Отлично! Опыт точно пригодится. Напишите свой WhatsApp для связи с менеджером.'
          : 'Без проблем! Мы всему научим с нуля. Напишите свой WhatsApp для связи с менеджером.',
        step4: (whatsapp: string) => 'Хорошо! В какое время вам удобнее — чтобы менеджер написал или позвонил? Утром, днем или вечером?',
        step5: (time: string) => `Принято! Арман свяжется с вами ${time}. Гарантийный взнос 100 000 тенге идет полностью на закуп первого товара. До встречи!`,
        default: 'Расскажите подробнее, что вас интересует?'
      },
      kz: {
        step1: (name: string) => `${name}, сәлем! Арман Сыдыбайдың Wildberries серіктестік бағдарламасын ұсынамын. Біз жоғары маржалы ашық нарықтарды табамыз және процесті толық ұйымдастырамыз. Қай қалада тұрсыз?`,
        step2: (city: string) => `${city} — тамаша қала! Бізде сол жерде серіктестер бар. Маркетплейстермен жұмыс тәжірибенің бар ма?`,
        step3: (experience: string) => experience.includes('иә') || experience.includes('бар')
          ? 'Жақсы! Тәжірибе әлдеқайда пайдалы болады. Менеджермен байланысу үшін WhatsApp нөміріңізді жіберіңіз.'
          : 'Мәселе жоқ! Біз нөлден бағыттаймыз. Менеджермен байланысу үшін WhatsApp нөміріңізді жіберіңіз.',
        step4: (whatsapp: string) => 'Керемет! Менеджер қашан жазуын немесе қоңырау соғуын қалайсыз? Таңертең, күндіз немесе кеште?',
        step5: (time: string) => `Келісім! Арман ${time} сізбен байланасады. Кепілдік салымы 100 000 теңге толығымен алғашқы тауарға жұмсалады. Кездескенше!`,
        default: 'Не қызықтыратынын айтып беріңіз?'
      }
    };

    const currentStep = leadData.step;
    const langResponses = responses[language];

    switch (currentStep) {
      case 1:
        setLeadData(prev => ({ ...prev, name: userMessage, step: 2 }));
        return langResponses.step1(userMessage);
      
      case 2:
        setLeadData(prev => ({ ...prev, city: userMessage, step: 3 }));
        return langResponses.step2(userMessage);
      
      case 3:
        setLeadData(prev => ({ ...prev, experience: userMessage, step: 4 }));
        return langResponses.step3(userMessage);
      
      case 4:
        setLeadData(prev => ({ ...prev, whatsapp: userMessage, step: 5 }));
        return langResponses.step4(userMessage);
      
      case 5:
        setLeadData(prev => ({ ...prev, preferredTime: userMessage, step: 6 }));
        return langResponses.step5(userMessage);
      
      default:
        return langResponses.default;
    }
  };

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-brand-gradient text-white rounded-full shadow-lg hover-lift flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>

      {/* Chat Window */}
      <div className={`fixed bottom-6 right-6 z-50 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 transition-all duration-300 ${
        isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
      } ${isMinimized ? 'h-auto' : 'h-96'}`}>
        {/* Header */}
        <div className="bg-brand-gradient text-white p-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="font-bold text-black text-lg">AIZ Assistant</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="text-black hover:text-black transition-colors"
            >
              {isMinimized ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              )}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="text-black hover:text-black transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages and Input - Hidden when minimized */}
        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto h-64 space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] p-3 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-brand-gradient text-black'
                        : 'bg-gray-100 text-black'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-gray-500' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-black p-3 rounded-2xl">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Напишите сообщение..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-gray-900 placeholder-gray-400 bg-white"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-brand-gradient text-white p-2 rounded-full hover-lift disabled:opacity-50"
                  disabled={!inputValue.trim() || isTyping}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
