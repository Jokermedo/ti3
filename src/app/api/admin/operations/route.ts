import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { updateOperationSchema, bulkOperationSchema } from '@/lib/validations';

// GET - Get all operations (admin view)
export const GET = requireAdmin(async (request: NextRequest, { user }: any) => {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const status = searchParams.get('status');
    const strategy = searchParams.get('strategy');
    const userId = searchParams.get('userId');
    const priority = searchParams.get('priority');

    const where: any = {};
    if (status) where.status = status;
    if (strategy) where.aiStrategy = strategy;
    if (userId) where.userId = userId;
    if (priority) where.priority = priority;

    const operations = await db.aIOperation.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            subscription: true,
            aiLevel: true
          }
        },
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
            files: true,
            auditLogs: true
          }
        }
      }
    });

    const total = await db.aIOperation.count({ where });

    // Get statistics
    const stats = await db.aIOperation.groupBy({
      by: ['status'],
      _count: {
        status: true
      }
    });

    return Response.json({
      operations,
      stats,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Admin get operations error:', error);
    return Response.json(
      { error: 'حدث خطأ في جلب العمليات' },
      { status: 500 }
    );
  }
});

// POST - Bulk operations management
export const POST = requireAdmin(async (request: NextRequest, { user }: any) => {
  try {
    const body = await request.json();
    const { operationIds, action, notes } = bulkOperationSchema.parse(body);

    const updates: any = { updatedAt: new Date() };
    let auditAction = '';

    switch (action) {
      case 'pause':
        updates.status = 'PAUSED';
        auditAction = 'BULK_OPERATIONS_PAUSED';
        break;
      case 'resume':
        updates.status = 'PROCESSING';
        auditAction = 'BULK_OPERATIONS_RESUMED';
        break;
      case 'cancel':
        updates.status = 'FAILED';
        updates.notes = notes || 'تم الإلغاء من قبل الإدارة';
        auditAction = 'BULK_OPERATIONS_CANCELLED';
        break;
      case 'priority_high':
        updates.priority = 'HIGH';
        auditAction = 'BULK_OPERATIONS_PRIORITY_HIGH';
        break;
      case 'priority_low':
        updates.priority = 'LOW';
        auditAction = 'BULK_OPERATIONS_PRIORITY_LOW';
        break;
    }

    if (notes && action !== 'cancel') {
      updates.notes = notes;
    }

    // Update operations
    const result = await db.aIOperation.updateMany({
      where: {
        id: { in: operationIds }
      },
      data: updates
    });

    // Create audit logs for each operation
    const auditLogs = operationIds.map(operationId => ({
      userId: user.id,
      operationId,
      action: auditAction,
      entity: 'AIOperation',
      entityId: operationId,
      newValues: updates,
      metadata: { bulkAction: true, totalAffected: result.count }
    }));

    await db.auditLog.createMany({
      data: auditLogs
    });

    return Response.json({
      message: `تم تحديث ${result.count} عملية بنجاح`,
      updated: result.count
    });

  } catch (error: any) {
    console.error('Bulk operations error:', error);
    
    if (error.name === 'ZodError') {
      return Response.json(
        { error: 'بيانات غير صحيحة', details: error.errors },
        { status: 400 }
      );
    }

    return Response.json(
      { error: 'حدث خطأ في تحديث العمليات' },
      { status: 500 }
    );
  }
});
