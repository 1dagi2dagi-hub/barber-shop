/**
 * Utility functions for tenant isolation and management
 */

/**
 * Adds tenant_id to API requests
 * @param {Object} params - Request parameters
 * @param {string} tenantId - Current tenant ID
 * @returns {Object} Parameters with tenant_id added
 */
export const addTenantId = (params, tenantId) => {
  if (!tenantId) {
    console.warn('No tenant ID provided for request');
    return params;
  }
  
  return {
    ...params,
    tenant_id: tenantId
  };
};

/**
 * Adds tenant_id to database queries
 * @param {Object} query - Database query object
 * @param {string} tenantId - Current tenant ID
 * @returns {Object} Query with tenant_id filter added
 */
export const addTenantFilter = (query, tenantId) => {
  if (!tenantId) {
    console.warn('No tenant ID provided for database query');
    return query;
  }
  
  return {
    ...query,
    where: {
      ...query.where,
      tenant_id: tenantId
    }
  };
};

/**
 * Creates a tenant-specific storage key
 * @param {string} key - Original storage key
 * @param {string} tenantId - Current tenant ID
 * @returns {string} Tenant-specific storage key
 */
export const getTenantStorageKey = (key, tenantId) => {
  if (!tenantId) {
    return key;
  }
  
  return `tenant_${tenantId}_${key}`;
};

/**
 * Validates if a user has access to a specific tenant
 * @param {Object} user - User object
 * @param {string} tenantId - Tenant ID to check
 * @returns {boolean} Whether user has access to tenant
 */
export const userHasTenantAccess = (user, tenantId) => {
  if (!user || !tenantId) {
    return false;
  }
  
  // Super admin has access to all tenants
  if (user.role === 'super_admin') {
    return true;
  }
  
  // Check if user belongs to this tenant
  return user.tenantId === tenantId;
};

/**
 * Gets tenant-specific configuration
 * @param {Object} config - Base configuration
 * @param {Object} tenant - Tenant object
 * @returns {Object} Tenant-specific configuration
 */
export const getTenantConfig = (config, tenant) => {
  if (!tenant) {
    return config;
  }
  
  // Override base config with tenant-specific settings
  return {
    ...config,
    theme: tenant.theme || config.theme,
    logo: tenant.logo || config.logo,
    contactEmail: tenant.email || config.contactEmail,
    contactPhone: tenant.phone || config.contactPhone,
    address: tenant.address || config.address
  };
};

/**
 * Generates tenant-specific API endpoint
 * @param {string} baseUrl - Base API URL
 * @param {string} tenantId - Current tenant ID
 * @returns {string} Tenant-specific API URL
 */
export const getTenantApiUrl = (baseUrl, tenantId) => {
  if (!tenantId) {
    return baseUrl;
  }
  
  // Add tenant ID as a path parameter or query parameter
  if (baseUrl.includes('?')) {
    return `${baseUrl}&tenant_id=${tenantId}`;
  }
  
  return `${baseUrl}?tenant_id=${tenantId}`;
};

export default {
  addTenantId,
  addTenantFilter,
  getTenantStorageKey,
  userHasTenantAccess,
  getTenantConfig,
  getTenantApiUrl
};