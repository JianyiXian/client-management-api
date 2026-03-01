import { IClient, IFamilyMember } from '../types/client';

const API_BASE = '/api/clients';

export const api = {
  getClients: async (): Promise<IClient[]> => {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error('Failed to fetch clients');
    return res.json();
  },

  getClient: async (id: string): Promise<IClient> => {
    const res = await fetch(`${API_BASE}/${id}`);
    if (!res.ok) throw new Error('Failed to fetch client');
    return res.json();
  },

  createClient: async (data: Partial<IClient>): Promise<IClient> => {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to create client');
    }
    return res.json();
  },

  updateClient: async (id: string, data: Partial<IClient>): Promise<IClient> => {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to update client');
    }
    return res.json();
  },

  deleteClient: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete client');
  },

  addFamilyMember: async (clientId: string, data: Partial<IFamilyMember>): Promise<IClient> => {
    const res = await fetch(`${API_BASE}/${clientId}/family-members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to add family member');
    }
    return res.json();
  },

  updateFamilyMember: async (clientId: string, memberId: string, data: Partial<IFamilyMember>): Promise<IClient> => {
    const res = await fetch(`${API_BASE}/${clientId}/family-members/${memberId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to update family member');
    }
    return res.json();
  },

  deleteFamilyMember: async (clientId: string, memberId: string): Promise<IClient> => {
    const res = await fetch(`${API_BASE}/${clientId}/family-members/${memberId}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete family member');
    return res.json();
  },
};
