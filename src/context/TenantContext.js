import React, { createContext, useContext, useState, useEffect } from 'react';
import { getTenantFromSubdomain, getTenantById } from '../services/tenantService';

// Create tenant context
export const TenantContext = createContext();

// Custom hook to use tenant context
export const useTenant = () => useContext(TenantContext);

// Tenant provider component
export const TenantProvider = ({ children }) => {
  const [currentTenant, setCurrentTenant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load tenant based on subdomain or from localStorage
  useEffect(() => {
    const loadTenant = async () => {
      try {
        setLoading(true);
        
        // First check if we have a tenant ID in localStorage
        const storedTenantId = localStorage.getItem('tenantId');
        
        if (storedTenantId) {
          const tenant = await getTenantById(storedTenantId);
          if (tenant) {
            setCurrentTenant(tenant);
            setLoading(false);
            return;
          }
        }
        
        // If no stored tenant or it's invalid, try to get from subdomain
        const hostname = window.location.hostname;
        
        // For local development, we can use subdomains like tenant1.localhost:3000
        // In production, this would be tenant1.yourdomain.com
        const subdomain = hostname.split('.')[0];
        
        if (subdomain && subdomain !== 'www' && subdomain !== 'localhost') {
          const tenant = await getTenantFromSubdomain(subdomain);
          if (tenant) {
            setCurrentTenant(tenant);
            localStorage.setItem('tenantId', tenant.id);
          } else {
            setError('Tenant not found');
          }
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Error loading tenant:', err);
        setError('Failed to load tenant information');
        setLoading(false);
      }
    };

    loadTenant();
  }, []);

  // Apply tenant theme to the document
  useEffect(() => {
    if (currentTenant && currentTenant.theme) {
      const { primaryColor, secondaryColor, fontFamily, darkMode } = currentTenant.theme;
      
      // Apply theme variables to CSS
      document.documentElement.style.setProperty('--primary-color', primaryColor);
      document.documentElement.style.setProperty('--secondary-color', secondaryColor);
      document.documentElement.style.setProperty('--font-family', fontFamily);
      
      // Apply dark mode if enabled
      if (darkMode) {
        document.body.classList.add('dark-mode');
      } else {
        document.body.classList.remove('dark-mode');
      }
      
      // Set favicon if tenant has a custom one
      if (currentTenant.favicon) {
        const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
        link.type = 'image/x-icon';
        link.rel = 'shortcut icon';
        link.href = currentTenant.favicon;
        document.getElementsByTagName('head')[0].appendChild(link);
      }
    }
  }, [currentTenant]);

  // Change tenant (for admin purposes or when user switches tenants)
  const changeTenant = async (tenantId) => {
    try {
      setLoading(true);
      const tenant = await getTenantById(tenantId);
      if (tenant) {
        setCurrentTenant(tenant);
        localStorage.setItem('tenantId', tenant.id);
      } else {
        setError('Tenant not found');
      }
      setLoading(false);
    } catch (err) {
      console.error('Error changing tenant:', err);
      setError('Failed to change tenant');
      setLoading(false);
    }
  };

  // Clear tenant data (for logout)
  const clearTenant = () => {
    setCurrentTenant(null);
    localStorage.removeItem('tenantId');
  };

  return (
    <TenantContext.Provider
      value={{
        currentTenant,
        loading,
        error,
        changeTenant,
        clearTenant
      }}
    >
      {children}
    </TenantContext.Provider>
  );
};

export default TenantProvider;