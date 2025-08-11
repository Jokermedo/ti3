import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { createOperationSchema } from '@/lib/validations';

// GET - Get user operations
export const GET = requireAuth(async (request: NextRequest, { user }: any) => {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');
    const strategy = searchParams.get('strategy');

    const where: any = { userId: user.id };
    if (status) where.status = status;
    if (strategy) where.aiStrategy = strategy;

    const operations = await db.aIOperation.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        payments: {
          select: {
            id: true,
            amount: true,
            currency: true,
            status: true,
            method: true
          }
        },
        _count: {
          select: {
            messages: true,
            files: true
          }
        }
      }
    });

    const total = await db.aIOperation.count({ where });

    return Response.json({
      operations,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get operations error:', error);
    return Response.json(
      { error: 'حدث خطأ في جلب العمليات' },
      { status: 500 }
    );
  }
});

// POST - Create new operation
export const POST = requireAuth(async (request: NextRequest, { user }: any) => {
  try {
    const body = await request.json();
    const data = createOperationSchema.parse(body);

    // Calculate AI confidence based on strategy and target
    const aiConfidence = calculateAIConfidence(data.aiStrategy, data.membersTarget);
    
    // Estimate completion time
    const estimatedCompletion = calculateEstimatedTime(data.aiStrategy, data.membersTarget);

    const operation = await db.aIOperation.create({
      data: {
        ...data,
        userId: user.id,
        aiConfidence,
        estimatedCompletion,
        status: 'ANALYZING'
      },
      include: {
        payments: true,
        _count: {
          select: {
            messages: true,
            files: true
          }
        }
      }
    });

    // Create initial AI message
    await db.message.create({
      data: {
        userId: user.id,
        operationId: operation.id,
        role: 'AI_AGENT',
        content: `🤖 مرحباً! تم إنشاء عملية نقل جديدة بنجاح.\n\n📊 **تفاصيل العملية:**\n- المجموعة المصدر: ${data.sourceGroup}\n- المجموعة المستهدفة: ${data.targetGroup}\n- عدد الأعضاء المطلوب: ${data.membersTarget.toLocaleString()}\n- الاستراتيجية: ${getStrategyName(data.aiStrategy)}\n\n⚡ **حالة الذكاء الاصطناعي:** يحلل المجموعات...\n🎯 **معدل الثقة:** ${aiConfidence}%\n⏱️ **الوقت المقدر:** ${estimatedCompletion}\n\nسأبدأ الآن بتحليل المجموعات وإعداد استراتيجية النقل المثلى.`,
        metadata: {
          confidence: aiConfidence,
          processingTime: 0.5,
          analysis: 'operation_created'
        }
      }
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: user.id,
        operationId: operation.id,
        action: 'OPERATION_CREATED',
        entity: 'AIOperation',
        entityId: operation.id,
        newValues: data
      }
    });

    return Response.json({
      operation,
      message: 'تم إنشاء العملية بنجاح'
    });

  } catch (error: any) {
    console.error('Create operation error:', error);
    
    if (error.name === 'ZodError') {
      return Response.json(
        { error: 'بيانات غير صحيحة', details: error.errors },
        { status: 400 }
      );
    }

    return Response.json(
      { error: 'حدث خطأ في إنشاء العملية' },
      { status: 500 }
    );
  }
});

// Helper functions
function calculateAIConfidence(strategy: string, membersTarget: number): number {
  let baseConfidence = 85;
  
  // Strategy adjustments
  switch (strategy) {
    case 'PREMIUM_QUALITY':
      baseConfidence = 98;
      break;
    case 'SMART_FILTER':
      baseConfidence = 95;
      break;
    case 'STEALTH_MODE':
      baseConfidence = 92;
      break;
    case 'RAPID_TRANSFER':
      baseConfidence = 88;
      break;
    case 'BULK_TRANSFER':
      baseConfidence = 85;
      break;
    case 'TARGETED_TRANSFER':
      baseConfidence = 90;
      break;
  }

  // Size adjustments
  if (membersTarget > 10000) baseConfidence -= 5;
  if (membersTarget > 25000) baseConfidence -= 5;
  if (membersTarget < 100) baseConfidence += 3;

  return Math.max(75, Math.min(99, baseConfidence));
}

function calculateEstimatedTime(strategy: string, membersTarget: number): string {
  let baseMinutes = 30;
  
  // Strategy time multipliers
  const multipliers = {
    'RAPID_TRANSFER': 0.5,
    'BULK_TRANSFER': 0.7,
    'SMART_FILTER': 1.2,
    'STEALTH_MODE': 1.8,
    'PREMIUM_QUALITY': 2.0,
    'TARGETED_TRANSFER': 1.5
  };

  baseMinutes *= multipliers[strategy as keyof typeof multipliers] || 1;
  baseMinutes += (membersTarget / 1000) * 2; // 2 minutes per 1000 members

  if (baseMinutes < 60) {
    return `${Math.round(baseMinutes)} دقيقة`;
  } else if (baseMinutes < 1440) {
    const hours = Math.round(baseMinutes / 60);
    return `${hours} ساعة`;
  } else {
    const days = Math.round(baseMinutes / 1440);
    return `${days} يوم`;
  }
}

function getStrategyName(strategy: string): string {
  const names = {
    'SMART_FILTER': 'التصفية الذكية',
    'RAPID_TRANSFER': 'النقل السريع',
    'STEALTH_MODE': 'الوضع الخفي',
    'PREMIUM_QUALITY': 'الجودة المميزة',
    'BULK_TRANSFER': 'النقل المجمع',
    'TARGETED_TRANSFER': 'النقل المستهدف'
  };
  return names[strategy as keyof typeof names] || strategy;
}
