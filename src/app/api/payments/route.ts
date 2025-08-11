import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { createPaymentSchema } from '@/lib/validations';

// GET - Get user payments
export const GET = requireAuth(async (request: NextRequest, { user }: any) => {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');
    const method = searchParams.get('method');

    const where: any = { userId: user.id };
    if (status) where.status = status;
    if (method) where.method = method;

    const payments = await db.payment.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        operation: {
          select: {
            id: true,
            sourceGroup: true,
            targetGroup: true,
            membersTarget: true,
            aiStrategy: true,
            status: true
          }
        },
        files: {
          select: {
            id: true,
            filename: true,
            url: true,
            category: true
          }
        }
      }
    });

    const total = await db.payment.count({ where });

    return Response.json({
      payments,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get payments error:', error);
    return Response.json(
      { error: 'حدث خطأ في جلب المدفوعات' },
      { status: 500 }
    );
  }
});

// POST - Create new payment
export const POST = requireAuth(async (request: NextRequest, { user }: any) => {
  try {
    const body = await request.json();
    const data = createPaymentSchema.parse(body);

    // Verify operation belongs to user if operationId provided
    if (data.operationId) {
      const operation = await db.aIOperation.findFirst({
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

    const payment = await db.payment.create({
      data: {
        ...data,
        userId: user.id,
        status: 'PENDING'
      },
      include: {
        operation: {
          select: {
            id: true,
            sourceGroup: true,
            targetGroup: true,
            aiStrategy: true
          }
        }
      }
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: user.id,
        action: 'PAYMENT_CREATED',
        entity: 'Payment',
        entityId: payment.id,
        newValues: data
      }
    });

    // Send notification to admins
    await db.notification.create({
      data: {
        title: 'دفعة جديدة',
        message: `دفعة جديدة بقيمة ${payment.amount} ${payment.currency} من ${user.name}`,
        type: 'PAYMENT_RECEIVED',
        data: {
          paymentId: payment.id,
          userId: user.id,
          amount: payment.amount,
          method: payment.method
        }
      }
    });

    return Response.json({
      payment,
      message: 'تم إنشاء الدفعة بنجاح. سيتم مراجعتها قريباً'
    });

  } catch (error: any) {
    console.error('Create payment error:', error);
    
    if (error.name === 'ZodError') {
      return Response.json(
        { error: 'بيانات غير صحيحة', details: error.errors },
        { status: 400 }
      );
    }

    return Response.json(
      { error: 'حدث خطأ في إنشاء الدفعة' },
      { status: 500 }
    );
  }
});
