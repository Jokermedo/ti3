import { z } from 'zod';

// Auth Schemas
export const registerSchema = z.object({
  name: z.string().min(2, 'الاسم يجب أن يكون على الأقل حرفين'),
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  password: z.string().min(8, 'كلمة المرور يجب أن تكون على الأقل 8 أحرف')
});

export const loginSchema = z.object({
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  password: z.string().min(1, 'كلمة المرور مطلوبة')
});

// AI Operation Schemas
export const createOperationSchema = z.object({
  sourceGroup: z.string().min(1, 'مجموعة المصدر مطلوبة'),
  targetGroup: z.string().min(1, 'المجموعة المستهدفة مطلوبة'),
  membersTarget: z.number().min(10, 'الحد الأدنى 10 أعضاء').max(50000, 'الحد الأقصى 50,000 عضو'),
  aiStrategy: z.enum(['SMART_FILTER', 'RAPID_TRANSFER', 'STEALTH_MODE', 'PREMIUM_QUALITY', 'BULK_TRANSFER', 'TARGETED_TRANSFER']),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).default('MEDIUM'),
  notes: z.string().optional()
});

export const updateOperationSchema = z.object({
  status: z.enum(['ANALYZING', 'PROCESSING', 'TRANSFERRING', 'COMPLETED', 'PAUSED', 'FAILED', 'OPTIMIZING', 'QUEUED']).optional(),
  progress: z.number().min(0).max(100).optional(),
  membersTransferred: z.number().min(0).optional(),
  successRate: z.number().min(0).max(100).optional(),
  aiConfidence: z.number().min(0).max(100).optional(),
  estimatedCompletion: z.string().optional(),
  notes: z.string().optional()
});

// Payment Schemas
export const createPaymentSchema = z.object({
  operationId: z.string().optional(),
  amount: z.number().min(1, 'المبلغ يجب أن يكون أكبر من صفر'),
  currency: z.string().default('USD'),
  method: z.enum(['USDT_TRC20', 'USDT_ERC20', 'REDOTPAY', 'VODAFONE_CASH', 'PAYPAL', 'STRIPE', 'BANK_TRANSFER']),
  transactionId: z.string().optional(),
  network: z.string().optional(),
  walletAddress: z.string().optional(),
  notes: z.string().optional()
});

// Message Schemas
export const createMessageSchema = z.object({
  operationId: z.string().optional(),
  content: z.string().min(1, 'محتوى الرسالة مطلوب'),
  role: z.enum(['USER', 'AI_AGENT', 'SYSTEM', 'ADMIN', 'SUPPORT']).default('USER'),
  parentId: z.string().optional()
});

// Offer Schemas
export const createOfferSchema = z.object({
  title: z.string().min(1, 'عنوان العرض مطلوب'),
  description: z.string().min(1, 'وصف العرض مطلوب'),
  strategy: z.enum(['SMART_FILTER', 'RAPID_TRANSFER', 'STEALTH_MODE', 'PREMIUM_QUALITY', 'BULK_TRANSFER', 'TARGETED_TRANSFER']),
  basePrice: z.number().min(0, 'السعر الأساسي يجب أن يكون أكبر من أو يساوي صفر'),
  discountPrice: z.number().min(0).optional(),
  currency: z.string().default('USD'),
  minMembers: z.number().min(1, 'الحد الأدنى للأعضاء يجب أن يكون على الأقل 1'),
  maxMembers: z.number().optional(),
  features: z.array(z.string()),
  validFrom: z.string().datetime().optional(),
  validUntil: z.string().datetime().optional()
});

// Settings Schemas
export const updateSettingSchema = z.object({
  value: z.any(),
  description: z.string().optional()
});

// User Settings Schemas
export const updateUserSettingSchema = z.object({
  key: z.string().min(1),
  value: z.any()
});

// Admin Schemas
export const updateUserRoleSchema = z.object({
  role: z.enum(['USER', 'ADMIN', 'SUPER_ADMIN', 'MODERATOR'])
});

export const bulkOperationSchema = z.object({
  operationIds: z.array(z.string()),
  action: z.enum(['pause', 'resume', 'cancel', 'priority_high', 'priority_low']),
  notes: z.string().optional()
});

// File Upload Schemas
export const fileUploadSchema = z.object({
  category: z.enum(['PAYMENT_PROOF', 'PROFILE_AVATAR', 'OPERATION_ATTACHMENT', 'SYSTEM_BACKUP', 'REPORT', 'DOCUMENT']),
  operationId: z.string().optional(),
  paymentId: z.string().optional(),
  isPublic: z.boolean().default(false)
});

// Analytics Schemas
export const analyticsQuerySchema = z.object({
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  metric: z.string().optional(),
  category: z.string().optional(),
  subcategory: z.string().optional()
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateOperationInput = z.infer<typeof createOperationSchema>;
export type UpdateOperationInput = z.infer<typeof updateOperationSchema>;
export type CreatePaymentInput = z.infer<typeof createPaymentSchema>;
export type CreateMessageInput = z.infer<typeof createMessageSchema>;
export type CreateOfferInput = z.infer<typeof createOfferSchema>;
export type UpdateSettingInput = z.infer<typeof updateSettingSchema>;
export type UpdateUserSettingInput = z.infer<typeof updateUserSettingSchema>;
export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;
export type BulkOperationInput = z.infer<typeof bulkOperationSchema>;
export type FileUploadInput = z.infer<typeof fileUploadSchema>;
export type AnalyticsQueryInput = z.infer<typeof analyticsQuerySchema>;
