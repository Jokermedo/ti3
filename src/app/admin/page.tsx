'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface AIOperation {
  id: string;
  userId: string;
  user: {
    name: string;
    email: string;
    subscription: string;
    aiLevel: string;
  };
  sourceGroup: string;
  targetGroup: string;
  membersTarget: number;
  membersTransferred: number;
  aiStrategy: string;
  status: string;
  progress: number;
  successRate: number;
  aiConfidence: number;
  priority: string;
  createdAt: string;
  payments: any[];
}

interface AdminStats {
  totalOperations: number;
  activeOperations: number;
  completedOperations: number;
  totalRevenue: number;
  totalMembers: number;
  avgSuccessRate: number;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'operations' | 'payments' | 'offers' | 'settings' | 'analytics'>('overview');
  const [operations, setOperations] = useState<AIOperation[]>([]);
  const [stats, setStats] = useState<AdminStats>({
    totalOperations: 0,
    activeOperations: 0,
    completedOperations: 0,
    totalRevenue: 0,
    totalMembers: 0,
    avgSuccessRate: 0
  });
  const [loading, setLoading] = useState(true);

  // Mock data for demo
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStats({
        totalOperations: 1247,
        activeOperations: 23,
        completedOperations: 1189,
        totalRevenue: 89750,
        totalMembers: 2847392,
        avgSuccessRate: 98.7
      });

      setOperations([
        {
          id: '1',
          userId: 'user1',
          user: {
            name: 'أحمد محمد',
            email: 'ahmed@example.com',
            subscription: 'Premium',
            aiLevel: 'Advanced'
          },
          sourceGroup: '@tech_community_ar',
          targetGroup: '@my_premium_tech',
          membersTarget: 5000,
          membersTransferred: 4850,
          aiStrategy: 'PREMIUM_QUALITY',
          status: 'TRANSFERRING',
          progress: 97,
          successRate: 99.2,
          aiConfidence: 98,
          priority: 'HIGH',
          createdAt: '2024-01-15T10:30:00Z',
          payments: [{ amount: 750, status: 'COMPLETED' }]
        },
        {
          id: '2',
          userId: 'user2',
          user: {
            name: 'فاطمة علي',
            email: 'fatima@example.com',
            subscription: 'Basic',
            aiLevel: 'Standard'
          },
          sourceGroup: '@business_network',
          targetGroup: '@startup_hub',
          membersTarget: 2500,
          membersTransferred: 2500,
          aiStrategy: 'SMART_FILTER',
          status: 'COMPLETED',
          progress: 100,
          successRate: 98.8,
          aiConfidence: 96,
          priority: 'MEDIUM',
          createdAt: '2024-01-14T15:20:00Z',
          payments: [{ amount: 200, status: 'COMPLETED' }]
        }
      ]);
      
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'text-green-400';
      case 'TRANSFERRING': return 'text-blue-400';
      case 'PROCESSING': return 'text-yellow-400';
      case 'ANALYZING': return 'text-purple-400';
      case 'FAILED': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getStrategyName = (strategy: string) => {
    const names = {
      'SMART_FILTER': 'التصفية الذكية',
      'RAPID_TRANSFER': 'النقل السريع',
      'STEALTH_MODE': 'الوضع الخفي',
      'PREMIUM_QUALITY': 'الجودة المميزة',
      'BULK_TRANSFER': 'النقل المجمع',
      'TARGETED_TRANSFER': 'النقل المستهدف'
    };
    return names[strategy as keyof typeof names] || strategy;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-cyan-400 mx-auto mb-4"></div>
          <p className="text-white text-lg">جاري تحميل لوحة الإدارة...</p>
        </div>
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
                  <h1 className="text-2xl font-bold text-white">لوحة إدارة TelegramAI Pro</h1>
                  <p className="text-gray-300 text-sm">نظام إدارة متقدم للذكاء الاصطناعي</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                  🟢 النظام نشط
                </div>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  العودة للموقع
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex space-x-1 space-x-reverse bg-black/20 backdrop-blur-lg rounded-xl p-1">
            {[
              { id: 'overview', label: 'نظرة عامة', icon: '📊' },
              { id: 'operations', label: 'العمليات الذكية', icon: '🤖' },
              { id: 'payments', label: 'المدفوعات', icon: '💳' },
              { id: 'offers', label: 'العروض والأسعار', icon: '🎯' },
              { id: 'settings', label: 'الإعدادات', icon: '⚙️' },
              { id: 'analytics', label: 'التحليلات', icon: '📈' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 space-x-reverse px-6 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{tab.icon}</span>
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 backdrop-blur-lg rounded-xl p-6 border border-cyan-500/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-cyan-300 text-sm font-medium">إجمالي العمليات</p>
                      <p className="text-3xl font-bold text-white">{stats.totalOperations.toLocaleString()}</p>
                    </div>
                    <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">🚀</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    <span className="text-green-400">↗ +12%</span>
                    <span className="text-gray-300 mr-2">من الشهر الماضي</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-500/20 to-emerald-600/20 backdrop-blur-lg rounded-xl p-6 border border-green-500/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">العمليات النشطة</p>
                      <p className="text-3xl font-bold text-white">{stats.activeOperations}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">⚡</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    <span className="text-green-400">🟢 نشطة الآن</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-500/20 to-pink-600/20 backdrop-blur-lg rounded-xl p-6 border border-purple-500/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">إجمالي الإيرادات</p>
                      <p className="text-3xl font-bold text-white">${stats.totalRevenue.toLocaleString()}</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">💰</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    <span className="text-green-400">↗ +28%</span>
                    <span className="text-gray-300 mr-2">نمو شهري</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-500/20 to-red-600/20 backdrop-blur-lg rounded-xl p-6 border border-orange-500/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-300 text-sm font-medium">الأعضاء المنقولون</p>
                      <p className="text-3xl font-bold text-white">{stats.totalMembers.toLocaleString()}</p>
                    </div>
                    <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">👥</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    <span className="text-green-400">↗ +15%</span>
                    <span className="text-gray-300 mr-2">هذا الأسبوع</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-500/20 to-orange-600/20 backdrop-blur-lg rounded-xl p-6 border border-yellow-500/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-yellow-300 text-sm font-medium">معدل النجاح</p>
                      <p className="text-3xl font-bold text-white">{stats.avgSuccessRate}%</p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">🎯</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    <span className="text-green-400">⭐ ممتاز</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-indigo-500/20 to-purple-600/20 backdrop-blur-lg rounded-xl p-6 border border-indigo-500/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-indigo-300 text-sm font-medium">العمليات المكتملة</p>
                      <p className="text-3xl font-bold text-white">{stats.completedOperations}</p>
                    </div>
                    <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">✅</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    <span className="text-green-400">95.3% معدل الإكمال</span>
                  </div>
                </div>
              </div>

              {/* Recent Operations */}
              <div className="bg-black/20 backdrop-blur-lg rounded-xl border border-white/10">
                <div className="p-6 border-b border-white/10">
                  <h2 className="text-xl font-bold text-white flex items-center">
                    <span className="ml-2">🤖</span>
                    العمليات الحديثة
                  </h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {operations.slice(0, 5).map((operation) => (
                      <div key={operation.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                        <div className="flex items-center space-x-4 space-x-reverse">
                          <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">AI</span>
                          </div>
                          <div>
                            <p className="text-white font-medium">{operation.user.name}</p>
                            <p className="text-gray-400 text-sm">{operation.sourceGroup} → {operation.targetGroup}</p>
                          </div>
                        </div>
                        <div className="text-left">
                          <p className={`font-medium ${getStatusColor(operation.status)}`}>
                            {operation.status}
                          </p>
                          <p className="text-gray-400 text-sm">{operation.progress}% مكتمل</p>
                        </div>
                        <div className="text-left">
                          <p className="text-white font-medium">{operation.membersTransferred.toLocaleString()}</p>
                          <p className="text-gray-400 text-sm">من {operation.membersTarget.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'operations' && (
            <div className="bg-black/20 backdrop-blur-lg rounded-xl border border-white/10">
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white flex items-center">
                    <span className="ml-2">🤖</span>
                    إدارة العمليات الذكية
                  </h2>
                  <div className="flex space-x-2 space-x-reverse">
                    <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors">
                      تشغيل جميع العمليات
                    </button>
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition-colors">
                      إيقاف مؤقت
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-gray-300 text-sm border-b border-white/10">
                        <th className="text-right py-3">المستخدم</th>
                        <th className="text-right py-3">المجموعات</th>
                        <th className="text-right py-3">الاستراتيجية</th>
                        <th className="text-right py-3">التقدم</th>
                        <th className="text-right py-3">الحالة</th>
                        <th className="text-right py-3">الإجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {operations.map((operation) => (
                        <tr key={operation.id} className="border-b border-white/5 hover:bg-white/5">
                          <td className="py-4">
                            <div>
                              <p className="text-white font-medium">{operation.user.name}</p>
                              <p className="text-gray-400 text-sm">{operation.user.subscription}</p>
                            </div>
                          </td>
                          <td className="py-4">
                            <div>
                              <p className="text-white text-sm">{operation.sourceGroup}</p>
                              <p className="text-gray-400 text-xs">→ {operation.targetGroup}</p>
                            </div>
                          </td>
                          <td className="py-4">
                            <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-sm">
                              {getStrategyName(operation.aiStrategy)}
                            </span>
                          </td>
                          <td className="py-4">
                            <div className="w-24">
                              <div className="bg-gray-700 rounded-full h-2">
                                <div 
                                  className="bg-gradient-to-r from-cyan-400 to-purple-600 h-2 rounded-full"
                                  style={{ width: `${operation.progress}%` }}
                                ></div>
                              </div>
                              <p className="text-white text-sm mt-1">{operation.progress}%</p>
                            </div>
                          </td>
                          <td className="py-4">
                            <span className={`font-medium ${getStatusColor(operation.status)}`}>
                              {operation.status}
                            </span>
                          </td>
                          <td className="py-4">
                            <div className="flex space-x-2 space-x-reverse">
                              <button className="text-cyan-400 hover:text-cyan-300 text-sm">عرض</button>
                              <button className="text-yellow-400 hover:text-yellow-300 text-sm">تحرير</button>
                              <button className="text-red-400 hover:text-red-300 text-sm">إيقاف</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'offers' && (
            <div className="bg-black/20 backdrop-blur-lg rounded-xl border border-white/10">
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white flex items-center">
                    <span className="ml-2">🎯</span>
                    إدارة العروض والأسعار
                  </h2>
                  <button className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all">
                    إضافة عرض جديد
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      title: 'النقل السريع',
                      strategy: 'RAPID_TRANSFER',
                      basePrice: 0.05,
                      discountPrice: 0.04,
                      features: ['سرعة عالية', 'معدل نجاح 95%', 'دعم 24/7'],
                      isActive: true
                    },
                    {
                      title: 'التصفية الذكية',
                      strategy: 'SMART_FILTER',
                      basePrice: 0.08,
                      discountPrice: null,
                      features: ['تصفية ذكية', 'معدل نجاح 98%', 'جودة عالية'],
                      isActive: true
                    },
                    {
                      title: 'الجودة المميزة',
                      strategy: 'PREMIUM_QUALITY',
                      basePrice: 0.15,
                      discountPrice: 0.12,
                      features: ['أعلى جودة', 'معدل نجاح 99%', 'ضمان كامل'],
                      isActive: true
                    }
                  ].map((offer, index) => (
                    <div key={index} className="bg-gradient-to-br from-white/10 to-white/5 rounded-xl p-6 border border-white/20">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-white font-bold text-lg">{offer.title}</h3>
                        <span className={`px-2 py-1 rounded text-sm ${offer.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                          {offer.isActive ? 'نشط' : 'متوقف'}
                        </span>
                      </div>
                      
                      <div className="mb-4">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          {offer.discountPrice ? (
                            <>
                              <span className="text-2xl font-bold text-green-400">${offer.discountPrice}</span>
                              <span className="text-gray-400 line-through">${offer.basePrice}</span>
                            </>
                          ) : (
                            <span className="text-2xl font-bold text-white">${offer.basePrice}</span>
                          )}
                          <span className="text-gray-400 text-sm">لكل عضو</span>
                        </div>
                      </div>

                      <div className="space-y-2 mb-6">
                        {offer.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2 space-x-reverse text-gray-300 text-sm">
                            <span className="text-green-400">✓</span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex space-x-2 space-x-reverse">
                        <button className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-lg transition-colors">
                          تحرير
                        </button>
                        <button className="px-4 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg transition-colors">
                          {offer.isActive ? 'إيقاف' : 'تفعيل'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Other tabs content would go here */}
        </div>
      </div>
    </div>
  );
}
            <div className="flex items-center space-x-4 space-x-reverse">
              <Link href="/" className="flex items-center space-x-2 space-x-reverse">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  لوحة الإدارة
                </span>
              </Link>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                مرحباً، المدير العام
              </div>
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                تسجيل الخروج
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">إجمالي الطلبات</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalOrders}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">طلبات معلقة</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.pendingOrders}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">قيد التنفيذ</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.inProgressOrders}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">الإيرادات الشهرية</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">${stats.monthlyRevenue}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8 space-x-reverse px-6">
              {[
                { id: 'overview', label: 'نظرة عامة' },
                { id: 'orders', label: 'الطلبات' },
                { id: 'payments', label: 'المدفوعات' },
                { id: 'settings', label: 'الإعدادات' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
                  ملخص الأداء
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <h4 className="text-md font-medium text-gray-900 dark:text-white mb-4">
                      الطلبات الحديثة
                    </h4>
                    <div className="space-y-3">
                      {orders.slice(0, 3).map((order) => (
                        <div key={order.id} className="flex justify-between items-center">
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {order.userName}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {order.quantityRequested} عضو - {order.budget} {order.currency}
                            </p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                            {getStatusText(order.status)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <h4 className="text-md font-medium text-gray-900 dark:text-white mb-4">
                      إحصائيات سريعة
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">معدل الإكمال</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">87%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">متوسط قيمة الطلب</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">$100</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">إجمالي الإيرادات</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">$15,600</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
                  إدارة الطلبات ({orders.length})
                </h3>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                          العميل
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                          التفاصيل
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                          الحالة
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                          الإجراءات
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900 dark:text-white">
                                {order.userName}
                              </div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">
                                {order.userEmail}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900 dark:text-white">
                              {order.quantityRequested} عضو
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {order.budget} {order.currency}
                            </div>
                            <div className="text-xs text-gray-400 dark:text-gray-500">
                              {formatDate(order.createdAt)}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                              {getStatusText(order.status)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 ml-4">
                              عرض
                            </button>
                            <button className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">
                              تحديث
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'payments' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
                  إدارة المدفوعات
                </h3>
                <div className="text-center py-12">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">لا توجد مدفوعات معلقة</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">جميع المدفوعات تم التحقق منها</p>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
                  إعدادات النظام
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                    <h4 className="text-md font-medium text-gray-900 dark:text-white mb-4">
                      الأسعار الافتراضية
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          سعر العضو الواحد (USDT)
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          defaultValue="0.20"
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-600 dark:text-white"
                        />
                      </div>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        حفظ الإعدادات
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
