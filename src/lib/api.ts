import { useAuthStore } from '@/store/authStore';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

class ApiClient {
  private getHeaders() {
    const token = useAuthStore.getState().token;
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    };
  }

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}/api${endpoint}`;
    
    const config: RequestInit = {
      headers: this.getHeaders(),
      ...options
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Network error' }));
        throw new Error(error.error || `HTTP ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }

  async register(name: string, email: string, password: string) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });
  }

  // Operations endpoints
  async getOperations(params?: { page?: number; limit?: number; status?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', params.page.toString());
    if (params?.limit) searchParams.set('limit', params.limit.toString());
    if (params?.status) searchParams.set('status', params.status);
    
    const query = searchParams.toString();
    return this.request(`/operations${query ? `?${query}` : ''}`);
  }

  async createOperation(data: any) {
    return this.request('/operations', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async getOperation(id: string) {
    return this.request(`/operations/${id}`);
  }

  async updateOperation(id: string, data: any) {
    return this.request(`/operations/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async deleteOperation(id: string) {
    return this.request(`/operations/${id}`, {
      method: 'DELETE'
    });
  }

  // Messages endpoints
  async getMessages(operationId?: string) {
    const query = operationId ? `?operationId=${operationId}` : '';
    return this.request(`/messages${query}`);
  }

  async sendMessage(content: string, operationId?: string) {
    return this.request('/messages', {
      method: 'POST',
      body: JSON.stringify({ content, operationId })
    });
  }

  // Payments endpoints
  async getPayments(params?: { page?: number; limit?: number }) {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', params.page.toString());
    if (params?.limit) searchParams.set('limit', params.limit.toString());
    
    const query = searchParams.toString();
    return this.request(`/payments${query ? `?${query}` : ''}`);
  }

  async createPayment(data: any) {
    return this.request('/payments', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  // Admin endpoints
  async getAdminOperations(params?: any) {
    const searchParams = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
      if (value) searchParams.set(key, value.toString());
    });
    
    const query = searchParams.toString();
    return this.request(`/admin/operations${query ? `?${query}` : ''}`);
  }

  async bulkUpdateOperations(data: any) {
    return this.request('/admin/operations', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async getOffers() {
    return this.request('/admin/offers');
  }

  async createOffer(data: any) {
    return this.request('/admin/offers', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async getSettings() {
    return this.request('/admin/settings');
  }

  async updateSetting(data: any) {
    return this.request('/admin/settings', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
}

export const apiClient = new ApiClient();
