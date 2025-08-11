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
      <div className="relative z-10">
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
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
          </div>
        </div>
      </div>
    </div>
  );
}
