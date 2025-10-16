export interface Policy {
  id: string;
  policyNumber: string;
  type: string;
  coverage: number;
  premium: number;
  status: 'Active' | 'Pending' | 'Expired';
  startDate: string;
  endDate: string;
}
