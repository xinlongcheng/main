import React, { useState } from 'react'
import { CreditCard, Lock, Calendar } from 'lucide-react'

interface PaymentFormProps {
  onSubmit: (paymentData: any) => void
  isProcessing?: boolean
}

const PaymentForm: React.FC<PaymentFormProps> = ({ onSubmit, isProcessing = false }) => {
  const [cardNumber, setCardNumber] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')
  const [cardholderName, setCardholderName] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    // 验证卡号 (16位数字)
    if (!cardNumber.replace(/\s/g, '').match(/^\d{16}$/)) {
      newErrors.cardNumber = '请输入有效的16位卡号'
    }

    // 验证有效期 (MM/YY格式)
    if (!expiryDate.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) {
      newErrors.expiryDate = '请输入有效的有效期 (MM/YY)'
    }

    // 验证CVV (3位数字)
    if (!cvv.match(/^\d{3}$/)) {
      newErrors.cvv = '请输入有效的CVV码'
    }

    // 验证持卡人姓名
    if (!cardholderName.trim()) {
      newErrors.cardholderName = '请输入持卡人姓名'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      const paymentData = {
        cardNumber: cardNumber.replace(/\s/g, ''),
        expiryDate,
        cvv,
        cardholderName: cardholderName.trim(),
        transactionId: 'TXN_' + Date.now(),
        timestamp: new Date().toISOString()
      }
      
      onSubmit(paymentData)
    }
  }

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '').replace(/\D/g, '')
    const groups = cleaned.match(/.{1,4}/g)
    return groups ? groups.join(' ') : cleaned
  }

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length >= 3) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4)
    }
    return cleaned
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 持卡人姓名 */}
      <div>
        <label htmlFor="cardholderName" className="block text-sm font-medium text-secondary-700 mb-2">
          持卡人姓名
        </label>
        <input
          type="text"
          id="cardholderName"
          value={cardholderName}
          onChange={(e) => setCardholderName(e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
            errors.cardholderName ? 'border-error-500' : 'border-secondary-300'
          }`}
          placeholder="请输入持卡人姓名"
          disabled={isProcessing}
        />
        {errors.cardholderName && (
          <p className="mt-1 text-sm text-error-500">{errors.cardholderName}</p>
        )}
      </div>

      {/* 卡号 */}
      <div>
        <label htmlFor="cardNumber" className="block text-sm font-medium text-secondary-700 mb-2">
          卡号
        </label>
        <div className="relative">
          <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-secondary-400" />
          <input
            type="text"
            id="cardNumber"
            value={cardNumber}
            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
            maxLength={19}
            className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.cardNumber ? 'border-error-500' : 'border-secondary-300'
            }`}
            placeholder="1234 5678 9012 3456"
            disabled={isProcessing}
          />
        </div>
        {errors.cardNumber && (
          <p className="mt-1 text-sm text-error-500">{errors.cardNumber}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* 有效期 */}
        <div>
          <label htmlFor="expiryDate" className="block text-sm font-medium text-secondary-700 mb-2">
            有效期
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-secondary-400" />
            <input
              type="text"
              id="expiryDate"
              value={expiryDate}
              onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
              maxLength={5}
              className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.expiryDate ? 'border-error-500' : 'border-secondary-300'
              }`}
              placeholder="MM/YY"
              disabled={isProcessing}
            />
          </div>
          {errors.expiryDate && (
            <p className="mt-1 text-sm text-error-500">{errors.expiryDate}</p>
          )}
        </div>

        {/* CVV */}
        <div>
          <label htmlFor="cvv" className="block text-sm font-medium text-secondary-700 mb-2">
            CVV
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-secondary-400" />
            <input
              type="text"
              id="cvv"
              value={cvv}
              onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
              maxLength={3}
              className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.cvv ? 'border-error-500' : 'border-secondary-300'
              }`}
              placeholder="123"
              disabled={isProcessing}
            />
          </div>
          {errors.cvv && (
            <p className="mt-1 text-sm text-error-500">{errors.cvv}</p>
          )}
        </div>
      </div>

      {/* 安全提示 */}
      <div className="bg-secondary-50 p-4 rounded-lg">
        <div className="flex items-center space-x-2 text-sm text-secondary-600">
          <Lock className="w-4 h-4" />
          <span>您的支付信息将通过SSL加密传输，确保安全</span>
        </div>
      </div>

      {/* 提交按钮 */}
      <button
        type="submit"
        disabled={isProcessing}
        className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
          isProcessing
            ? 'bg-secondary-300 text-secondary-500 cursor-not-allowed'
            : 'bg-primary-600 text-white hover:bg-primary-700'
        }`}
      >
        {isProcessing ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            <span>处理中...</span>
          </div>
        ) : (
          '确认支付'
        )}
      </button>
    </form>
  )
}

export default PaymentForm