'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

interface PaymentMethod {
  id: string;
  name: string;
  currency: 'USDT' | 'REDOTPAY' | 'VODAFONE_CASH';
  instructions: string;
  walletAddress?: string;
  phoneNumber?: string;
  network?: string;
}

interface UploadedFile {
  id: string;
  file: File;
  preview: string;
  type: 'image' | 'document';
}

export default function PaymentProofPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') || '1';
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [transactionId, setTransactionId] = useState('');
  const [paymentNotes, setPaymentNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Mock order data
  const orderData = {
    id: orderId,
    targetGroupLink: 'https://t.me/example_group',
    quantityRequested: 500,
    budget: 100,
    currency: 'USDT' as const,
    status: 'PENDING_REVIEW' as const
  };

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'usdt-trc20',
      name: 'USDT (TRC20)',
      currency: 'USDT',
      network: 'TRON (TRC20)',
      walletAddress: 'TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE',
      instructions: 'قم بإرسال المبلغ المطلوب إلى العنوان أعلاه واحتفظ بإثبات المعاملة'
    },
    {
      id: 'usdt-erc20',
      name: 'USDT (ERC20)',
      currency: 'USDT',
      network: 'Ethereum (ERC20)',
      walletAddress: '0x742d35Cc6634C0532925a3b8D6Ac6dDc3f7b3b3b',
      instructions: 'قم بإرسال المبلغ المطلوب إلى العنوان أعلاه واحتفظ بإثبات المعاملة'
    },
    {
      id: 'redotpay',
      name: 'RedotPay',
      currency: 'REDOTPAY',
      instructions: 'قم بالدفع عبر تطبيق RedotPay وارفق لقطة شاشة من إثبات الدفع'
    },
    {
      id: 'vodafone-cash',
      name: 'Vodafone Cash',
      currency: 'VODAFONE_CASH',
      phoneNumber: '01234567890',
      instructions: 'قم بتحويل المبلغ إلى رقم فودافون كاش أعلاه وارفق إثبات التحويل'
    }
  ];

  const availablePaymentMethods = paymentMethods.filter(
    method => method.currency === orderData.currency
  );

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
      if (!allowedTypes.includes(file.type)) {
        setErrors(prev => ({
          ...prev,
          files: 'نوع الملف غير مدعوم. يُسمح بالصور (JPG, PNG, GIF) و PDF فقط'
        }));
        return;
      }

      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          files: 'حجم الملف كبير جداً. الحد الأقصى 5 ميجابايت'
        }));
        return;
      }

      const fileId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
      const fileType = file.type.startsWith('image/') ? 'image' : 'document';
      
      if (fileType === 'image') {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newFile: UploadedFile = {
            id: fileId,
            file,
            preview: e.target?.result as string,
            type: fileType
          };
          setUploadedFiles(prev => [...prev, newFile]);
        };
        reader.readAsDataURL(file);
      } else {
        const newFile: UploadedFile = {
          id: fileId,
          file,
          preview: '',
          type: fileType
        };
        setUploadedFiles(prev => [...prev, newFile]);
      }
    });

    // Clear errors
    setErrors(prev => ({ ...prev, files: '' }));
  };

  const removeFile = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!selectedPaymentMethod) {
      newErrors.paymentMethod = 'يرجى اختيار طريقة الدفع';
    }

    if (uploadedFiles.length === 0) {
      newErrors.files = 'يرجى رفع إثبات الدفع';
    }

    if (!transactionId.trim()) {
      newErrors.transactionId = 'رقم المعاملة مطلوب';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: Implement file upload and payment proof submission
      const formData = new FormData();
      formData.append('orderId', orderId);
      formData.append('paymentMethod', selectedPaymentMethod);
      formData.append('transactionId', transactionId);
      formData.append('notes', paymentNotes);
      
      uploadedFiles.forEach((fileData, index) => {
        formData.append(`files[${index}]`, fileData.file);
      });

      console.log('Payment proof submission:', {
        orderId,
        paymentMethod: selectedPaymentMethod,
        transactionId,
        notes: paymentNotes,
        filesCount: uploadedFiles.length
      });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000));

      alert('تم رفع إثبات الدفع بنجاح! سيتم مراجعته خلال 24 ساعة');
      
      // Reset form
      setSelectedPaymentMethod('');
      setUploadedFiles([]);
      setTransactionId('');
      setPaymentNotes('');

    } catch (error) {
      console.error('Payment proof submission error:', error);
      alert('حدث خطأ أثناء رفع إثبات الدفع. يرجى المحاولة مرة أخرى');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('تم نسخ النص');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" dir="rtl">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/dashboard" className="flex items-center space-x-2 space-x-reverse">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                نقل أعضاء تيليجرام
              </span>
            </Link>
            <Link 
              href="/dashboard" 
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              ← العودة للوحة التحكم
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Order Summary */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-8 p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            ملخص الطلب #{orderData.id}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">المجموعة المستهدفة:</span>
              <p className="text-gray-900 dark:text-white mt-1">{orderData.targetGroupLink}</p>
            </div>
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">عدد الأعضاء:</span>
              <p className="text-gray-900 dark:text-white mt-1">{orderData.quantityRequested} عضو</p>
            </div>
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">المبلغ المطلوب:</span>
              <p className="text-2xl font-bold text-blue-600 mt-1">{orderData.budget} {orderData.currency}</p>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-8">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              اختر طريقة الدفع
            </h3>
          </div>
          <div className="p-6 space-y-4">
            {availablePaymentMethods.map((method) => (
              <div key={method.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <label className="flex items-start space-x-3 space-x-reverse cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.id}
                    checked={selectedPaymentMethod === method.id}
                    onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                    className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                        {method.name}
                      </h4>
                      {method.network && (
                        <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded">
                          {method.network}
                        </span>
                      )}
                    </div>
                    
                    {method.walletAddress && (
                      <div className="mb-2">
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">عنوان المحفظة:</span>
                        <div className="flex items-center space-x-2 space-x-reverse mt-1">
                          <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-sm font-mono">
                            {method.walletAddress}
                          </code>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(method.walletAddress!)}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            نسخ
                          </button>
                        </div>
                      </div>
                    )}
                    
                    {method.phoneNumber && (
                      <div className="mb-2">
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">رقم الهاتف:</span>
                        <div className="flex items-center space-x-2 space-x-reverse mt-1">
                          <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-sm font-mono">
                            {method.phoneNumber}
                          </code>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(method.phoneNumber!)}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            نسخ
                          </button>
                        </div>
                      </div>
                    )}
                    
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {method.instructions}
                    </p>
                  </div>
                </label>
              </div>
            ))}
            {errors.paymentMethod && (
              <p className="text-sm text-red-600 dark:text-red-400">{errors.paymentMethod}</p>
            )}
          </div>
        </div>

        {/* Upload Payment Proof */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              رفع إثبات الدفع
            </h3>
          </div>
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                إثبات الدفع (صور أو ملفات PDF) *
              </label>
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,.pdf"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    اختر الملفات
                  </button>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    PNG, JPG, GIF, PDF حتى 5MB لكل ملف
                  </p>
                </div>
              </div>
              {errors.files && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.files}</p>
              )}
            </div>

            {/* Uploaded Files Preview */}
            {uploadedFiles.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  الملفات المرفوعة ({uploadedFiles.length})
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {uploadedFiles.map((fileData) => (
                    <div key={fileData.id} className="relative group">
                      {fileData.type === 'image' ? (
                        <img
                          src={fileData.preview}
                          alt="Payment proof"
                          className="w-full h-24 object-cover rounded-lg border border-gray-200 dark:border-gray-600"
                        />
                      ) : (
                        <div className="w-full h-24 bg-gray-100 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 flex items-center justify-center">
                          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => removeFile(fileData.id)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        ×
                      </button>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 truncate">
                        {fileData.file.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Transaction ID */}
            <div>
              <label htmlFor="transactionId" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                رقم المعاملة / Transaction ID *
              </label>
              <input
                type="text"
                id="transactionId"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.transactionId ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="أدخل رقم المعاملة أو الإيصال"
              />
              {errors.transactionId && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.transactionId}</p>
              )}
            </div>

            {/* Payment Notes */}
            <div>
              <label htmlFor="paymentNotes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                ملاحظات إضافية
              </label>
              <textarea
                id="paymentNotes"
                value={paymentNotes}
                onChange={(e) => setPaymentNotes(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="أي تفاصيل إضافية حول الدفع..."
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4 space-x-reverse">
              <Link
                href="/dashboard"
                className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                إلغاء
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    جاري الرفع...
                  </div>
                ) : (
                  'رفع إثبات الدفع'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
