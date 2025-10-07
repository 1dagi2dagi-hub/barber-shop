async function upgradeSubscription(tenantId, planId) {
  const res = await fetch('/api/v1/manage/upgrade', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tenantId, planId })
  })
  return res.json()
}

async function cancelSubscription(tenantId) {
  const res = await fetch('/api/v1/manage/cancel', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tenantId })
  })
  return res.json()
}
const API = (path) => `/api/v1/manage${path}`

async function getPlans() {
  const res = await fetch(API('/plans'))
  return res.json()
}

async function checkout(planId, returnUrl, tenantId) {
  const res = await fetch('/api/v1/subscriptions/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ planId, returnUrl, tenantId })
  })
  return res.json()
}

async function getBilling(tenantId) {
  const res = await fetch(API(`/billing?tenantId=${encodeURIComponent(tenantId)}`))
  return res.json()
}

export default { getPlans, checkout, getBilling, upgradeSubscription, cancelSubscription }
/**
 * Payment Service for Ethiopian payment methods
 * Handles TeleBirr and other local payment integrations
 */

// Mock API endpoints for demonstration purposes
const API_BASE_URL = '/api';

/**
 * Available payment methods in Ethiopia
 */
export const PAYMENT_METHODS = {
  TELEBIRR: 'telebirr',
  AMOLE: 'amole',
  CHAPA: 'chapa',
  BANK_TRANSFER: 'bank_transfer',
  CASH: 'cash',
};

/**
 * Payment status constants
 */
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
  CANCELLED: 'cancelled',
};

/**
 * Initialize a TeleBirr payment
 * @param {Object} paymentData - Payment information
 * @param {string} paymentData.tenantId - Tenant ID
 * @param {number} paymentData.amount - Payment amount
 * @param {string} paymentData.currency - Currency code (default: 'ETB')
 * @param {string} paymentData.description - Payment description
 * @param {string} paymentData.callbackUrl - URL to redirect after payment
 * @returns {Promise<Object>} - Payment initialization response
 */
export const initiateTeleBirrPayment = async (paymentData) => {
  try {
    // In a real implementation, this would make an API call to TeleBirr's payment gateway
    // For demonstration, we're mocking the response
    
    // Validate required fields
    if (!paymentData.tenantId || !paymentData.amount || !paymentData.description) {
      throw new Error('Missing required payment information');
    }
    
    // Mock API call
    console.log('Initiating TeleBirr payment:', paymentData);
    
    // Mock successful response
    return {
      success: true,
      paymentId: `TB-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      redirectUrl: `https://telebirr.com/pay?ref=${Date.now()}`,
      status: PAYMENT_STATUS.PENDING,
      message: 'Payment initiated successfully',
    };
  } catch (error) {
    console.error('TeleBirr payment initiation failed:', error);
    throw error;
  }
};

/**
 * Initialize an Amole payment
 * @param {Object} paymentData - Payment information
 * @returns {Promise<Object>} - Payment initialization response
 */
export const initiateAmolePayment = async (paymentData) => {
  try {
    // Mock implementation
    return {
      success: true,
      paymentId: `AM-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      redirectUrl: `https://amole.com/pay?ref=${Date.now()}`,
      status: PAYMENT_STATUS.PENDING,
      message: 'Amole payment initiated successfully',
    };
  } catch (error) {
    console.error('Amole payment initiation failed:', error);
    throw error;
  }
};

/**
 * Initialize a Chapa payment
 * @param {Object} paymentData - Payment information
 * @returns {Promise<Object>} - Payment initialization response
 */
export const initiateChapaPay = async (paymentData) => {
  try {
    // Mock implementation
    return {
      success: true,
      paymentId: `CH-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      redirectUrl: `https://chapa.co/pay?ref=${Date.now()}`,
      status: PAYMENT_STATUS.PENDING,
      message: 'Chapa payment initiated successfully',
    };
  } catch (error) {
    console.error('Chapa payment initiation failed:', error);
    throw error;
  }
};

/**
 * Initialize a bank transfer payment
 * @param {Object} paymentData - Payment information
 * @returns {Promise<Object>} - Payment initialization response with bank details
 */
export const initiateBankTransfer = async (paymentData) => {
  try {
    // Mock implementation
    return {
      success: true,
      paymentId: `BT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      bankDetails: {
        accountName: 'Your Company Name',
        accountNumber: '1000123456789',
        bankName: 'Commercial Bank of Ethiopia',
        reference: `REF-${Date.now()}`,
      },
      status: PAYMENT_STATUS.PENDING,
      message: 'Please complete the bank transfer using the provided details',
    };
  } catch (error) {
    console.error('Bank transfer initiation failed:', error);
    throw error;
  }
};

/**
 * Verify payment status
 * @param {string} paymentId - Payment ID to verify
 * @param {string} method - Payment method used
 * @returns {Promise<Object>} - Payment verification response
 */
export const verifyPayment = async (paymentId, method) => {
  try {
    // In a real implementation, this would make an API call to the payment provider
    // For demonstration, we're mocking the response
    
    // Mock API call
    console.log(`Verifying ${method} payment:`, paymentId);
    
    // Simulate different payment statuses for demonstration
    const randomStatus = Math.random();
    let status;
    
    if (randomStatus > 0.8) {
      status = PAYMENT_STATUS.COMPLETED;
    } else if (randomStatus > 0.6) {
      status = PAYMENT_STATUS.PROCESSING;
    } else if (randomStatus > 0.4) {
      status = PAYMENT_STATUS.PENDING;
    } else if (randomStatus > 0.2) {
      status = PAYMENT_STATUS.FAILED;
    } else {
      status = PAYMENT_STATUS.CANCELLED;
    }
    
    return {
      success: true,
      paymentId,
      status,
      transactionId: `TXN-${Date.now()}`,
      paidAmount: 1000, // Mock amount
      paidAt: status === PAYMENT_STATUS.COMPLETED ? new Date().toISOString() : null,
      message: `Payment ${status}`,
    };
  } catch (error) {
    console.error('Payment verification failed:', error);
    throw error;
  }
};

/**
 * Get payment history for a tenant
 * @param {string} tenantId - Tenant ID
 * @returns {Promise<Array>} - List of payment transactions
 */
export const getPaymentHistory = async (tenantId) => {
  try {
    // Mock implementation
    return [
      {
        id: 'pmt-001',
        tenantId,
        amount: 1500,
        currency: 'ETB',
        method: PAYMENT_METHODS.TELEBIRR,
        status: PAYMENT_STATUS.COMPLETED,
        description: 'Monthly subscription - Premium Plan',
        createdAt: '2023-06-15T10:30:00Z',
        completedAt: '2023-06-15T10:35:22Z',
      },
      {
        id: 'pmt-002',
        tenantId,
        amount: 1500,
        currency: 'ETB',
        method: PAYMENT_METHODS.TELEBIRR,
        status: PAYMENT_STATUS.COMPLETED,
        description: 'Monthly subscription - Premium Plan',
        createdAt: '2023-07-15T09:45:00Z',
        completedAt: '2023-07-15T09:48:12Z',
      },
      {
        id: 'pmt-003',
        tenantId,
        amount: 1500,
        currency: 'ETB',
        method: PAYMENT_METHODS.BANK_TRANSFER,
        status: PAYMENT_STATUS.PENDING,
        description: 'Monthly subscription - Premium Plan',
        createdAt: '2023-08-15T11:20:00Z',
        completedAt: null,
      },
    ];
  } catch (error) {
    console.error('Failed to fetch payment history:', error);
    throw error;
  }
};

/**
 * Generate payment receipt
 * @param {string} paymentId - Payment ID
 * @returns {Promise<Object>} - Receipt data
 */
export const generateReceipt = async (paymentId) => {
  try {
    // Mock implementation
    return {
      receiptId: `REC-${paymentId}`,
      paymentId,
      generatedAt: new Date().toISOString(),
      downloadUrl: `/receipts/${paymentId}.pdf`,
    };
  } catch (error) {
    console.error('Failed to generate receipt:', error);
    throw error;
  }
};

/**
 * Process a refund
 * @param {string} paymentId - Payment ID to refund
 * @param {Object} refundData - Refund information
 * @returns {Promise<Object>} - Refund response
 */
export const processRefund = async (paymentId, refundData) => {
  try {
    // Mock implementation
    return {
      success: true,
      refundId: `REF-${Date.now()}`,
      paymentId,
      amount: refundData.amount,
      status: PAYMENT_STATUS.PROCESSING,
      message: 'Refund is being processed',
    };
  } catch (error) {
    console.error('Refund processing failed:', error);
    throw error;
  }
};

/**
 * Get available payment methods for a tenant
 * @param {string} tenantId - Tenant ID
 * @returns {Promise<Array>} - List of available payment methods
 */
export const getAvailablePaymentMethods = async (tenantId) => {
  try {
    // Mock implementation - in a real app, this might depend on tenant configuration
    return [
      {
        id: PAYMENT_METHODS.TELEBIRR,
        name: 'TeleBirr',
        description: 'Pay using TeleBirr mobile money',
        icon: '/images/payment/telebirr.png',
        enabled: true,
      },
      {
        id: PAYMENT_METHODS.AMOLE,
        name: 'Amole',
        description: 'Pay using Amole digital wallet',
        icon: '/images/payment/amole.png',
        enabled: true,
      },
      {
        id: PAYMENT_METHODS.CHAPA,
        name: 'Chapa',
        description: 'Pay using Chapa payment gateway',
        icon: '/images/payment/chapa.png',
        enabled: true,
      },
      {
        id: PAYMENT_METHODS.BANK_TRANSFER,
        name: 'Bank Transfer',
        description: 'Pay via bank transfer',
        icon: '/images/payment/bank.png',
        enabled: true,
      },
      {
        id: PAYMENT_METHODS.CASH,
        name: 'Cash',
        description: 'Pay with cash (for in-person transactions)',
        icon: '/images/payment/cash.png',
        enabled: false,
      },
    ];
  } catch (error) {
    console.error('Failed to fetch payment methods:', error);
    throw error;
  }
};