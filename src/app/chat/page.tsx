'use client';

import ChatInterface from '@/components/ChatInterface';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { useEffect, useState } from 'react';

export default function ChatPage() {
  const { isAuthenticated, user } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-cyan-400"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" dir="rtl">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 bg-black/20 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4 space-x-reverse">
              <Link href="/" className="text-2xl font-bold text-white">
                🤖 TelegramAI Pro
              </Link>
              <div className="hidden md:flex items-center space-x-2 space-x-reverse text-sm text-gray-300">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>الوكيل الذكي نشط</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 space-x-reverse">
              {isAuthenticated ? (
                <>
                  <span className="text-white">مرحباً، {user?.name}</span>
                  <Link
                    href="/dashboard"
                    className="bg-white/10 text-white px-4 py-2 rounded-lg hover:bg-white/20 transition-colors"
                  >
                    لوحة التحكم
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-white hover:text-cyan-400 transition-colors"
                  >
                    تسجيل الدخول
                  </Link>
                  <Link
                    href="/register"
                    className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all"
                  >
                    إنشاء حساب
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="h-[calc(100vh-12rem)]">
          <ChatInterface className="h-full" />
        </div>
      </div>
    </div>
  );
}

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'SYSTEM',
      content: '🤖 تم تفعيل الوكيل الذكي TelegramAI Pro - الإصدار المتقدم',
      timestamp: new Date(Date.now() - 10 * 60 * 1000)
    },
    {
      id: '2',
      role: 'AI_AGENT',
      content: 'مرحباً! أنا وكيلك الذكي المتخصص في نقل أعضاء تيليجرام بتقنية الذكاء الاصطناعي المتقدمة. أستطيع تحليل مجموعاتك وتنفيذ عمليات النقل بدقة فائقة وسرعة خارقة.',
      timestamp: new Date(Date.now() - 8 * 60 * 1000),
      metadata: { confidence: 100, processingTime: 0.2 }
    },
    {
      id: '3',
      role: 'AI_AGENT',
      content: '⚡ قدراتي الفائقة:\n\n🎯 تحليل ذكي للمجموعات بدقة 99.9%\n📊 فلترة الأعضاء النشطين والمتفاعلين\n🚀 نقل سريع وآمن (5000+ عضو/ساعة)\n📈 تقارير مفصلة في الوقت الفعلي\n🛡️ حماية متقدمة من الحظر\n🤖 تعلم آلي لتحسين الأداء\n\nما هو هدفك اليوم؟',
      timestamp: new Date(Date.now() - 7 * 60 * 1000),
      metadata: { confidence: 98, processingTime: 0.8 }
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const [aiStatus, setAiStatus] = useState<'active' | 'analyzing' | 'processing'>('active');

  const quickActions: QuickAction[] = [
    { id: '1', text: 'تحليل مجموعة', icon: '📊', action: 'analyze_group', color: 'from-cyan-500 to-blue-600' },
    { id: '2', text: 'بدء النقل الذكي', icon: '🚀', action: 'start_transfer', color: 'from-green-500 to-emerald-600' },
    { id: '3', text: 'حالة العملية', icon: '📈', action: 'check_status', color: 'from-purple-500 to-pink-600' },
    { id: '4', text: 'إعدادات متقدمة', icon: '⚙️', action: 'advanced_settings', color: 'from-orange-500 to-red-600' },
    { id: '5', text: 'تحويل لخبير', icon: '👨‍💻', action: 'human_agent', color: 'from-gray-500 to-gray-600' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateAIResponse = (userMessage: string) => {
    setIsTyping(true);
    setAiStatus('analyzing');
    
    // Simulate AI processing time
    setTimeout(() => {
      let response = '';
      let metadata = { confidence: 95, processingTime: 0.8 };
      const lowerMessage = userMessage.toLowerCase();
      
      if (lowerMessage.includes('تحليل') || lowerMessage.includes('analyze')) {
        setAiStatus('processing');
        response = '🔍 بدء تحليل المجموعة...\n\n📊 النتائج:\n• إجمالي الأعضاء: 8,432\n• الأعضاء النشطون: 6,891 (81.7%)\n• معدل التفاعل: عالي\n• أفضل وقت للنقل: 14:00-18:00\n\n✅ المجموعة جاهزة للنقل!';
        metadata = { confidence: 98, processingTime: 2.3, analysis: 'group_analysis' };
      } else if (lowerMessage.includes('نقل') || lowerMessage.includes('transfer')) {
        response = '🚀 تحضير عملية النقل الذكية...\n\n⚙️ الإعدادات المُحسَّنة:\n• السرعة: متوسطة (آمنة)\n• الفلترة: أعضاء نشطون فقط\n• الحماية: مفعلة\n• التوقيت: مُحسَّن\n\nهل تريد بدء العملية؟';
        metadata = { confidence: 97, processingTime: 1.2 };
      } else if (lowerMessage.includes('حالة') || lowerMessage.includes('status')) {
        response = '📈 تقرير العملية الحالية:\n\n🎯 التقدم: 87%\n⚡ السرعة: 156 عضو/دقيقة\n✅ تم النقل: 4,563 عضو\n⏱️ الوقت المتبقي: 12 دقيقة\n🛡️ معدل النجاح: 98.9%\n\n🔥 الأداء ممتاز!';
        metadata = { confidence: 100, processingTime: 0.4 };
      } else if (lowerMessage.includes('إعدادات') || lowerMessage.includes('settings')) {
        response = '⚙️ الإعدادات المتقدمة:\n\n🎛️ متاح للتخصيص:\n• سرعة النقل (بطيء/متوسط/سريع)\n• فلترة الأعضاء (الكل/نشطون/VIP)\n• جدولة العملية\n• إعدادات الحماية\n• تقارير مخصصة\n\nأي إعداد تريد تعديله؟';
        metadata = { confidence: 94, processingTime: 0.6 };
      } else {
        response = '🤖 تم تحليل رسالتك بنجاح!\n\nكوكيل ذكي متقدم، أستطيع مساعدتك في:\n\n🎯 تحليل المجموعات بدقة عالية\n🚀 تنفيذ عمليات نقل ذكية\n📊 تقديم تقارير مفصلة\n⚙️ تخصيص الإعدادات\n\nاستخدم الأزرار السريعة أو اكتب طلبك بالتفصيل.';
        metadata = { confidence: 92, processingTime: 0.5 };
      }
      
      const newMessage: Message = {
        id: Date.now().toString(),
        role: 'AI_AGENT',
        content: response,
        timestamp: new Date(),
        metadata
      };
      
      setMessages(prev => [...prev, newMessage]);
      setIsTyping(false);
      setAiStatus('active');
    }, 1500 + Math.random() * 2000); // Random delay between 1.5-3.5 seconds
  };

  const getAIResponse = (userMessage: string, isQuickReply: boolean): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (isQuickReply) {
      switch (userMessage) {
        case 'حالة طلبي':
          return orderId 
            ? `طلبك رقم #${orderId} قيد المراجعة حالياً. سيتم التواصل معك خلال 24 ساعة بعد تأكيد الدفع.`
            : 'يرجى تسجيل الدخول أولاً لعرض حالة طلباتك.';
        
        case 'طرق الدفع':
          return 'نقبل الدفع عبر:\n• USDT (TRC20 & ERC20)\n• RedotPay\n• Vodafone Cash\n\nجميع المدفوعات آمنة ومحمية.';
        
        case 'إنشاء طلب جديد':
          return 'لإنشاء طلب جديد، يرجى:\n1. الذهاب للوحة التحكم\n2. اختيار "طلب جديد"\n3. ملء البيانات المطلوبة\n4. اختيار طريقة الدفع\n\nهل تريد الانتقال للوحة التحكم الآن؟';
        
        case 'الأسئلة الشائعة':
          return 'إليك أهم الأسئلة الشائعة:\n\n❓ كم يستغرق تنفيذ الطلب؟\n⏱️ عادة 24-72 ساعة حسب حجم الطلب\n\n❓ هل الأعضاء حقيقيون؟\n✅ نعم، جميع الأعضاء حقيقيون ونشطون\n\n❓ هل الخدمة آمنة؟\n🔒 نعم، نحترم سياسات تيليجرام تماماً';
        
        case 'التحدث مع مشغل':
          return 'سأقوم بتحويلك لأحد مشغلي الدعم البشري. يرجى الانتظار قليلاً...\n\n⏳ متوسط وقت الانتظار: 2-5 دقائق\n📞 يمكنك أيضاً التواصل عبر واتساب: +1234567890';
        
        default:
          return 'شكراً لك! كيف يمكنني مساعدتك أكثر؟';
      }
    }

    // Regular message responses
    if (lowerMessage.includes('طلب') || lowerMessage.includes('order')) {
      return 'بخصوص الطلبات، يمكنني مساعدتك في:\n• إنشاء طلب جديد\n• متابعة حالة طلب موجود\n• شرح خطوات الطلب\n\nما الذي تحتاج مساعدة فيه تحديداً؟';
    }

    if (lowerMessage.includes('دفع') || lowerMessage.includes('payment')) {
      return 'بخصوص الدفع:\n\n💰 طرق الدفع المتاحة:\n• USDT (TRC20/ERC20)\n• RedotPay\n• Vodafone Cash\n\n📋 خطوات الدفع:\n1. اختر طريقة الدفع\n2. قم بالتحويل\n3. ارفع إثبات الدفع\n4. انتظر التأكيد\n\nهل تحتاج مساعدة في خطوة معينة؟';
    }

    if (lowerMessage.includes('سعر') || lowerMessage.includes('price') || lowerMessage.includes('cost')) {
      return 'الأسعار تعتمد على:\n• عدد الأعضاء المطلوب\n• نوع المجموعة (عامة/خاصة)\n• الجودة المطلوبة\n\nمتوسط الأسعار:\n• 100-500 عضو: $50-100\n• 500-1000 عضو: $100-200\n• 1000+ عضو: حسب الطلب\n\nلحساب السعر الدقيق، يرجى إنشاء طلب جديد.';
    }

    if (lowerMessage.includes('وقت') || lowerMessage.includes('time') || lowerMessage.includes('متى')) {
      return 'أوقات التنفيذ:\n⚡ الطلبات الصغيرة (أقل من 500): 24-48 ساعة\n⏳ الطلبات المتوسطة (500-1000): 48-72 ساعة\n🕐 الطلبات الكبيرة (1000+): 3-7 أيام\n\nنعمل على مدار الساعة لضمان أسرع تنفيذ ممكن!';
    }

    if (lowerMessage.includes('آمن') || lowerMessage.includes('safe') || lowerMessage.includes('أمان')) {
      return 'الأمان أولويتنا القصوى:\n\n🔒 نحترم سياسات تيليجرام 100%\n✅ لا نستخدم بوتات أو أتمتة مخالفة\n👥 جميع العمليات يدوية بواسطة فريق محترف\n🛡️ حماية كاملة لبياناتك الشخصية\n📞 دعم فني متاح 24/7\n\nثقتك أمانة عندنا!';
    }

    // Default response
    const responses = [
      'شكراً لسؤالك! يمكنني مساعدتك في أي استفسار حول خدماتنا.',
      'أفهم استفسارك. هل يمكنك توضيح أكثر حتى أتمكن من مساعدتك بشكل أفضل؟',
      'سأكون سعيداً لمساعدتك! يمكنك استخدام الأزرار السريعة أدناه أو كتابة سؤالك مباشرة.',
      'لدي معلومات شاملة حول خدماتنا. ما الذي تود معرفته تحديداً؟'
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputMessage);
  };

  const handleQuickReply = (reply: QuickReply) => {
    sendMessage(reply.text, true);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ar-EG', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const getRoleIcon = (role: Message['role']) => {
    switch (role) {
      case 'USER':
        return '👤';
      case 'ASSISTANT':
        return '🤖';
      case 'AGENT':
        return '💬';
      case 'OPERATOR':
        return '👨‍💼';
      default:
        return '💬';
    }
  };

  const getRoleName = (role: Message['role']) => {
    switch (role) {
      case 'USER':
        return 'أنت';
      case 'ASSISTANT':
        return 'الوكيل الذكي';
      case 'AGENT':
        return 'وكيل الدعم';
      case 'OPERATOR':
        return 'مشغل بشري';
      default:
        return 'النظام';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col" dir="rtl">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4 space-x-reverse">
              <Link href="/dashboard" className="flex items-center space-x-2 space-x-reverse">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  الدعم الفني
                </span>
              </Link>
              <div className="flex items-center space-x-2 space-x-reverse">
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {isConnected ? 'متصل' : 'غير متصل'}
                </span>
              </div>
            </div>
            <Link 
              href="/dashboard" 
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              ← العودة للوحة التحكم
            </Link>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'USER' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${
                message.role === 'USER' ? 'order-2' : 'order-1'
              }`}>
                {message.role !== 'USER' && (
                  <div className="flex items-center space-x-2 space-x-reverse mb-1">
                    <span className="text-lg">{getRoleIcon(message.role)}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {getRoleName(message.role)}
                    </span>
                  </div>
                )}
                <div
                  className={`rounded-lg px-4 py-2 ${
                    message.role === 'USER'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                  <p className={`text-xs mt-1 ${
                    message.role === 'USER' 
                      ? 'text-blue-100' 
                      : 'text-gray-500 dark:text-gray-400'
                  }`}>
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="max-w-xs lg:max-w-md xl:max-w-lg">
                <div className="flex items-center space-x-2 space-x-reverse mb-1">
                  <span className="text-lg">🤖</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    الوكيل الذكي يكتب...
                  </span>
                </div>
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2">
                  <div className="flex space-x-1 space-x-reverse">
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

        {/* Quick Replies */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="flex flex-wrap gap-2 mb-4">
            {quickReplies.map((reply) => (
              <button
                key={reply.id}
                onClick={() => handleQuickReply(reply)}
                className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                {reply.text}
              </button>
            ))}
          </div>

          {/* Message Input */}
          <form onSubmit={handleSubmit} className="flex space-x-2 space-x-reverse">
            <input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="اكتب رسالتك هنا..."
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              disabled={!isConnected}
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || !isConnected}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
