import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { hashPassword, generateToken } from '@/lib/auth';
import { registerSchema } from '@/lib/validations';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password } = registerSchema.parse(body);

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return Response.json(
        { error: 'المستخدم موجود بالفعل' },
        { status: 400 }
      );
    }

    // Hash password and create user
    const hashedPassword = await hashPassword(password);
    const user = await db.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        subscription: 'Free',
        aiLevel: 'Basic'
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        subscription: true,
        aiLevel: true
      }
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: user.id,
        action: 'USER_REGISTERED',
        entity: 'User',
        entityId: user.id,
        newValues: { email, name }
      }
    });

    // Generate token
    const token = generateToken(user.id);

    return Response.json({
      user,
      token,
      message: 'تم إنشاء الحساب بنجاح'
    });

  } catch (error: any) {
    console.error('Registration error:', error);
    
    if (error.name === 'ZodError') {
      return Response.json(
        { error: 'بيانات غير صحيحة', details: error.errors },
        { status: 400 }
      );
    }

    return Response.json(
      { error: 'حدث خطأ في الخادم' },
      { status: 500 }
    );
  }
}
