import { Property, Lead, Project, Agent, Testimonial, Blog, FAQItem, SearchFilter } from '../types';

// JWT helper methods
export function getStoredToken(): string | null {
  return localStorage.getItem('elysian_token');
}

export function setStoredToken(token: string) {
  localStorage.setItem('elysian_token', token);
}

export function removeStoredToken() {
  localStorage.removeItem('elysian_token');
  localStorage.removeItem('elysian_user');
}

export function getStoredUser() {
  const user = localStorage.getItem('elysian_user');
  return user ? JSON.parse(user) : null;
}

export function setStoredUser(user: any) {
  localStorage.setItem('elysian_user', JSON.stringify(user));
}

// Global Headers builder
function getHeaders(extra: Record<string, string> = {}): HeadersInit {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...extra
  };
  const token = getStoredToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

// Unified client-side requests wrapper
async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      ...getHeaders(),
      ...(options.headers as any)
    }
  });

  if (!res.ok) {
    const errText = await res.text();
    let parsedErr;
    try {
      parsedErr = JSON.parse(errText);
    } catch {
      parsedErr = { error: errText || 'Request failed' };
    }
    throw new Error(parsedErr.error || 'Server request failed');
  }

  // Handle empty or text/html outputs (like brochure/receipt files)
  const contentType = res.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return res.json() as Promise<T>;
  }
  return res.text() as unknown as T;
}

export const api = {
  // Authentication
  async login(credentials: { email: string; password: string }) {
    const data = await request<{ token: string; user: any }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
    setStoredToken(data.token);
    setStoredUser(data.user);
    return data.user;
  },

  async register(info: { name: string; email: string; password: string; role?: string }) {
    const data = await request<{ token: string; user: any }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(info)
    });
    setStoredToken(data.token);
    setStoredUser(data.user);
    return data.user;
  },

  async getMe() {
    try {
      const data = await request<{ user: any }>('/api/auth/me');
      if (data.user) {
        setStoredUser(data.user);
      }
      return data.user;
    } catch {
      removeStoredToken();
      return null;
    }
  },

  // Properties
  async getProperties(): Promise<Property[]> {
    return request<Property[]>('/api/properties');
  },

  async createProperty(property: Partial<Property>): Promise<Property> {
    return request<Property>('/api/properties', {
      method: 'POST',
      body: JSON.stringify(property)
    });
  },

  async updateProperty(id: string, property: Partial<Property>): Promise<Property> {
    return request<Property>(`/api/properties/${id}`, {
      method: 'PUT',
      body: JSON.stringify(property)
    });
  },

  async deleteProperty(id: string): Promise<{ success: boolean }> {
    return request<{ success: boolean }>(`/api/properties/${id}`, {
      method: 'DELETE'
    });
  },

  // Leads
  async getLeads(): Promise<Lead[]> {
    return request<Lead[]>('/api/leads');
  },

  async createLead(lead: Partial<Lead>): Promise<Lead> {
    return request<Lead>('/api/leads', {
      method: 'POST',
      body: JSON.stringify(lead)
    });
  },

  async updateLead(id: string, lead: Partial<Lead>): Promise<Lead> {
    return request<Lead>(`/api/leads/${id}`, {
      method: 'PUT',
      body: JSON.stringify(lead)
    });
  },

  async deleteLead(id: string): Promise<{ success: boolean }> {
    return request<{ success: boolean }>(`/api/leads/${id}`, {
      method: 'DELETE'
    });
  },

  // Bookings
  async getBookings(): Promise<any[]> {
    return request<any[]>('/api/bookings');
  },

  async createBooking(booking: { name: string; phone: string; email?: string; date: string; time?: string; propertyName?: string }): Promise<any> {
    return request<any>('/api/bookings', {
      method: 'POST',
      body: JSON.stringify(booking)
    });
  },

  async updateBookingStatus(id: string, status: 'Pending' | 'Confirmed' | 'Cancelled'): Promise<any> {
    return request<any>(`/api/bookings/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
  },

  // Payments
  async getPaymentLogs(): Promise<any[]> {
    return request<any[]>('/api/payments/logs');
  },

  async triggerCheckout(checkout: { bookingId?: string; propertyName: string; amount: number; email: string }) {
    return request<any>('/api/payments/checkout', {
      method: 'POST',
      body: JSON.stringify(checkout)
    });
  },

  // Calculators
  async getEMICalc(principal: number, rate: number, tenure: number) {
    return request<any>(`/api/calculators/emi?principal=${principal}&rate=${rate}&tenure=${tenure}`);
  },

  async getROICalc(buyPrice: number, rent: number, expenses: number) {
    return request<any>(`/api/calculators/roi?buyPrice=${buyPrice}&rent=${rent}&expenses=${expenses}`);
  },

  // AI Helpers
  async getAIRecommendations(preferences: Partial<SearchFilter>): Promise<{ propertyIds: string[]; reasoning: string }> {
    return request<any>('/api/ai/recommendations', {
      method: 'POST',
      body: JSON.stringify({ preferences })
    });
  },

  async sendChatMessage(messages: { role: 'user' | 'model'; parts: { text: string }[] }[]): Promise<{ answer: string }> {
    return request<any>('/api/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ messages })
    });
  },

  // Enterprise Controls
  async getActivityLogs(): Promise<any[]> {
    return request<any[]>('/api/admin/logs');
  },

  async getBackups(): Promise<string[]> {
    return request<string[]>('/api/admin/backups');
  },

  async createBackup(): Promise<{ success: boolean; file: string }> {
    return request<any>('/api/admin/backups/create', { method: 'POST' });
  },

  async restoreBackup(filename: string): Promise<{ success: boolean }> {
    return request<any>('/api/admin/backups/restore', {
      method: 'POST',
      body: JSON.stringify({ filename })
    });
  },

  // Static Seeding lists
  async getBlogs(): Promise<Blog[]> {
    return request<Blog[]>('/api/blogs');
  },

  async createBlog(blog: Partial<Blog>): Promise<Blog> {
    return request<Blog>('/api/blogs', {
      method: 'POST',
      body: JSON.stringify(blog)
    });
  },

  async deleteBlog(id: string): Promise<{ success: boolean }> {
    return request<{ success: boolean }>(`/api/blogs/${id}`, { method: 'DELETE' });
  },

  async getFaqs(): Promise<FAQItem[]> {
    return request<FAQItem[]>('/api/faqs');
  },

  async createFaq(faq: Partial<FAQItem>): Promise<FAQItem> {
    return request<FAQItem>('/api/faqs', {
      method: 'POST',
      body: JSON.stringify(faq)
    });
  },

  async deleteFaq(id: string): Promise<{ success: boolean }> {
    return request<{ success: boolean }>(`/api/faqs/${id}`, { method: 'DELETE' });
  },

  async getProjects(): Promise<Project[]> {
    return request<Project[]>('/api/projects');
  },

  async createProject(project: Partial<Project>): Promise<Project> {
    return request<Project>('/api/projects', {
      method: 'POST',
      body: JSON.stringify(project)
    });
  },

  async deleteProject(id: string): Promise<{ success: boolean }> {
    return request<{ success: boolean }>(`/api/projects/${id}`, { method: 'DELETE' });
  },

  async getAgents(): Promise<Agent[]> {
    return request<Agent[]>('/api/agents');
  },

  // Agent Chat Live
  async getChatHistory(propertyId: string, sessionId: string): Promise<any[]> {
    return request<any[]>(`/api/chats/${propertyId}?sessionId=${sessionId}`);
  },

  async sendChatMessageREST(message: {
    propertyId: string;
    sessionId: string;
    agentId: string;
    senderId: string;
    senderName: string;
    senderRole: 'customer' | 'agent';
    text: string;
  }): Promise<any> {
    return request<any>('/api/chats/message', {
      method: 'POST',
      body: JSON.stringify(message)
    });
  },

  async getAdminChatThreads(): Promise<any[]> {
    return request<any[]>('/api/admin/chats');
  }
};
