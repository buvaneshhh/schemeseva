// User Profile Types
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  occupation: string;
  income: number;
  state: string;
  district: string;
  category: 'general' | 'sc' | 'st' | 'obc' | 'minority';
  education: string;
  maritalStatus: 'single' | 'married' | 'widowed' | 'divorced';
  hasDisability: boolean;
  isFarmer: boolean;
  landSize?: number;
  familyMembers: number;
}

// Scheme Types
export interface Scheme {
  id: string;
  name: string;
  description: string;
  category: 'education' | 'healthcare' | 'agriculture' | 'housing' | 'business' | 'social';
  ministry: string;
  eligibilityCriteria: EligibilityCriteria;
  benefits: string[];
  documents: string[];
  applicationProcess: string[];
  deadline?: string;
  image: string;
  stats: {
    totalBeneficiaries: number;
    successRate: number;
  };
}

export interface EligibilityCriteria {
  minAge?: number;
  maxAge?: number;
  gender?: ('male' | 'female' | 'other' | 'any')[];
  occupations?: string[];
  maxIncome?: number;
  minIncome?: number;
  states?: string[];
  categories?: string[];
  education?: string[];
  maritalStatus?: string[];
  disability?: boolean;
  farmer?: boolean;
  minLandSize?: number;
  maxLandSize?: number;
}

// Application Types
export interface SchemeApplication {
  id: string;
  schemeId: string;
  userId: string;
  status: 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'disbursed';
  appliedDate: string;
  updatedDate: string;
  documents: UploadedDocument[];
  remarks?: string;
  expectedAmount?: number;
  disbursedAmount?: number;
}

export interface UploadedDocument {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadDate: string;
  verified: boolean;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  link?: string;
}

// Dashboard Types
export interface DashboardStats {
  eligibleSchemes: number;
  appliedSchemes: number;
  approvedApplications: number;
  pendingApplications: number;
  totalBenefits: number;
}

// Eligibility Check Types
export interface EligibilityCheck {
  userProfile: Partial<UserProfile>;
  matchedSchemes: Scheme[];
  partiallyMatchedSchemes: Scheme[];
  timestamp: string;
}

// Filter Types
export interface SchemeFilters {
  category?: string;
  state?: string;
  incomeRange?: [number, number];
  ageRange?: [number, number];
  searchQuery?: string;
}
