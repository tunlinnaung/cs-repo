import apiClient from '../api/apiClient';
import { Claim } from '../../domain/entities/Claim';

export class ClaimRepository {
  async getClaims(): Promise<Claim[]> {
    const response = await apiClient.get<Claim[]>('/claims');
    return response.data;
  }

  async getClaimById(id: string): Promise<Claim> {
    const response = await apiClient.get<Claim>(`/claims/${id}`);
    return response.data;
  }

  async submitClaim(claim: Omit<Claim, 'id'>): Promise<Claim> {
    const response = await apiClient.post<Claim>('/claims', claim);
    return response.data;
  }

  async updateClaimStatus(id: string, status: string): Promise<Claim> {
    const response = await apiClient.patch<Claim>(`/claims/${id}/status`, { status });
    return response.data;
  }
}

export default new ClaimRepository();
