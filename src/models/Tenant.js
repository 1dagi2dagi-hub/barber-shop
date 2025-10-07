/**
 * Tenant Model
 * Defines the structure and methods for tenant data in the multi-tenant system
 */

class Tenant {
  constructor(data = {}) {
    this.id = data.id || null;
    this.name = data.name || '';
    this.subdomain = data.subdomain || '';
    this.email = data.email || '';
    this.phone = data.phone || '';
    this.address = data.address || '';
    this.logo = data.logo || null;
    this.theme = data.theme || {
      primaryColor: '#1976d2',
      secondaryColor: '#dc004e',
      fontFamily: 'Roboto, sans-serif',
      darkMode: false
    };
    this.subscription = data.subscription || {
      plan: 'trial',
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days trial
      status: 'active'
    };
    this.paymentMethods = data.paymentMethods || [];
    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = data.updatedAt || new Date().toISOString();
    this.isActive = data.isActive !== undefined ? data.isActive : true;
  }

  /**
   * Validates tenant data
   * @returns {Object} Validation result with isValid flag and errors array
   */
  validate() {
    const errors = [];

    if (!this.name) errors.push('Tenant name is required');
    if (!this.subdomain) errors.push('Subdomain is required');
    if (!this.email) errors.push('Email is required');
    
    // Validate subdomain format (letters, numbers, hyphens only)
    if (this.subdomain && !/^[a-z0-9-]+$/.test(this.subdomain)) {
      errors.push('Subdomain can only contain lowercase letters, numbers, and hyphens');
    }

    // Validate email format
    if (this.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
      errors.push('Email format is invalid');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Checks if the tenant's subscription is active
   * @returns {Boolean} Subscription status
   */
  isSubscriptionActive() {
    if (this.subscription.status !== 'active') return false;
    
    const endDate = new Date(this.subscription.endDate);
    const now = new Date();
    
    return endDate > now;
  }

  /**
   * Gets days remaining in current subscription period
   * @returns {Number} Days remaining
   */
  getDaysRemaining() {
    const endDate = new Date(this.subscription.endDate);
    const now = new Date();
    
    const diffTime = endDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return Math.max(0, diffDays);
  }

  /**
   * Checks if tenant is on trial plan
   * @returns {Boolean} Trial status
   */
  isOnTrial() {
    return this.subscription.plan === 'trial';
  }

  /**
   * Converts tenant object to plain object for storage
   * @returns {Object} Plain object representation
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      subdomain: this.subdomain,
      email: this.email,
      phone: this.phone,
      address: this.address,
      logo: this.logo,
      theme: this.theme,
      subscription: this.subscription,
      paymentMethods: this.paymentMethods,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      isActive: this.isActive
    };
  }
}

export default Tenant;