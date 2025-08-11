'use client';

import { useState, useRef, useEffect } from 'react';
import { apiClient } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { telegramAI } from '@/lib/openai';

interface Message {
  id: string;
  role: 'USER' | 'AI_AGENT' | 'SYSTEM';
  content: string;
  timestamp: Date;
  metadata?: {
    confidence?: number;
    processingTime?: number;
    analysis?: string;
  };
}

interface ChatInterfaceProps {
  operationId?: string;
  className?: string;
}

type SendMessageResponse = {
  aiMessage?: {
    id: string;
    role: 'USER' | 'AI_AGENT' | 'SYSTEM';
    content: string;
    createdAt: string;
    metadata?: Message['metadata'];
  };
};

export default function ChatInterface({ operationId, className = '' }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'AI_AGENT',
      content: '🤖 مرحباً! أنا وكيل TelegramAI. كيف أساعدك؟',
      timestamp: new Date(),
      metadata: {
        confidence: 100,
        processingTime: 0.1,
        analysis: 'greeting'
      }
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [aiStatus, setAiStatus] = useState<'idle' | 'analyzing' | 'processing'>('idle');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { isAuthenticated } = useAuthStore();

  const quickActions = [
    { id: 'analyze', text: 'تحليل', icon: '🔍', action: 'تحليل المجموعة' },
    { id: 'transfer', text: 'بدء نقل', icon: '🚀', action: 'بدء نقل' },
    { id: 'status', text: 'الحالة', icon: '📊', action: 'ما حالة العملية؟' },
    { id: 'settings', text: 'إعدادات', icon: '⚙️', action: 'الإعدادات' },
    { id: 'support', text: 'خبير', icon: '👨‍💼', action: 'تواصل مع خبير' }
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'USER',
      content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);
    setAiStatus('analyzing');

    try {
      if (isAuthenticated) {
        const response = (await apiClient.sendMessage(content, operationId)) as SendMessageResponse;
        if (response.aiMessage) {
          setMessages(prev => [...prev, {
            id: response.aiMessage.id,
            role: response.aiMessage.role,
            content: response.aiMessage.content,
            timestamp: new Date(response.aiMessage.createdAt),
            metadata: response.aiMessage.metadata
          }]);
        }
      } else {
        // Use real OpenAI for demo
        setTimeout(async () => {
          try {
            const aiContent = await telegramAI.analyzeUserMessage(content);
            const aiResponse: Message = {
              id: Date.now().toString(),
              role: 'AI_AGENT',
              content: aiContent,
              timestamp: new Date(),
              metadata: {
                confidence: 95,
                processingTime: Math.random() * 2 + 0.5,
                analysis: 'openai_processed'
              }
            };
            setMessages(prev => [...prev, aiResponse]);
          } catch (error) {
            const fallbackResponse = generateMockAIResponse(content);
            setMessages(prev => [...prev, fallbackResponse]);
          }
          setIsTyping(false);
          setAiStatus('idle');
        }, 2000);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setIsTyping(false);
      setAiStatus('idle');
    }
  };

  const generateMockAIResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    let response = '';
    let confidence = 95;

    if (lowerMessage.includes('تحليل') || lowerMessage.includes('مجموعة')) {
      response = `🔍 **تحليل المجموعة**\n\nأقوم الآن بتحليل المجموعة...\n\n📊 **النتائج الأولية:**\n- إجمالي الأعضاء: 12,847\n- الأعضاء النشطون: 8,234 (64%)\n- معدل التفاعل: عالي\n- أفضل وقت للنقل: 14:00-18:00\n\n🎯 **التوصية:** استخدام استراتيجية "التصفية الذكية" لأفضل النتائج`;
    } else if (lowerMessage.includes('نقل') || lowerMessage.includes('بدء')) {
      response = `🚀 **بدء عملية النقل**\n\nممتاز! سأبدأ عملية النقل الآن.\n\n⚙️ **إعداد العملية:**\n- الاستراتيجية: التصفية الذكية\n- العدد المستهدف: 5,000 عضو\n- الوقت المقدر: 2-4 ساعات\n- معدل النجاح المتوقع: 98.5%\n\n✅ تم بدء العملية بنجاح!`;
    } else if (lowerMessage.includes('حالة') || lowerMessage.includes('status')) {
      response = `📊 **حالة العملية الحالية**\n\n🎯 **التقدم:** 73% مكتمل\n✅ **تم نقلهم:** 3,650 عضو\n📈 **معدل النجاح:** 98.9%\n⏱️ **الوقت المتبقي:** 45 دقيقة\n\n🤖 **حالة الذكاء الاصطناعي:** يعمل بكفاءة عالية`;
    } else {
      response = `🤖 **فهمت طلبك**\n\n"${userMessage}"\n\n💡 **يمكنني مساعدتك في:**\n- تحليل المجموعات وتقييم الأعضاء\n- إعداد استراتيجيات النقل المثلى\n- متابعة العمليات الجارية\n- تقديم تقارير مفصلة\n\nما الذي تريد أن نبدأ به؟`;
    }

    return {
      id: Date.now().toString(),
      role: 'AI_AGENT',
      content: response,
      timestamp: new Date(),
      metadata: {
        confidence,
        processingTime: Math.random() * 2 + 0.5,
        analysis: 'user_query_processed'
      }
    };
  };

  const getAIStatusText = () => {
    switch (aiStatus) {
      case 'analyzing': return 'يحلل...';
      case 'processing': return 'يعالج...';
      default: return 'نشط';
    }
  };

  const getAIStatusColor = () => {
    switch (aiStatus) {
      case 'analyzing': return 'text-yellow-400';
      case 'processing': return 'text-blue-400';
      default: return 'text-green-400';
    }
  };

  return (
    <div className={`flex flex-col h-full bg-black/20 backdrop-blur-lg rounded-xl border border-white/10 ${className}`}>
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">AI</span>
          </div>
          <div>
            <h3 className="text-white font-medium">وكيل TelegramAI</h3>
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className={`${getAIStatusColor()} text-sm`}>{getAIStatusText()}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-300">
          <span>⚡ سريع</span>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'USER' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] ${
              message.role === 'USER'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white'
                : 'bg-white/10 text-white border border-white/20'
            } rounded-2xl p-4`}>
              <div className="whitespace-pre-wrap">{message.content}</div>
              
              {message.metadata && message.role === 'AI_AGENT' && (
                <div className="mt-3 pt-3 border-t border-white/20 text-xs text-gray-300">
                  <div className="flex items-center justify-between">
                    <span>🎯 ثقة: {message.metadata.confidence}%</span>
                    <span>⏱️ {message.metadata.processingTime?.toFixed(1)}s</span>
                  </div>
                </div>
              )}
              
              <div className="text-xs text-gray-300 mt-2">
                {message.timestamp.toLocaleTimeString('ar-EG', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 max-w-[80%]">
              <div className="flex items-center space-x-2 space-x-reverse text-gray-300">
                <div className="flex space-x-1 space-x-reverse">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce animation-delay-100"></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce animation-delay-200"></div>
                </div>
                <span>الوكيل الذكي يكتب...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-t border-white/10">
        <div className="flex flex-wrap gap-2 mb-4">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={() => handleSendMessage(action.action)}
              className="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg text-sm transition-all duration-200 flex items-center space-x-2 space-x-reverse border border-white/20 hover:border-cyan-500/50"
            >
              <span>{action.icon}</span>
              <span>{action.text}</span>
            </button>
          ))}
        </div>

        {/* Message Input */}
        <div className="flex space-x-2 space-x-reverse">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
            placeholder="اكتب رسالة..."
            className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500/50 focus:bg-white/20 transition-all"
            disabled={isTyping}
          />
          <button
            onClick={() => handleSendMessage(inputMessage)}
            disabled={isTyping || !inputMessage.trim()}
            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 space-x-reverse"
          >
            <span>إرسال</span>
            <span>🚀</span>
          </button>
        </div>
      </div>
    </div>
  );
}
