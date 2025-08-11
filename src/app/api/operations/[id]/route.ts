import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { updateOperationSchema } from '@/lib/validations';

// GET - Get specific operation
export const GET = requireAuth(async (request: NextRequest, { user }: any, { params }: any) => {
  try {
    const { id } = params;

    const operation = await db.aIOperation.findFirst({
      where: {
        id,
        userId: user.id
      },
      include: {
        payments: {
          orderBy: { createdAt: 'desc' }
        },
        messages: {
          orderBy: { createdAt: 'asc' },
          take: 50
        },
        files: {
          orderBy: { uploadedAt: 'desc' }
        },
        auditLogs: {
          orderBy: { createdAt: 'desc' },
          take: 20
        }
      }
    });

    if (!operation) {
      return Response.json(
        { error: 'العملية غير موجودة' },
        { status: 404 }
      );
    }

    return Response.json({ operation });

  } catch (error) {
    console.error('Get operation error:', error);
    return Response.json(
      { error: 'حدث خطأ في جلب العملية' },
      { status: 500 }
    );
  }
});

// PUT - Update operation (admin only for status updates)
export const PUT = requireAuth(async (request: NextRequest, { user }: any, { params }: any) => {
  try {
    const { id } = params;
    const body = await request.json();
    const data = updateOperationSchema.parse(body);

    // Check if operation exists and belongs to user
    const existingOperation = await db.aIOperation.findFirst({
      where: {
        id,
        userId: user.id
      }
    });

    if (!existingOperation) {
      return Response.json(
        { error: 'العملية غير موجودة' },
        { status: 404 }
      );
    }

    // Only allow certain updates for regular users
    const allowedUpdates: any = {};
    if (data.notes !== undefined) allowedUpdates.notes = data.notes;

    // Admin can update more fields
    if (['ADMIN', 'SUPER_ADMIN'].includes(user.role)) {
      if (data.status !== undefined) allowedUpdates.status = data.status;
      if (data.progress !== undefined) allowedUpdates.progress = data.progress;
      if (data.membersTransferred !== undefined) allowedUpdates.membersTransferred = data.membersTransferred;
      if (data.successRate !== undefined) allowedUpdates.successRate = data.successRate;
      if (data.aiConfidence !== undefined) allowedUpdates.aiConfidence = data.aiConfidence;
      if (data.estimatedCompletion !== undefined) allowedUpdates.estimatedCompletion = data.estimatedCompletion;
    }

    const operation = await db.aIOperation.update({
      where: { id },
      data: {
        ...allowedUpdates,
        updatedAt: new Date()
      },
      include: {
        payments: true,
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 10
        }
      }
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: user.id,
        operationId: operation.id,
        action: 'OPERATION_UPDATED',
        entity: 'AIOperation',
        entityId: operation.id,
        oldValues: existingOperation,
        newValues: allowedUpdates
      }
    });

    // Send AI update message if status changed
    if (data.status && data.status !== existingOperation.status) {
      await db.message.create({
        data: {
          userId: user.id,
          operationId: operation.id,
          role: 'AI_AGENT',
          content: getStatusUpdateMessage(data.status, operation),
          metadata: {
            confidence: operation.aiConfidence,
            processingTime: 0.3,
            analysis: 'status_update'
          }
        }
      });
    }

    return Response.json({
      operation,
      message: 'تم تحديث العملية بنجاح'
    });

  } catch (error: any) {
    console.error('Update operation error:', error);
    
    if (error.name === 'ZodError') {
      return Response.json(
        { error: 'بيانات غير صحيحة', details: error.errors },
        { status: 400 }
      );
    }

    return Response.json(
      { error: 'حدث خطأ في تحديث العملية' },
      { status: 500 }
    );
  }
});

// DELETE - Cancel operation
export const DELETE = requireAuth(async (request: NextRequest, { user }: any, { params }: any) => {
  try {
    const { id } = params;

    const operation = await db.aIOperation.findFirst({
      where: {
        id,
        userId: user.id
      }
    });

    if (!operation) {
      return Response.json(
        { error: 'العملية غير موجودة' },
        { status: 404 }
      );
    }

    // Only allow cancellation if not completed
    if (operation.status === 'COMPLETED') {
      return Response.json(
        { error: 'لا يمكن إلغاء عملية مكتملة' },
        { status: 400 }
      );
    }

    await db.aIOperation.update({
      where: { id },
      data: {
        status: 'FAILED',
        notes: 'تم إلغاء العملية بواسطة المستخدم'
      }
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: user.id,
        operationId: operation.id,
        action: 'OPERATION_CANCELLED',
        entity: 'AIOperation',
        entityId: operation.id,
        oldValues: { status: operation.status },
        newValues: { status: 'FAILED' }
      }
    });

    return Response.json({
      message: 'تم إلغاء العملية بنجاح'
    });

  } catch (error) {
    console.error('Cancel operation error:', error);
    return Response.json(
      { error: 'حدث خطأ في إلغاء العملية' },
      { status: 500 }
    );
  }
});

function getStatusUpdateMessage(status: string, operation: any): string {
  const messages = {
    'ANALYZING': `🔍 **تحليل المجموعات**\n\nأقوم حالياً بتحليل المجموعة المصدر "${operation.sourceGroup}" لتحديد أفضل الأعضاء للنقل.\n\n📊 **التقدم:** ${operation.progress}%\n🎯 **معدل الثقة:** ${operation.aiConfidence}%`,
    
    'PROCESSING': `⚙️ **معالجة البيانات**\n\nتم تحليل المجموعة بنجاح! أقوم الآن بمعالجة قائمة الأعضاء وإعداد استراتيجية النقل.\n\n📈 **الأعضاء المحددين:** ${operation.membersTransferred.toLocaleString()}\n⏱️ **الوقت المتبقي:** ${operation.estimatedCompletion}`,
    
    'TRANSFERRING': `🚀 **جاري النقل**\n\nبدأت عملية النقل! أقوم بدعوة الأعضاء إلى المجموعة المستهدفة "${operation.targetGroup}".\n\n✅ **تم نقلهم:** ${operation.membersTransferred.toLocaleString()} عضو\n📊 **معدل النجاح:** ${operation.successRate}%`,
    
    'COMPLETED': `🎉 **اكتملت العملية بنجاح!**\n\nتم نقل ${operation.membersTransferred.toLocaleString()} عضو بنجاح إلى "${operation.targetGroup}".\n\n📈 **معدل النجاح النهائي:** ${operation.successRate}%\n⭐ **تقييم الجودة:** ممتاز`,
    
    'PAUSED': `⏸️ **تم إيقاف العملية مؤقتاً**\n\nتم إيقاف العملية مؤقتاً. يمكنك استئنافها في أي وقت.\n\n📊 **التقدم الحالي:** ${operation.progress}%\n✅ **تم نقلهم حتى الآن:** ${operation.membersTransferred.toLocaleString()} عضو`,
    
    'FAILED': `❌ **فشلت العملية**\n\nعذراً، حدث خطأ في العملية. سيتم مراجعة المشكلة وإعادة المحاولة.\n\n📞 **للمساعدة:** يرجى التواصل مع الدعم الفني`,
    
    'OPTIMIZING': `🔧 **تحسين الأداء**\n\nأقوم بتحسين استراتيجية النقل لضمان أفضل النتائج.\n\n🎯 **معدل الثقة المحدث:** ${operation.aiConfidence}%\n⚡ **سرعة النقل:** محسنة`
  };

  return messages[status as keyof typeof messages] || `تم تحديث حالة العملية إلى: ${status}`;
}
