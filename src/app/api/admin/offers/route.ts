import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { createOfferSchema } from '@/lib/validations';

// GET - Get all offers
export const GET = requireAdmin(async (request: NextRequest, { user }: any) => {
  try {
    const { searchParams } = new URL(request.url);
    const isActive = searchParams.get('isActive');
    const strategy = searchParams.get('strategy');

    const where: any = {};
    if (isActive !== null) where.isActive = isActive === 'true';
    if (strategy) where.strategy = strategy;

    const offers = await db.offer.findMany({
      where,
      orderBy: { createdAt: 'desc' }
    });

    return Response.json({ offers });

  } catch (error) {
    console.error('Get offers error:', error);
    return Response.json(
      { error: 'حدث خطأ في جلب العروض' },
      { status: 500 }
    );
  }
});

// POST - Create new offer
export const POST = requireAdmin(async (request: NextRequest, { user }: any) => {
  try {
    const body = await request.json();
    const data = createOfferSchema.parse(body);

    const offer = await db.offer.create({
      data: {
        ...data,
        validFrom: data.validFrom ? new Date(data.validFrom) : new Date(),
        validUntil: data.validUntil ? new Date(data.validUntil) : null
      }
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: user.id,
        action: 'OFFER_CREATED',
        entity: 'Offer',
        entityId: offer.id,
        newValues: data
      }
    });

    return Response.json({
      offer,
      message: 'تم إنشاء العرض بنجاح'
    });

  } catch (error: any) {
    console.error('Create offer error:', error);
    
    if (error.name === 'ZodError') {
      return Response.json(
        { error: 'بيانات غير صحيحة', details: error.errors },
        { status: 400 }
      );
    }

    return Response.json(
      { error: 'حدث خطأ في إنشاء العرض' },
      { status: 500 }
    );
  }
});
