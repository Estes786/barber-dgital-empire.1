// Barbershop DNA - Frontend JavaScript
// Version: 1.0.0

console.log('🔥 Barbershop DNA - Initialized!');

// Global app state
const BarbershopDNA = {
  version: '1.0.0',
  apiBaseUrl: window.location.origin + '/api',
  
  // Utility: Show loading spinner
  showLoading: (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.innerHTML = `
        <div class="flex items-center justify-center py-12">
          <i class="fas fa-spinner fa-spin text-4xl text-yellow-500"></i>
          <span class="ml-4 text-gray-600">Loading...</span>
        </div>
      `;
    }
  },
  
  // Utility: Show error message
  showError: (elementId, message) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.innerHTML = `
        <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <i class="fas fa-exclamation-circle mr-2"></i>
          <strong>Error:</strong> ${message}
        </div>
      `;
    }
  },
  
  // Utility: Format currency to IDR
  formatCurrency: (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  },
  
  // Utility: Format date
  formatDate: (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  },
  
  // API: Get health status
  checkHealth: async () => {
    try {
      const response = await fetch(`${BarbershopDNA.apiBaseUrl}/health`);
      const data = await response.json();
      console.log('API Health:', data);
      return data;
    } catch (error) {
      console.error('Health check failed:', error);
      return null;
    }
  },
  
  // API: Get all barbers
  getBarbers: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = `${BarbershopDNA.apiBaseUrl}/barbers${queryParams ? '?' + queryParams : ''}`;
      const response = await fetch(url);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching barbers:', error);
      throw error;
    }
  },
  
  // API: Get barber by ID
  getBarberById: async (id) => {
    try {
      const response = await fetch(`${BarbershopDNA.apiBaseUrl}/barbers/${id}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Error fetching barber ${id}:`, error);
      throw error;
    }
  },
  
  // UI: Toast notification
  showToast: (message, type = 'success') => {
    const colors = {
      success: 'bg-green-500',
      error: 'bg-red-500',
      warning: 'bg-yellow-500',
      info: 'bg-blue-500'
    };
    
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 ${colors[type]} text-white px-6 py-4 rounded-lg shadow-lg z-50 animate-fadeIn`;
    toast.innerHTML = `
      <div class="flex items-center">
        <i class="fas fa-check-circle mr-3"></i>
        <span>${message}</span>
      </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },
  
  // Initialize app
  init: async () => {
    console.log('🚀 Barbershop DNA App Starting...');
    
    // Check API health
    const health = await BarbershopDNA.checkHealth();
    if (health && health.status === 'ok') {
      console.log('✅ API Connected:', health.service);
    } else {
      console.warn('⚠️ API connection issue');
    }
    
    // Add smooth scroll to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
    
    // Add fade-in animation to elements
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });
    
    console.log('✅ Barbershop DNA App Ready!');
  }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', BarbershopDNA.init);
} else {
  BarbershopDNA.init();
}

// Expose to global scope
window.BarbershopDNA = BarbershopDNA;
