import type { Property } from "@shared/schema";

// Utility functions for property data formatting and calculations
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0
  }).format(price);
};

export const formatSquareFeet = (sqft: number): string => {
  return new Intl.NumberFormat('en-CA').format(sqft) + " sq ft";
};

export const calculateDownPaymentBoost = (price: number): number => {
  // Calculate 1.5% of property price as down payment boost
  return Math.round(price * 0.015);
};

export const calculateMortgagePayment = (
  price: number, 
  downPaymentPercent: number = 0.1, 
  interestRate: number = 0.0625, 
  years: number = 25
): number => {
  const principal = price * (1 - downPaymentPercent);
  const monthlyRate = interestRate / 12;
  const numPayments = years * 12;
  
  const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
    (Math.pow(1 + monthlyRate, numPayments) - 1);
  
  return Math.round(monthlyPayment);
};

export const calculatePropertyTax = (price: number): number => {
  // Using approximate Toronto property tax rate of 0.74%
  return Math.round((price * 0.0074) / 12);
};

export const getPropertyTypeIcon = (propertyType: string): string => {
  const icons: Record<string, string> = {
    'Detached': '🏠',
    'Semi-Detached': '🏡',
    'Condo Apt': '🏢',
    'Townhouse': '🏘️',
    'Multiplex': '🏬'
  };
  
  return icons[propertyType] || '🏠';
};

export const filterProperties = (
  properties: Property[], 
  filters: {
    city?: string;
    priceMin?: number;
    priceMax?: number;
    propertyType?: string;
    bedrooms?: number;
    bathrooms?: number;
  }
): Property[] => {
  return properties.filter(property => {
    if (filters.city && property.city.toLowerCase() !== filters.city.toLowerCase()) {
      return false;
    }
    
    if (filters.priceMin && property.price < filters.priceMin) {
      return false;
    }
    
    if (filters.priceMax && property.price > filters.priceMax) {
      return false;
    }
    
    if (filters.propertyType && filters.propertyType !== 'All Types' && 
        property.propertyType !== filters.propertyType) {
      return false;
    }
    
    if (filters.bedrooms && property.bedrooms < filters.bedrooms) {
      return false;
    }
    
    if (filters.bathrooms && property.bathrooms < filters.bathrooms) {
      return false;
    }
    
    return true;
  });
};

export const sortProperties = (
  properties: Property[], 
  sortBy: 'price-asc' | 'price-desc' | 'size-asc' | 'size-desc' | 'newest' = 'newest'
): Property[] => {
  const sorted = [...properties];
  
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'size-asc':
      return sorted.sort((a, b) => a.squareFeet - b.squareFeet);
    case 'size-desc':
      return sorted.sort((a, b) => b.squareFeet - a.squareFeet);
    case 'newest':
    default:
      return sorted.sort((a, b) => 
        new Date(b.listingDate || 0).getTime() - new Date(a.listingDate || 0).getTime()
      );
  }
};

export const getPropertySearchUrl = (filters: Record<string, any>): string => {
  const params = new URLSearchParams();
  
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, value.toString());
    }
  });
  
  return `/search?${params.toString()}`;
};

export const generatePropertySlug = (property: Property): string => {
  const addressSlug = property.address
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  
  const citySlug = property.city
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  
  return `${addressSlug}-${citySlug}-${property.id}`;
};
