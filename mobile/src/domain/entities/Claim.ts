export interface Claim {
  id: string;
  policyId: string;
  claimNumber: string;
  type: string;
  amount: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Processing';
  submittedDate: string;
  description: string;
}
