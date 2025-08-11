'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface AIOperation {
  id: string;
  sourceGroup: string;
  targetGroup: string;
  membersTarget: number;
  aiStrategy: 'SMART_FILTER' | 'RAPID_TRANSFER' | 'STEALTH_MODE' | 'PREMIUM_QUALITY';
  status: 'ANALYZING' | 'PROCESSING' | 'TRANSFERRING' | 'COMPLETED' | 'OPTIMIZING';
  progress: number;
  membersTransferred: number;
  successRate: number;
  estimatedCompletion: string;
  aiConfidence: number;
  createdAt: string;
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'ai-control' | 'operations'>('ai-control');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiStats, setAiStats] = useState({
    totalOperations: 0,
    successRate: 0,
    membersTransferred: 0,
    activeOperations: 0
  });
  
  // Mock user data
  const user = {
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    aiLevel: 'Pro',
    subscription: 'TelegramAI Premium'
  };

  // Mock AI operations data
  const [operations] = useState<AIOperation[]>([
    {
      id: '1',
      sourceGroup: '@tech_community',
      targetGroup: '@my_premium_tech',
      membersTarget: 5000,
      aiStrategy: 'SMART_FILTER',
      status: 'TRANSFERRING',
      progress: 87,
      membersTransferred: 4350,
      successRate: 98.9,
      estimatedCompletion: '12 دقيقة',
      aiConfidence: 99,
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      sourceGroup: '@business_network',
      targetGroup: '@vip_business',
      membersTarget: 3000,
      aiStrategy: 'PREMIUM_QUALITY',
      status: 'COMPLETED',
      progress: 100,
      membersTransferred: 3000,
      successRate: 99.2,
      estimatedCompletion: 'مكتمل',
      aiConfidence: 97,
      createdAt: '2024-01-10T14:20:00Z'
    },
    {
      id: '3',
      sourceGroup: '@crypto_traders',
      targetGroup: '@elite_crypto',
      membersTarget: 8000,
      aiStrategy: 'STEALTH_MODE',
      status: 'ANALYZING',
      progress: 15,
      membersTransferred: 0,
      successRate: 0,
      estimatedCompletion: '45 دقيقة',
      aiConfidence: 94,
      createdAt: '2024-01-12T09:15:00Z'
    }
  ]);

  // Animate stats on mount
  useEffect(() => {
    const interval = setInterval(() => {
      setAiStats(prev => ({
        totalOperations: Math.min(prev.totalOperations + 1, 156),
        successRate: Math.min(prev.successRate + 0.1, 98.9),
        membersTransferred: Math.min(prev.membersTransferred + 127, 87432),
        activeOperations: Math.min(prev.activeOperations + 0.1, 23)
      }));
    }, 100);

    setTimeout(() => clearInterval(interval), 3000);
    return () => clearInterval(interval);
  }, []);

  // New order form state
  const [newOrderForm, setNewOrderForm] = useState({
    targetGroupLink: '',
    targetGroupType: 'PUBLIC' as 'PUBLIC' | 'PRIVATE',
    quantityRequested: '',
    budget: '',
    currency: 'USDT' as 'USDT' | 'REDOTPAY' | 'VODAFONE_CASH',
    notes: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewOrderForm(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateNewOrderForm = () => {
    const errors: Record<string, string> = {};

    if (!newOrderForm.targetGroupLink.trim()) {
      errors.targetGroupLink = 'رابط المجموعة مطلوب';
    } else if (!newOrderForm.targetGroupLink.includes('t.me/')) {
      errors.targetGroupLink = 'رابط تيليجرام غير صحيح';
    }

    if (!newOrderForm.quantityRequested || parseInt(newOrderForm.quantityRequested) <= 0) {
      errors.quantityRequested = 'عدد الأعضاء يجب أن يكون أكبر من صفر';
    }

    if (!newOrderForm.budget || parseFloat(newOrderForm.budget) <= 0) {
      errors.budget = 'الميزانية يجب أن تكون أكبر من صفر';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitNewOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateNewOrderForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      // TODO: Implement API call to create new order
      console.log('New order data:', newOrderForm);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert('تم إنشاء الطلب بنجاح! سيتم مراجعته قريباً');
      
      // Reset form
      setNewOrderForm({
        targetGroupLink: '',
        targetGroupType: 'PUBLIC',
        quantityRequested: '',
        budget: '',
        currency: 'USDT',
        notes: ''
      });
      
      // Switch to orders tab
      setActiveTab('my-orders');
      
    } catch (error) {
      console.error('Order creation error:', error);
      alert('حدث خطأ أثناء إنشاء الطلب. يرجى المحاولة مرة أخرى');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'NEW':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'PENDING_REVIEW':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'IN_PROGRESS':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'PAUSED':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      case 'COMPLETED':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'REJECTED':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'NEW': return 'جديد';
      case 'PENDING_REVIEW': return 'قيد المراجعة';
      case 'IN_PROGRESS': return 'قيد التنفيذ';
      case 'PAUSED': return 'متوقف مؤقتاً';
      case 'COMPLETED': return 'مكتمل';
      case 'REJECTED': return 'مرفوض';
      default: return status;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" dir="rtl">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Header */}
      <header className="relative bg-black/20 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4 space-x-reverse">
              <Link href="/" className="flex items-center space-x-3 space-x-reverse">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
                    <span className="text-white font-bold text-xl">🤖</span>
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    TelegramAI Pro
                  </span>
                  <p className="text-sm text-gray-300">لوحة التحكم الذكية</p>
                </div>
              </Link>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="text-right">
                <div className="text-sm text-gray-300">مرحباً، {user.name}</div>
                <div className="text-xs text-cyan-400">{user.subscription}</div>
              </div>
              <Link href="/chat" className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-xl hover:from-cyan-600 hover:to-blue-700 transition-all">
                💬 الوكيل الذكي
              </Link>
              <button className="bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-xl hover:bg-white/20 transition-all">
                تسجيل الخروج
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* AI Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl">
                <span className="text-white text-xl">🤖</span>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">العمليات الذكية</p>
                <p className="text-3xl font-bold text-white">{aiStats.totalOperations}</p>
              </div>
            </div>
            <div className="flex items-center text-green-400 text-sm">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              +12% هذا الأسبوع
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl">
                <span className="text-white text-xl">📈</span>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">معدل النجاح</p>
                <p className="text-3xl font-bold text-white">{aiStats.successRate.toFixed(1)}%</p>
              </div>
            </div>
            <div className="flex items-center text-green-400 text-sm">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              أداء ممتاز
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl">
                <span className="text-white text-xl">👥</span>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">الأعضاء المنقولون</p>
                <p className="text-3xl font-bold text-white">{(aiStats.membersTransferred / 1000).toFixed(0)}K</p>
              </div>
            </div>
            <div className="flex items-center text-cyan-400 text-sm">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              جودة عالية
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl">
                <span className="text-white text-xl">⚡</span>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">العمليات النشطة</p>
                <p className="text-3xl font-bold text-white">{Math.floor(aiStats.activeOperations)}</p>
              </div>
            </div>
            <div className="flex items-center text-orange-400 text-sm">
              <div className="w-2 h-2 bg-orange-400 rounded-full mr-1 animate-pulse"></div>
              جاري التنفيذ
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8 space-x-reverse px-6">
              <button
                onClick={() => setActiveTab('new-order')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'new-order'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                طلب جديد
              </button>
              <button
                onClick={() => setActiveTab('my-orders')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'my-orders'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                طلباتي
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'new-order' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
                  إنشاء طلب نقل أعضاء جديد
                </h3>
                
                <form onSubmit={handleSubmitNewOrder} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Target Group Link */}
                    <div className="md:col-span-2">
                      <label htmlFor="targetGroupLink" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        رابط المجموعة المستهدفة *
                      </label>
                      <input
                        type="url"
                        id="targetGroupLink"
                        name="targetGroupLink"
                        value={newOrderForm.targetGroupLink}
                        onChange={handleInputChange}
                        className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                          formErrors.targetGroupLink ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                        placeholder="https://t.me/example_group"
                      />
                      {formErrors.targetGroupLink && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{formErrors.targetGroupLink}</p>
                      )}
                    </div>

                    {/* Group Type */}
                    <div>
                      <label htmlFor="targetGroupType" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        نوع المجموعة
                      </label>
                      <select
                        id="targetGroupType"
                        name="targetGroupType"
                        value={newOrderForm.targetGroupType}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      >
                        <option value="PUBLIC">عامة</option>
                        <option value="PRIVATE">خاصة</option>
                      </select>
                    </div>

                    {/* Quantity */}
                    <div>
                      <label htmlFor="quantityRequested" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        عدد الأعضاء المطلوب *
                      </label>
                      <input
                        type="number"
                        id="quantityRequested"
                        name="quantityRequested"
                        value={newOrderForm.quantityRequested}
                        onChange={handleInputChange}
                        min="1"
                        className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                          formErrors.quantityRequested ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                        placeholder="500"
                      />
                      {formErrors.quantityRequested && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{formErrors.quantityRequested}</p>
                      )}
                    </div>

                    {/* Budget */}
                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        الميزانية *
                      </label>
                      <input
                        type="number"
                        id="budget"
                        name="budget"
                        value={newOrderForm.budget}
                        onChange={handleInputChange}
                        min="0"
                        step="0.01"
                        className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                          formErrors.budget ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                        placeholder="100"
                      />
                      {formErrors.budget && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{formErrors.budget}</p>
                      )}
                    </div>

                    {/* Currency */}
                    <div>
                      <label htmlFor="currency" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        العملة
                      </label>
                      <select
                        id="currency"
                        name="currency"
                        value={newOrderForm.currency}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      >
                        <option value="USDT">USDT</option>
                        <option value="REDOTPAY">RedotPay</option>
                        <option value="VODAFONE_CASH">Vodafone Cash</option>
                      </select>
                    </div>

                    {/* Notes */}
                    <div className="md:col-span-2">
                      <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        ملاحظات إضافية
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        value={newOrderForm.notes}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        placeholder="أي تفاصيل إضافية تود إضافتها..."
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors ${
                        isLoading ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      {isLoading ? 'جاري الإنشاء...' : 'إنشاء الطلب'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'my-orders' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
                  طلباتي ({orders.length})
                </h3>
                
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                            طلب #{order.id}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            <strong>المجموعة:</strong> {order.targetGroupLink}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            <strong>العدد المطلوب:</strong> {order.quantityRequested} عضو
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            <strong>الميزانية:</strong> {order.budget} {order.currency}
                          </p>
                          {order.notes && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                              <strong>ملاحظات:</strong> {order.notes}
                            </p>
                          )}
                          <p className="text-sm text-gray-500 dark:text-gray-500">
                            تاريخ الإنشاء: {formatDate(order.createdAt)}
                          </p>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                            {getStatusText(order.status)}
                          </span>
                          <div className="flex space-x-2 space-x-reverse">
                            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                              عرض التفاصيل
                            </button>
                            {order.status === 'PENDING_REVIEW' && (
                              <Link 
                                href={`/payment-proof?orderId=${order.id}`}
                                className="text-green-600 hover:text-green-800 text-sm font-medium"
                              >
                                رفع إثبات الدفع
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {orders.length === 0 && (
                    <div className="text-center py-12">
                      <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">لا توجد طلبات</h3>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">ابدأ بإنشاء طلبك الأول</p>
                      <div className="mt-6">
                        <button
                          onClick={() => setActiveTab('new-order')}
                          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                          إنشاء طلب جديد
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
