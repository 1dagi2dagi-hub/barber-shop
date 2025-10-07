/**
 * Subscription Service
 * Handles subscription plans, management, and billing for tenants
 */

import { updateTenant } from './tenantService';

// Mock API endpoints for demonstration purposes
const API_BASE_URL = '/api';

/**
 * Available subscription plans
 */
export const SUBSCRIPTION_PLANS = {
  FREE_TRIAL: 'free_trial',
  BASIC: 'basic',
  STANDARD: 'standard',
  PREMIUM: 'premium',
  ENTERPRISE: 'enterprise',
};

/**
 * Subscription status constants
 */
export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  TRIAL: 'trial',
  PAST_DUE: 'past_due',
  CANCELED: 'canceled',
  EXPIRED: 'expired',
};

/**
 * Subscription plan details
 */
export const PLAN_DETAILS = {
  [SUBSCRIPTION_PLANS.FREE_TRIAL]: {
    name: 'Free Trial',
    price: 0,
    currency: 'ETB',
    duration: 14, // days
    features: [
      'Basic barbershop management',
      'Up to 3 staff members',
      'Limited appointment bookings',
      'Basic analytics',
    ],
    limits: {
      staff: 3,
      appointments: 50,
      customers: 100,
    },
  },
  [SUBSCRIPTION_PLANS.BASIC]: {
    name: 'Basic',
    price: 750,
    currency: 'ETB',
    billingCycle: 'monthly',
    features: [
      'Full barbershop management',
      'Up to 5 staff members',
      'Unlimited appointment bookings',
      'Basic analytics',
      'Email support',
    ],
    limits: {
      staff: 5,
      appointments: 'unlimited',
      customers: 500,
    },
  },
  [SUBSCRIPTION_PLANS.STANDARD]: {
    name: 'Standard',
    price: 1500,
    currency: 'ETB',
    billingCycle: 'monthly',
    features: [
      'Full barbershop management',
      'Up to 10 staff members',
      'Unlimited appointment bookings',
      'Advanced analytics',
      'Priority email support',
      'SMS notifications',
    ],
    limits: {
      staff: 10,
      appointments: 'unlimited',
      customers: 2000,
    },
  },
  [SUBSCRIPTION_PLANS.PREMIUM]: {
    name: 'Premium',
    price: 3000,
    currency: 'ETB',
    billingCycle: 'monthly',
    features: [
      'Full barbershop management',
      'Up to 20 staff members',
      'Unlimited appointment bookings',
      'Advanced analytics with exports',
      'Priority email and phone support',
      'SMS notifications',
      'Custom branding',
      'Loyalty program',
    ],
    limits: {
      staff: 20,
      appointments: 'unlimited',
      customers: 'unlimited',
    },
  },
  [SUBSCRIPTION_PLANS.ENTERPRISE]: {
    name: 'Enterprise',
    price: 5000,
    currency: 'ETB',
    billingCycle: 'monthly',
    features: [
      'Full barbershop management',
      'Unlimited staff members',
      'Unlimited appointment bookings',
      'Advanced analytics with exports',
      'Dedicated account manager',
      'SMS notifications',
      'Custom branding',
      'Loyalty program',
      'API access',
      'Multiple locations',
    ],
    limits: {
      staff: 'unlimited',
      appointments: 'unlimited',
      customers: 'unlimited',
      locations: 'unlimited',
    },
  },
};

/**
 * Get all available subscription plans
 * @returns {Promise<Array>} - List of subscription plans
 */
export const getSubscriptionPlans = async () => {
  try {
    // In a real implementation, this would fetch from an API
    // For demonstration, we're returning the predefined plans
    return Object.keys(PLAN_DETAILS).map(planId => ({
      id: planId,
      ...PLAN_DETAILS[planId],
    }));
  } catch (error) {
    console.error('Failed to fetch subscription plans:', error);
    throw error;
  }
};

/**
 * Get details for a specific subscription plan
 * @param {string} planId - Plan identifier
 * @returns {Promise<Object>} - Plan details
 */
export const getSubscriptionPlanDetails = async (planId) => {
  try {
    if (!PLAN_DETAILS[planId]) {
      throw new Error(`Plan ${planId} not found`);
    }
    
    return {
      id: planId,
      ...PLAN_DETAILS[planId],
    };
  } catch (error) {
    console.error(`Failed to fetch plan details for ${planId}:`, error);
    throw error;
  }
};

/**
 * Create a new subscription for a tenant
 * @param {string} tenantId - Tenant ID
 * @param {Object} subscriptionData - Subscription information
 * @returns {Promise<Object>} - Created subscription
 */
export const createSubscription = async (tenantId, subscriptionData) => {
  try {
    const { planId, paymentMethodId, startDate = new Date().toISOString() } = subscriptionData;
    
    if (!planId || !PLAN_DETAILS[planId]) {
      throw new Error('Invalid subscription plan');
    }
    
    const plan = PLAN_DETAILS[planId];
    const endDate = calculateEndDate(startDate, plan);
    
    const subscription = {
      id: `sub-${Date.now()}`,
      tenantId,
      planId,
      status: planId === SUBSCRIPTION_PLANS.FREE_TRIAL ? 
        SUBSCRIPTION_STATUS.TRIAL : SUBSCRIPTION_STATUS.ACTIVE,
      startDate,
      endDate,
      currentPeriodStart: startDate,
      currentPeriodEnd: endDate,
      cancelAtPeriodEnd: false,
      paymentMethodId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    // In a real implementation, this would make an API call
    // For demonstration, we're updating the tenant with the new subscription
    await updateTenant(tenantId, {
      subscription: {
        ...subscription,
        plan: {
          id: planId,
          name: plan.name,
          price: plan.price,
          currency: plan.currency,
          billingCycle: plan.billingCycle || 'once',
        },
      },
    });
    
    return subscription;
  } catch (error) {
    console.error('Failed to create subscription:', error);
    throw error;
  }
};

/**
 * Update an existing subscription
 * @param {string} tenantId - Tenant ID
 * @param {string} subscriptionId - Subscription ID
 * @param {Object} updateData - Data to update
 * @returns {Promise<Object>} - Updated subscription
 */
export const updateSubscription = async (tenantId, subscriptionId, updateData) => {
  try {
    // In a real implementation, this would make an API call
    // For demonstration, we're updating the tenant with the updated subscription
    
    // First, get the current tenant data (in a real app, this would be a separate API call)
    const tenant = { id: tenantId, subscription: {} }; // Mock tenant data
    
    // Update the subscription
    const updatedSubscription = {
      ...tenant.subscription,
      ...updateData,
      updatedAt: new Date().toISOString(),
    };
    
    // Update the tenant with the new subscription data
    await updateTenant(tenantId, {
      subscription: updatedSubscription,
    });
    
    return updatedSubscription;
  } catch (error) {
    console.error('Failed to update subscription:', error);
    throw error;
  }
};

/**
 * Cancel a subscription
 * @param {string} tenantId - Tenant ID
 * @param {string} subscriptionId - Subscription ID
 * @param {boolean} immediate - Whether to cancel immediately or at period end
 * @returns {Promise<Object>} - Canceled subscription
 */
export const cancelSubscription = async (tenantId, subscriptionId, immediate = false) => {
  try {
    // In a real implementation, this would make an API call
    
    const updateData = immediate
      ? { status: SUBSCRIPTION_STATUS.CANCELED, canceledAt: new Date().toISOString() }
      : { cancelAtPeriodEnd: true };
    
    // Update the subscription
    return await updateSubscription(tenantId, subscriptionId, updateData);
  } catch (error) {
    console.error('Failed to cancel subscription:', error);
    throw error;
  }
};

/**
 * Change a tenant's subscription plan
 * @param {string} tenantId - Tenant ID
 * @param {string} subscriptionId - Subscription ID
 * @param {string} newPlanId - New plan ID
 * @returns {Promise<Object>} - Updated subscription
 */
export const changePlan = async (tenantId, subscriptionId, newPlanId) => {
  try {
    if (!PLAN_DETAILS[newPlanId]) {
      throw new Error(`Plan ${newPlanId} not found`);
    }
    
    const plan = PLAN_DETAILS[newPlanId];
    
    // In a real implementation, this would handle prorating, billing adjustments, etc.
    
    // Update the subscription with the new plan
    return await updateSubscription(tenantId, subscriptionId, {
      planId: newPlanId,
      plan: {
        id: newPlanId,
        name: plan.name,
        price: plan.price,
        currency: plan.currency,
        billingCycle: plan.billingCycle || 'once',
      },
    });
  } catch (error) {
    console.error('Failed to change subscription plan:', error);
    throw error;
  }
};

/**
 * Get subscription invoices for a tenant
 * @param {string} tenantId - Tenant ID
 * @returns {Promise<Array>} - List of invoices
 */
export const getSubscriptionInvoices = async (tenantId) => {
  try {
    // Mock implementation
    return [
      {
        id: 'inv-001',
        tenantId,
        subscriptionId: 'sub-123',
        amount: 1500,
        currency: 'ETB',
        status: 'paid',
        periodStart: '2023-06-01T00:00:00Z',
        periodEnd: '2023-06-30T23:59:59Z',
        createdAt: '2023-06-01T00:00:00Z',
        paidAt: '2023-06-01T10:30:00Z',
        receiptUrl: '/invoices/inv-001.pdf',
      },
      {
        id: 'inv-002',
        tenantId,
        subscriptionId: 'sub-123',
        amount: 1500,
        currency: 'ETB',
        status: 'paid',
        periodStart: '2023-07-01T00:00:00Z',
        periodEnd: '2023-07-31T23:59:59Z',
        createdAt: '2023-07-01T00:00:00Z',
        paidAt: '2023-07-01T09:45:00Z',
        receiptUrl: '/invoices/inv-002.pdf',
      },
      {
        id: 'inv-003',
        tenantId,
        subscriptionId: 'sub-123',
        amount: 1500,
        currency: 'ETB',
        status: 'unpaid',
        periodStart: '2023-08-01T00:00:00Z',
        periodEnd: '2023-08-31T23:59:59Z',
        createdAt: '2023-08-01T00:00:00Z',
        paidAt: null,
        receiptUrl: null,
      },
    ];
  } catch (error) {
    console.error('Failed to fetch subscription invoices:', error);
    throw error;
  }
};

/**
 * Check if a tenant's subscription is active
 * @param {Object} subscription - Subscription object
 * @returns {boolean} - Whether the subscription is active
 */
export const isSubscriptionActive = (subscription) => {
  if (!subscription) return false;
  
  const { status, endDate } = subscription;
  const now = new Date();
  const end = new Date(endDate);
  
  return (
    (status === SUBSCRIPTION_STATUS.ACTIVE || status === SUBSCRIPTION_STATUS.TRIAL) &&
    end > now
  );
};

/**
 * Calculate the end date for a subscription based on the plan
 * @param {string} startDate - ISO date string for start date
 * @param {Object} plan - Plan details
 * @returns {string} - ISO date string for end date
 */
const calculateEndDate = (startDate, plan) => {
  const start = new Date(startDate);
  let end = new Date(start);
  
  if (plan.id === SUBSCRIPTION_PLANS.FREE_TRIAL) {
    // Trial period in days
    end.setDate(start.getDate() + plan.duration);
  } else if (plan.billingCycle === 'monthly') {
    // Monthly billing
    end.setMonth(start.getMonth() + 1);
  } else if (plan.billingCycle === 'yearly') {
    // Yearly billing
    end.setFullYear(start.getFullYear() + 1);
  }
  
  return end.toISOString();
};

/**
 * Get usage metrics for a tenant's subscription
 * @param {string} tenantId - Tenant ID
 * @returns {Promise<Object>} - Usage metrics
 */
export const getSubscriptionUsage = async (tenantId) => {
  try {
    // Mock implementation
    return {
      staff: {
        used: 4,
        limit: 10,
        percentage: 40,
      },
      appointments: {
        used: 120,
        limit: 'unlimited',
        percentage: null,
      },
      customers: {
        used: 350,
        limit: 2000,
        percentage: 17.5,
      },
    };
  } catch (error) {
    console.error('Failed to fetch subscription usage:', error);
    throw error;
  }
};