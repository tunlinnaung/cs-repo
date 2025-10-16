import apiClient from '../api/apiClient';
import { Policy } from '../../domain/entities/Policy';

export class PolicyRepository {
  async getPolicies(): Promise<Policy[]> {
    const response = await apiClient.get<Policy[]>('/policies');
    return response.data;
  }

  async getPolicyById(id: string): Promise<Policy> {
    const response = await apiClient.get<Policy>(`/policies/${id}`);
    return response.data;
  }

  async createPolicy(policy: Omit<Policy, 'id'>): Promise<Policy> {
    const response = await apiClient.post<Policy>('/policies', policy);
    return response.data;
  }

  async updatePolicy(id: string, policy: Partial<Policy>): Promise<Policy> {
    const response = await apiClient.put<Policy>(`/policies/${id}`, policy);
    return response.data;
  }
}

export default new PolicyRepository();
