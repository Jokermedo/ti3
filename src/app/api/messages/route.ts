import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { createMessageSchema } from '@/lib/validations';

// GET - Get messages for operation or user
export const GET = requireAuth(async (request: NextRequest, { user }: any) => {
  try {
    const { searchParams } = new URL(request.url);
    const operationId = searchParams.get('operationId');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');

    const where: any = { userId: user.id };
    if (operationId) where.operationId = operationId;

    const messages = await db.message.findMany({
      where,
      orderBy: { createdAt: 'asc' },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        operation: {
          select: {
            id: true,
            sourceGroup: true,
            targetGroup: true,
            status: true
          }
        },
        replies: {
          orderBy: { createdAt: 'asc' },
          take: 5
        }
      }
    });

    const total = await db.message.count({ where });

    return Response.json({
      messages,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get messages error:', error);
    return Response.json(
      { error: 'حدث خطأ في جلب الرسائل' },
      { status: 500 }
    );
  }
});

// POST - Create new message (user message + AI response)
export const POST = requireAuth(async (request: NextRequest, { user }: any) => {
  try {
    const body = await request.json();
    const data = createMessageSchema.parse(body);

    // Verify operation belongs to user if operationId provided
    let operation = null;
    if (data.operationId) {
      operation = await db.aIOperation.findFirst({
        where: {
          id: data.operationId,
          userId: user.id
        }
      });

      if (!operation) {
        return Response.json(
          { error: 'العملية غير موجودة' },
          { status: 404 }
        );
      }
    }

    // Create user message
    const userMessage = await db.message.create({
      data: {
        ...data,
        userId: user.id,
        role: 'USER'
      }
    });

    // Generate AI response
    const aiResponse = await generateAIResponse(data.content, operation, user);
    
    const aiMessage = await db.message.create({
      data: {
        userId: user.id,
        operationId: data.operationId,
        role: 'AI_AGENT',
        content: aiResponse.content,
        metadata: aiResponse.metadata,
        parentId: data.parentId || userMessage.id
      }
    });

    return Response.json({
      userMessage,
      aiMessage,
      message: 'تم إرسال الرسالة بنجاح'
    });

  } catch (error: any) {
    console.error('Create message error:', error);
    
    if (error.name === 'ZodError') {
      return Response.json(
        { error: 'بيانات غير صحيحة', details: error.errors },
        { status: 400 }
      );
    }

    return Response.json(
      { error: 'حدث خطأ في إرسال الرسالة' },
      { status: 500 }
    );
  }
});

// AI Response Generator
async function generateAIResponse(userMessage: string, operation: any, user: any) {
  const lowerMessage = userMessage.toLowerCase();
  
  // Analyze user intent
  let response = '';
  let confidence = 95;
  let processingTime = Math.random() * 2 + 0.5;

  if (lowerMessage.includes('حالة') || lowerMessage.includes('status')) {
    if (operation) {
      response = `📊 **حالة العملية الحالية:**\n\n🎯 **المجموعة المصدر:** ${operation.sourceGroup}\n🎯 **المجموعة المستهدفة:** ${operation.targetGroup}\n📈 **التقدم:** ${operation.progress}%\n✅ **تم نقلهم:** ${operation.membersTransferred.toLocaleString()} عضو\n🎯 **معدل النجاح:** ${operation.successRate}%\n⏱️ **الوقت المقدر:** ${operation.estimatedCompletion}\n\n🤖 **حالة الذكاء الاصطناعي:** ${getAIStatusText(operation.status)}`;
    } else {
      response = `📊 **حالة حسابك:**\n\n👤 **المستوى:** ${user.aiLevel}\n💎 **الاشتراك:** ${user.subscription}\n🎯 **العمليات النشطة:** جاري التحقق...\n\nهل تريد إنشاء عملية نقل جديدة؟`;
    }
  } else if (lowerMessage.includes('سعر') || lowerMessage.includes('تكلفة') || lowerMessage.includes('price')) {
    response = `💰 **أسعار خدماتنا:**\n\n🚀 **النقل السريع:** $0.05 لكل عضو\n🎯 **التصفية الذكية:** $0.08 لكل عضو\n🥷 **الوضع الخفي:** $0.12 لكل عضو\n⭐ **الجودة المميزة:** $0.15 لكل عضو\n\n✨ **عروض خاصة:**\n- خصم 20% للطلبات أكثر من 10,000 عضو\n- خصم 35% للطلبات أكثر من 25,000 عضو\n\n💳 **طرق الدفع المتاحة:**\n- USDT (TRC20/ERC20)\n- RedotPay\n- Vodafone Cash`;
  } else if (lowerMessage.includes('كيف') || lowerMessage.includes('how')) {
    response = `🤖 **كيف أعمل:**\n\n1️⃣ **التحليل الذكي:** أحلل المجموعة المصدر لتحديد الأعضاء الأكثر نشاطاً\n2️⃣ **الاستراتيجية المثلى:** أختار أفضل طريقة للنقل حسب نوع المجموعة\n3️⃣ **التنفيذ الآمن:** أنقل الأعضاء بطريقة تحترم قوانين تيليجرام\n4️⃣ **المتابعة المستمرة:** أراقب العملية وأقدم تقارير مفصلة\n\n🎯 **معدل نجاحي:** 98.5%\n⚡ **السرعة:** حتى 10,000 عضو في الساعة\n🛡️ **الأمان:** حماية كاملة لحسابك`;
  } else if (lowerMessage.includes('مشكلة') || lowerMessage.includes('خطأ') || lowerMessage.includes('error')) {
    response = `🔧 **حل المشاكل:**\n\nأعتذر عن أي مشكلة! دعني أساعدك:\n\n🔍 **التشخيص الذكي:**\n- فحص حالة العملية\n- تحليل سجلات النشاط\n- فحص إعدادات المجموعة\n\n💡 **الحلول الشائعة:**\n- إعادة تشغيل العملية\n- تغيير الاستراتيجية\n- تحديث إعدادات المجموعة\n\n📞 **الدعم المباشر:** إذا استمرت المشكلة، سأحولك لخبير بشري`;
    confidence = 88;
  } else if (lowerMessage.includes('شكر') || lowerMessage.includes('thanks')) {
    response = `😊 **العفو! سعيد بخدمتك**\n\nأنا هنا دائماً لمساعدتك في:\n- إنشاء عمليات نقل جديدة\n- متابعة العمليات الحالية\n- الإجابة على استفساراتك\n- تحسين استراتيجيات النقل\n\n🚀 **هل تريد بدء عملية جديدة؟**`;
  } else {
    // General AI response
    response = `🤖 **مرحباً! أنا وكيلك الذكي**\n\nفهمت رسالتك: "${userMessage}"\n\n💡 **يمكنني مساعدتك في:**\n- إنشاء عمليات نقل متقدمة\n- تحليل المجموعات والأعضاء\n- تحسين استراتيجيات النقل\n- متابعة حالة العمليات\n- حل المشاكل التقنية\n\n❓ **أسئلة شائعة:**\n- "ما حالة عمليتي؟"\n- "كم تكلفة نقل 5000 عضو؟"\n- "كيف تعمل الخدمة؟"\n\nكيف يمكنني مساعدتك اليوم؟`;
    confidence = 85;
  }

  return {
    content: response,
    metadata: {
      confidence,
      processingTime,
      analysis: 'user_query_processed',
      intent: detectIntent(lowerMessage)
    }
  };
}

function getAIStatusText(status: string): string {
  const statusTexts = {
    'ANALYZING': 'يحلل البيانات 🔍',
    'PROCESSING': 'يعالج المعلومات ⚙️',
    'TRANSFERRING': 'ينقل الأعضاء 🚀',
    'COMPLETED': 'مكتمل بنجاح ✅',
    'PAUSED': 'متوقف مؤقتاً ⏸️',
    'FAILED': 'يحتاج مراجعة ❌',
    'OPTIMIZING': 'يحسن الأداء 🔧'
  };
  return statusTexts[status as keyof typeof statusTexts] || 'نشط 🟢';
}

function detectIntent(message: string): string {
  if (message.includes('حالة') || message.includes('status')) return 'status_inquiry';
  if (message.includes('سعر') || message.includes('price')) return 'pricing_inquiry';
  if (message.includes('كيف') || message.includes('how')) return 'how_it_works';
  if (message.includes('مشكلة') || message.includes('error')) return 'problem_report';
  if (message.includes('شكر') || message.includes('thanks')) return 'gratitude';
  return 'general_inquiry';
}
