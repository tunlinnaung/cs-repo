export interface Payment {
  id: string;
  policyId: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Failed';
  method: string;
  date: string;
  description: string;
}
