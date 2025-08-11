'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function EnhancedLandingPage() {
  const [currentDemo, setCurrentDemo] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [activeStats, setActiveStats] = useState({
    operations: 1247,
    members: 2847392,
    successRate: 98.7,
    avgTime: 24
  });

  const demoMessages = [
    "🚀 مرحباً! أنا TelegramAI Pro.",
    "🎯 أحلل مجموعتك وأقترح الأفضل.",
    "⚡ ننقل حتى 100,000 عضو بسرعة.",
    "🛡️ حماية متوافقة مع تيليجرام.",
    "📊 تقارير ومتابعة لحظية.",
    "💎 معدل نجاح 99.8%."
  ];

  const strategies = [
    {
      name: "🎯 الاستهداف الذكي",
      description: "تحليل عميق للأعضاء بالذكاء الاصطناعي مع تصفية متقدمة",
      price: "$0.12",
      success: "99.2%",
      icon: "🎯",
      features: ["تصفية متقدمة للأعضاء", "تحليل النشاط والتفاعل", "ضمان الجودة والأمان"],
      time: "2-4 ساعات",
      popular: false
    },
    {
      name: "⚡ النقل البرقي",
      description: "أسرع خدمة نقل مع الحفاظ على الجودة والأمان",
      price: "$0.08",
      success: "97.5%",
      icon: "⚡",
      features: ["سرعة فائقة في التنفيذ", "نقل فوري ومتابعة مستمرة", "مراقبة لحظية للعملية"],
      time: "30 دقيقة - ساعة",
      popular: true
    },
    {
      name: "💎 الباقة الماسية",
      description: "أعلى معايير الجودة والحصرية مع دعم مخصص",
      price: "$0.25",
      success: "99.9%",
      icon: "💎",
      features: ["جودة مطلقة ومعايير عالمية", "دعم مخصص على مدار الساعة", "ضمان مدى الحياة"],
      time: "4-6 ساعات",
      popular: false
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTyping(true);
      setTimeout(() => {
        setCurrentDemo((prev) => (prev + 1) % demoMessages.length);
        setIsTyping(false);
      }, 800);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const statsInterval = setInterval(() => {
      setActiveStats(prev => ({
        operations: prev.operations + Math.floor(Math.random() * 3),
        members: prev.members + Math.floor(Math.random() * 100),
        successRate: Math.min(99.9, prev.successRate + (Math.random() - 0.5) * 0.1),
        avgTime: Math.max(12, prev.avgTime + (Math.random() - 0.5) * 2)
      }));
    }, 5000);

    return () => clearInterval(statsInterval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" dir="rtl">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="bg-black/20 backdrop-blur-lg border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">🤖</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">TelegramAI Pro</h1>
                  <p className="text-gray-300 text-sm">منصة الذكاء الاصطناعي المتقدمة</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 space-x-reverse">
                <Link href="/login" className="text-gray-300 hover:text-white transition-colors">
                  تسجيل الدخول
                </Link>
                <Link href="/register" className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all">
                  إنشاء حساب
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
                  وكيل ذكاء اصطناعي لنقل أعضاء تيليجرام
                </h2>
                
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                  نقل دقيق وسريع مع ضمان الأمان والجودة.
                </p>

                {/* Live Stats */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-black/30 backdrop-blur-lg rounded-xl p-4 border border-cyan-500/30">
                    <div className="text-2xl font-bold text-cyan-400">{activeStats.operations.toLocaleString()}</div>
                    <div className="text-gray-300 text-sm">عملية مكتملة</div>
                  </div>
                  <div className="bg-black/30 backdrop-blur-lg rounded-xl p-4 border border-green-500/30">
                    <div className="text-2xl font-bold text-green-400">{activeStats.members.toLocaleString()}</div>
                    <div className="text-gray-300 text-sm">عضو منقول</div>
                  </div>
                  <div className="bg-black/30 backdrop-blur-lg rounded-xl p-4 border border-purple-500/30">
                    <div className="text-2xl font-bold text-purple-400">{activeStats.successRate.toFixed(1)}%</div>
                    <div className="text-gray-300 text-sm">معدل النجاح</div>
                  </div>
                  <div className="bg-black/30 backdrop-blur-lg rounded-xl p-4 border border-orange-500/30">
                    <div className="text-2xl font-bold text-orange-400">{Math.round(activeStats.avgTime)}س</div>
                    <div className="text-gray-300 text-sm">متوسط الوقت</div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex space-x-4 space-x-reverse">
                  <Link 
                    href="/chat" 
                    className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
                  >
                    🚀 ابدأ المحادثة
                  </Link>
                  <Link 
                    href="/dashboard" 
                    className="bg-white/10 backdrop-blur-lg text-white px-8 py-4 rounded-xl font-bold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
                  >
                    📊 لوحة التحكم
                  </Link>
                </div>
              </div>

              {/* Right - AI Demo */}
              <div className="bg-black/30 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                <div className="flex items-center space-x-3 space-x-reverse mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">AI</span>
                  </div>
                  <div>
                    <div className="text-white font-medium">وكيل TelegramAI</div>
                    <div className="flex items-center space-x-2 space-x-reverse text-sm">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-400">نشط الآن</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-cyan-500/20 to-purple-600/20 rounded-xl p-4 mb-4 border border-cyan-500/30">
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <div className="text-2xl">🤖</div>
                    <div className="flex-1">
                      {isTyping ? (
                        <div className="flex items-center space-x-2 space-x-reverse text-gray-300">
                          <div className="flex space-x-1 space-x-reverse">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce animation-delay-100"></div>
                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce animation-delay-200"></div>
                          </div>
                          <span>يكتب...</span>
                        </div>
                      ) : (
                        <p className="text-white leading-relaxed">{demoMessages[currentDemo]}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2 space-x-reverse">
                  <button className="bg-cyan-500/20 text-cyan-300 px-4 py-2 rounded-lg text-sm hover:bg-cyan-500/30 transition-colors">تحليل</button>
                  <button className="bg-purple-500/20 text-purple-300 px-4 py-2 rounded-lg text-sm hover:bg-purple-500/30 transition-colors">بدء نقل</button>
                  <button className="bg-green-500/20 text-green-300 px-4 py-2 rounded-lg text-sm hover:bg-green-500/30 transition-colors">تقرير</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Strategies Section */}
        <section className="py-20 bg-gradient-to-b from-transparent to-black/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                🎯 باقات الخدمة المتطورة
              </h3>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto">
                اختر الباقة المناسبة لاحتياجاتك من بين حلولنا المدعومة بأحدث تقنيات الذكاء الاصطناعي
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {strategies.map((strategy, index) => (
                <div key={index} className={`relative bg-black/30 backdrop-blur-lg rounded-3xl p-8 border transition-all duration-300 group hover:transform hover:scale-105 ${
                  strategy.popular ? 'border-cyan-500/50 ring-2 ring-cyan-500/20' : 'border-white/10 hover:border-cyan-500/50'
                }`}>
                  {strategy.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                        🔥 الأكثر شعبية
                      </div>
                    </div>
                  )}
                  
                  <div className="text-center">
                    <div className="text-6xl mb-4">{strategy.icon}</div>
                    <h4 className="text-2xl font-bold text-white mb-3">{strategy.name}</h4>
                    <p className="text-gray-300 mb-6 leading-relaxed">{strategy.description}</p>
                    
                    <div className="space-y-4 mb-8">
                      <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl p-4 border border-cyan-500/20">
                        <div className="text-3xl font-bold text-cyan-400 mb-1">{strategy.price}</div>
                        <div className="text-gray-300 text-sm">لكل عضو</div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white/5 rounded-lg p-3">
                          <div className="text-green-400 font-bold">{strategy.success}</div>
                          <div className="text-gray-400 text-xs">معدل النجاح</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3">
                          <div className="text-yellow-400 font-bold">{strategy.time}</div>
                          <div className="text-gray-400 text-xs">وقت الإنجاز</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="text-white font-medium text-sm mb-3">✨ المميزات المتضمنة:</div>
                        {strategy.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-gray-300 text-sm">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3 ml-1"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Link
                      href="/chat"
                      className={`block w-full py-4 rounded-xl font-bold transition-all duration-300 text-center ${
                        strategy.popular 
                          ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:from-cyan-400 hover:to-purple-500 shadow-lg hover:shadow-cyan-500/25' 
                          : 'bg-white/10 text-white hover:bg-white/20 border border-white/20 hover:border-cyan-500/50'
                      }`}
                    >
                      {strategy.popular ? '🚀 ابدأ الآن' : 'اختر هذه الباقة'}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <p className="text-gray-300 mb-6">💡 غير متأكد من الباقة المناسبة؟</p>
              <Link
                href="/chat"
                className="inline-flex items-center space-x-2 space-x-reverse bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:from-green-400 hover:to-emerald-500 transition-all duration-300 shadow-lg hover:shadow-green-500/25"
              >
                <span>💬</span>
                <span>تحدث مع الوكيل الذكي للاستشارة المجانية</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Enhanced How it Works Section */}
        <section className="py-20 bg-gradient-to-b from-black/20 to-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                🔄 كيف تعمل خدمتنا؟
              </h3>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto">
                عملية بسيطة ومؤتمتة بالكامل تضمن لك أفضل النتائج في أقل وقت ممكن
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8 relative">
              {/* Connection Lines */}
              <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 opacity-30"></div>
              
              {[
                {
                  step: "1",
                  title: "💬 تحدث مع الوكيل الذكي",
                  description: "ابدأ محادثة مع وكيلنا الذكي الذي سيحلل احتياجاتك ويقترح أفضل الحلول المناسبة لمجموعتك",
                  time: "2-3 دقائق",
                  icon: "💬"
                },
                {
                  step: "2", 
                  title: "🎯 اختر الباقة والدفع",
                  description: "اختر الباقة المناسبة من بين خياراتنا المتنوعة وادفع بأمان عبر الطرق المتاحة مع ضمان الحماية الكاملة",
                  time: "5 دقائق",
                  icon: "💳"
                },
                {
                  step: "3",
                  title: "🚀 التنفيذ التلقائي",
                  description: "يبدأ نظامنا الذكي في تحليل وتصفية ونقل الأعضاء تلقائياً مع مراقبة مستمرة وتحديثات لحظية",
                  time: "حسب الباقة",
                  icon: "🤖"
                },
                {
                  step: "4",
                  title: "📊 التقرير والمتابعة", 
                  description: "احصل على تقرير مفصل بالنتائج والإحصائيات مع ضمان الجودة ودعم مستمر لمتابعة أداء مجموعتك",
                  time: "فوري",
                  icon: "📈"
                }
              ].map((step, index) => (
                <div key={index} className="text-center relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-cyan-500/25 relative z-10">
                    <span className="text-3xl">{step.icon}</span>
                  </div>
                  <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10 h-full">
                    <h4 className="text-xl font-bold text-white mb-3">
                      {step.step}️⃣ {step.title}
                    </h4>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                      {step.description}
                    </p>
                    <div className="text-cyan-400 text-xs font-medium">
                      ⏱️ يستغرق: {step.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-3xl p-8 border border-cyan-500/20 max-w-4xl mx-auto">
                <h4 className="text-2xl font-bold text-white mb-4">🎉 جاهز للبدء؟</h4>
                <p className="text-gray-300 mb-6">انضم إلى آلاف العملاء الراضين واحصل على أفضل خدمة نقل أعضاء تيليجرام</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/chat"
                    className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-xl font-bold hover:from-cyan-400 hover:to-purple-500 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
                  >
                    🚀 ابدأ الآن مجاناً
                  </Link>
                  <Link
                    href="/support"
                    className="bg-white/10 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 border border-white/20 hover:border-cyan-500/50 transition-all duration-300"
                  >
                    💬 تحدث مع الدعم
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-cyan-500/20 to-purple-600/20">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h3 className="text-4xl font-bold text-white mb-6">
              جاهز لبدء رحلتك مع الذكاء الاصطناعي؟
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              انضم إلى آلاف المستخدمين الذين يثقون في منصتنا لنقل أعضاء تيليجرام بكفاءة عالية
            </p>
            <div className="flex justify-center space-x-4 space-x-reverse">
              <Link 
                href="/register" 
                className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                🚀 ابدأ مجاناً الآن
              </Link>
              <Link 
                href="/chat" 
                className="bg-white/10 backdrop-blur-lg text-white px-8 py-4 rounded-xl font-bold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                💬 تحدث مع الوكيل الذكي
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-black/40 backdrop-blur-lg border-t border-white/10 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-3 space-x-reverse mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">🤖</span>
                  </div>
                  <span className="text-xl font-bold text-white">TelegramAI Pro</span>
                </div>
                <p className="text-gray-300">
                  منصة الذكاء الاصطناعي الرائدة لنقل أعضاء تيليجرام بأمان وكفاءة عالية.
                </p>
              </div>

              <div>
                <h5 className="text-white font-bold mb-4">الخدمات</h5>
                <ul className="space-y-2 text-gray-300">
                  <li><Link href="/chat" className="hover:text-white transition-colors">الوكيل الذكي</Link></li>
                  <li><Link href="/dashboard" className="hover:text-white transition-colors">لوحة التحكم</Link></li>
                  <li><Link href="/support" className="hover:text-white transition-colors">الدعم الفني</Link></li>
                </ul>
              </div>

              <div>
                <h5 className="text-white font-bold mb-4">الحساب</h5>
                <ul className="space-y-2 text-gray-300">
                  <li><Link href="/login" className="hover:text-white transition-colors">تسجيل الدخول</Link></li>
                  <li><Link href="/register" className="hover:text-white transition-colors">إنشاء حساب</Link></li>
                  <li><Link href="/pricing" className="hover:text-white transition-colors">الأسعار</Link></li>
                </ul>
              </div>

              <div>
                <h5 className="text-white font-bold mb-4">تواصل معنا</h5>
                <ul className="space-y-2 text-gray-300">
                  <li>📧 support@telegramai.pro</li>
                  <li>💬 @TelegramAI_Support</li>
                  <li>🌐 www.telegramai.pro</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8 mt-8 text-center text-gray-300">
              <p>&copy; 2024 TelegramAI Pro. جميع الحقوق محفوظة.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
