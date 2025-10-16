import apiClient from '../api/apiClient';
import { Payment } from '../../domain/entities/Payment';

export class PaymentRepository {
  async getPayments(): Promise<Payment[]> {
    const response = await apiClient.get<Payment[]>('/payments');
    return response.data;
  }

  async getPaymentById(id: string): Promise<Payment> {
    const response = await apiClient.get<Payment>(`/payments/${id}`);
    return response.data;
  }

  async createPayment(payment: Omit<Payment, 'id'>): Promise<Payment> {
    const response = await apiClient.post<Payment>('/payments', payment);
    return response.data;
  }

  async getPaymentHistory(policyId: string): Promise<Payment[]> {
    const response = await apiClient.get<Payment[]>(`/payments/policy/${policyId}`);
    return response.data;
  }
}

export default new PaymentRepository();
