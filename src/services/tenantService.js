import Tenant from '../models/Tenant';

// Mock database for demo purposes
// In a real application, this would be replaced with API calls to a backend
const mockTenants = [
  new Tenant({
    id: '1',
    name: 'Modern Cuts',
    subdomain: 'moderncuts',
    email: 'admin@moderncuts.com',
    phone: '+251911234567',
    address: 'Addis Ababa, Ethiopia',
    logo: 'https://via.placeholder.com/200x80?text=Modern+Cuts',
    theme: {
      primaryColor: '#2E3B55',
      secondaryColor: '#FF5722',
      fontFamily: 'Poppins, sans-serif',
      darkMode: false
    }
  }),
  new Tenant({
    id: '2',
    name: 'Classic Barber',
    subdomain: 'classicbarber',
    email: 'admin@classicbarber.com',
    phone: '+251922345678',
    address: 'Bahir Dar, Ethiopia',
    logo: 'https://via.placeholder.com/200x80?text=Classic+Barber',
    theme: {
      primaryColor: '#8B4513',
      secondaryColor: '#FFD700',
      fontFamily: 'Merriweather, serif',
      darkMode: true
    }
  }),
  new Tenant({
    id: '3',
    name: 'Style Studio',
    subdomain: 'stylestudio',
    email: 'admin@stylestudio.com',
    phone: '+251933456789',
    address: 'Hawassa, Ethiopia',
    logo: 'https://via.placeholder.com/200x80?text=Style+Studio',
    theme: {
      primaryColor: '#6A1B9A',
      secondaryColor: '#00BCD4',
      fontFamily: 'Montserrat, sans-serif',
      darkMode: false
    }
  })
];

/**
 * Get tenant by ID
 * @param {string} id - Tenant ID
 * @returns {Promise<Tenant|null>} Tenant object or null if not found
 */
export const getTenantById = async (id) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const tenant = mockTenants.find(t => t.id === id);
  return tenant || null;
};

/**
 * Get tenant by subdomain
 * @param {string} subdomain - Tenant subdomain
 * @returns {Promise<Tenant|null>} Tenant object or null if not found
 */
export const getTenantFromSubdomain = async (subdomain) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const tenant = mockTenants.find(t => t.subdomain.toLowerCase() === subdomain.toLowerCase());
  return tenant || null;
};

/**
 * Create a new tenant
 * @param {Object} tenantData - Tenant data
 * @returns {Promise<Tenant>} Created tenant
 */
export const createTenant = async (tenantData) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Generate a new ID
  const newId = (mockTenants.length + 1).toString();
  
  // Create new tenant
  const newTenant = new Tenant({
    ...tenantData,
    id: newId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  
  // Validate tenant data
  const validation = newTenant.validate();
  if (!validation.isValid) {
    throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
  }
  
  // Check if subdomain is already taken
  const existingTenant = mockTenants.find(t => 
    t.subdomain.toLowerCase() === newTenant.subdomain.toLowerCase()
  );
  
  if (existingTenant) {
    throw new Error('Subdomain is already taken');
  }
  
  // Add to mock database
  mockTenants.push(newTenant);
  
  return newTenant;
};

/**
 * Update tenant data
 * @param {string} id - Tenant ID
 * @param {Object} updates - Fields to update
 * @returns {Promise<Tenant|null>} Updated tenant or null if not found
 */
export const updateTenant = async (id, updates) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const tenantIndex = mockTenants.findIndex(t => t.id === id);
  
  if (tenantIndex === -1) {
    return null;
  }
  
  // Get current tenant
  const currentTenant = mockTenants[tenantIndex];
  
  // Create updated tenant
  const updatedTenant = new Tenant({
    ...currentTenant,
    ...updates,
    updatedAt: new Date().toISOString()
  });
  
  // Validate tenant data
  const validation = updatedTenant.validate();
  if (!validation.isValid) {
    throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
  }
  
  // Check if subdomain is being changed and is already taken
  if (
    updates.subdomain &&
    updates.subdomain !== currentTenant.subdomain &&
    mockTenants.some(t => 
      t.id !== id && 
      t.subdomain.toLowerCase() === updates.subdomain.toLowerCase()
    )
  ) {
    throw new Error('Subdomain is already taken');
  }
  
  // Update in mock database
  mockTenants[tenantIndex] = updatedTenant;
  
  return updatedTenant;
};

/**
 * Delete tenant
 * @param {string} id - Tenant ID
 * @returns {Promise<boolean>} Success status
 */
export const deleteTenant = async (id) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const tenantIndex = mockTenants.findIndex(t => t.id === id);
  
  if (tenantIndex === -1) {
    return false;
  }
  
  // Remove from mock database
  mockTenants.splice(tenantIndex, 1);
  
  return true;
};

/**
 * Get all tenants (admin function)
 * @returns {Promise<Array<Tenant>>} List of all tenants
 */
export const getAllTenants = async () => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return [...mockTenants];
};

/**
 * Create a trial tenant account
 * @param {Object} tenantData - Basic tenant data
 * @returns {Promise<Tenant>} Created tenant
 */
export const createTrialTenant = async (tenantData) => {
  // Set trial-specific properties
  const trialTenantData = {
    ...tenantData,
    subscription: {
      plan: 'trial',
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days trial
      status: 'active'
    }
  };
  
  return createTenant(trialTenantData);
};

/**
 * Update tenant subscription
 * @param {string} id - Tenant ID
 * @param {Object} subscriptionData - New subscription data
 * @returns {Promise<Tenant|null>} Updated tenant or null if not found
 */
export const updateTenantSubscription = async (id, subscriptionData) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const tenantIndex = mockTenants.findIndex(t => t.id === id);
  
  if (tenantIndex === -1) {
    return null;
  }
  
  // Get current tenant
  const currentTenant = mockTenants[tenantIndex];
  
  // Update subscription
  const updatedTenant = new Tenant({
    ...currentTenant,
    subscription: {
      ...currentTenant.subscription,
      ...subscriptionData
    },
    updatedAt: new Date().toISOString()
  });
  
  // Update in mock database
  mockTenants[tenantIndex] = updatedTenant;
  
  return updatedTenant;
};

export default {
  getTenantById,
  getTenantFromSubdomain,
  createTenant,
  updateTenant,
  deleteTenant,
  getAllTenants,
  createTrialTenant,
  updateTenantSubscription
};