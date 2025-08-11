'use client';

import { useState } from 'react';
import Link from 'next/link';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'payment' | 'orders' | 'technical';
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'general' | 'payment' | 'orders' | 'technical'>('all');
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const faqItems: FAQItem[] = [
    {
      id: '1',
      category: 'general',
      question: 'ما هي خدمة نقل أعضاء تيليجرام؟',
      answer: 'خدمة نقل أعضاء تيليجرام هي منصة احترافية تساعدك في جذب أعضاء حقيقيين ونشطين إلى مجموعتك في تيليجرام من خلال حملات تسويقية مدروسة وروابط دعوة مخصصة، مع احترام كامل لسياسات تيليجرام.'
    },
    {
      id: '2',
      category: 'general',
      question: 'هل الخدمة آمنة ومشروعة؟',
      answer: 'نعم، خدمتنا آمنة تماماً ومشروعة. نحن نحترم سياسات تيليجرام بنسبة 100% ولا نستخدم أي بوتات أو أتمتة مخالفة. جميع العمليات تتم يدوياً بواسطة فريق محترف من المسوقين.'
    },
    {
      id: '3',
      category: 'general',
      question: 'كم يستغرق تنفيذ الطلب؟',
      answer: 'أوقات التنفيذ تعتمد على حجم الطلب:\n• الطلبات الصغيرة (أقل من 500 عضو): 24-48 ساعة\n• الطلبات المتوسطة (500-1000 عضو): 48-72 ساعة\n• الطلبات الكبيرة (أكثر من 1000 عضو): 3-7 أيام'
    },
    {
      id: '4',
      category: 'orders',
      question: 'كيف أقوم بإنشاء طلب جديد؟',
      answer: 'لإنشاء طلب جديد:\n1. سجل دخولك إلى حسابك\n2. اذهب إلى لوحة التحكم\n3. اختر "طلب جديد"\n4. أدخل رابط مجموعتك وعدد الأعضاء المطلوب\n5. اختر طريقة الدفع\n6. اتبع تعليمات الدفع\n7. ارفع إثبات الدفع'
    },
    {
      id: '5',
      category: 'orders',
      question: 'هل يمكنني تعديل طلبي بعد إرساله؟',
      answer: 'يمكنك تعديل طلبك فقط إذا كان في حالة "قيد المراجعة" ولم يبدأ التنفيذ بعد. للتعديل، يرجى التواصل مع فريق الدعم عبر نافذة المحادثة أو صفحة الدعم.'
    },
    {
      id: '6',
      category: 'payment',
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'نقبل الدفع عبر:\n• USDT (شبكة TRC20 و ERC20)\n• RedotPay\n• Vodafone Cash\n\nجميع المدفوعات آمنة ومحمية، ونوفر إرشادات مفصلة لكل طريقة دفع.'
    },
    {
      id: '7',
      category: 'payment',
      question: 'كيف أرفع إثبات الدفع؟',
      answer: 'بعد إتمام الدفع:\n1. اذهب إلى صفحة "رفع إثبات الدفع"\n2. اختر طريقة الدفع المستخدمة\n3. ارفع صورة أو ملف PDF للإيصال\n4. أدخل رقم المعاملة\n5. أضف أي ملاحظات إضافية\n6. اضغط "رفع إثبات الدفع"'
    },
    {
      id: '8',
      category: 'payment',
      question: 'متى يتم تأكيد الدفع؟',
      answer: 'يتم مراجعة وتأكيد المدفوعات خلال 2-24 ساعة من رفع إثبات الدفع. ستتلقى إشعاراً عبر البريد الإلكتروني أو في لوحة التحكم عند تأكيد الدفع.'
    },
    {
      id: '9',
      category: 'technical',
      question: 'هل الأعضاء الذين يتم جذبهم حقيقيون؟',
      answer: 'نعم، جميع الأعضاء حقيقيون ونشطون. نحن لا نستخدم حسابات وهمية أو بوتات. فريقنا يعمل على جذب أعضاء مهتمين حقيقياً بمحتوى مجموعتك من خلال استراتيجيات تسويقية مدروسة.'
    },
    {
      id: '10',
      category: 'technical',
      question: 'ماذا لو لم أحصل على العدد المطلوب من الأعضاء؟',
      answer: 'نحن نضمن تحقيق أفضل النتائج الممكنة. إذا لم نتمكن من تحقيق العدد المطلوب لأسباب خارجة عن سيطرتنا (مثل قيود المجموعة)، سنقوم بإما:\n• تعويضك بخدمات إضافية\n• استرداد جزئي للمبلغ\n• تمديد فترة الخدمة'
    },
    {
      id: '11',
      category: 'technical',
      question: 'كيف يمكنني التواصل مع الدعم الفني؟',
      answer: 'يمكنك التواصل معنا عبر:\n• نافذة المحادثة الذكية في الموقع\n• صفحة الدعم الفني\n• البريد الإلكتروني: support@telegram-transfer.com\n• واتساب: +1234567890\n\nفريق الدعم متاح 24/7 للإجابة على استفساراتك.'
    },
    {
      id: '12',
      category: 'general',
      question: 'هل يمكنني الحصول على خصم للطلبات الكبيرة؟',
      answer: 'نعم، نوفر خصومات للطلبات الكبيرة والعملاء المنتظمين. للحصول على عرض سعر خاص، يرجى التواصل مع فريق المبيعات عبر نافذة المحادثة أو صفحة الدعم.'
    }
  ];

  const categories = [
    { id: 'all', label: 'جميع الأسئلة', count: faqItems.length },
    { id: 'general', label: 'عام', count: faqItems.filter(item => item.category === 'general').length },
    { id: 'orders', label: 'الطلبات', count: faqItems.filter(item => item.category === 'orders').length },
    { id: 'payment', label: 'الدفع', count: faqItems.filter(item => item.category === 'payment').length },
    { id: 'technical', label: 'تقني', count: faqItems.filter(item => item.category === 'technical').length }
  ];

  const filteredItems = activeCategory === 'all' 
    ? faqItems 
    : faqItems.filter(item => item.category === activeCategory);

  const toggleItem = (itemId: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(itemId)) {
      newOpenItems.delete(itemId);
    } else {
      newOpenItems.add(itemId);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" dir="rtl">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-2 space-x-reverse">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                نقل أعضاء تيليجرام
              </span>
            </Link>
            <nav className="flex items-center space-x-4 space-x-reverse">
              <Link href="/dashboard" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                لوحة التحكم
              </Link>
              <Link href="/chat" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                الدعم الفني
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            الأسئلة الشائعة
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            إجابات على أكثر الأسئلة شيوعاً حول خدمة نقل أعضاء تيليجرام
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-4 text-right focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    {item.question}
                  </h3>
                  <svg
                    className={`w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform ${
                      openItems.has(item.id) ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              
              {openItems.has(item.id) && (
                <div className="px-6 pb-4">
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <div className="mt-12 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-8 text-center">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            لم تجد إجابة لسؤالك؟
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            فريق الدعم الفني متاح على مدار الساعة لمساعدتك
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/chat"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center"
            >
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              محادثة مباشرة
            </Link>
            <Link
              href="/support"
              className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors inline-flex items-center justify-center"
            >
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              إرسال رسالة
            </Link>
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-8 text-center">
          <Link 
            href="/" 
            className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            ← العودة للصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}
