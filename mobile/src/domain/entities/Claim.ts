export interface Claim {
  id: string;
  policyId: string;
  claimNumber: string;
  claimTypeId: number;
  claimType?: {
    id: number;
    name: string;
    description: string;
  };
  amount: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Processing';
  submittedDate: string;
  description: string;
}
