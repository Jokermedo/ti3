import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { updateSettingSchema } from '@/lib/validations';

// GET - Get all system settings
export const GET = requireAdmin(async (request: NextRequest, { user }: any) => {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const isPublic = searchParams.get('isPublic');

    const where: any = {};
    if (category) where.category = category;
    if (isPublic !== null) where.isPublic = isPublic === 'true';

    const settings = await db.setting.findMany({
      where,
      orderBy: { category: 'asc' }
    });

    return Response.json({ settings });

  } catch (error) {
    console.error('Get settings error:', error);
    return Response.json(
      { error: 'حدث خطأ في جلب الإعدادات' },
      { status: 500 }
    );
  }
});

// POST - Create or update setting
export const POST = requireAdmin(async (request: NextRequest, { user }: any) => {
  try {
    const body = await request.json();
    const { key, category, description, isPublic = false } = body;
    const { value } = updateSettingSchema.parse(body);

    const setting = await db.setting.upsert({
      where: { key },
      update: {
        value,
        description,
        isPublic,
        updatedBy: user.id,
        updatedAt: new Date()
      },
      create: {
        key,
        value,
        category: category || 'general',
        description,
        isPublic,
        updatedBy: user.id
      }
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: user.id,
        action: 'SETTING_UPDATED',
        entity: 'Setting',
        entityId: setting.id,
        newValues: { key, value, category, description, isPublic }
      }
    });

    return Response.json({
      setting,
      message: 'تم تحديث الإعداد بنجاح'
    });

  } catch (error: any) {
    console.error('Update setting error:', error);
    
    if (error.name === 'ZodError') {
      return Response.json(
        { error: 'بيانات غير صحيحة', details: error.errors },
        { status: 400 }
      );
    }

    return Response.json(
      { error: 'حدث خطأ في تحديث الإعداد' },
      { status: 500 }
    );
  }
});
