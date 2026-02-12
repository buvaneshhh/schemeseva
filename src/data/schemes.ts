import type { Scheme, UserProfile, SchemeApplication, Notification } from '@/types';

export const schemes: Scheme[] = [
  {
    id: 'pm-kisan',
    name: 'PM Kisan Samman Nidhi',
    description: 'Income support of Rs. 6000 per year in three equal installments to all landholding farmer families across the country.',
    category: 'agriculture',
    ministry: 'Ministry of Agriculture',
    eligibilityCriteria: {
      minAge: 18,
      farmer: true,
      maxIncome: 1500000,
    },
    benefits: [
      'Rs. 6000 per year direct cash transfer',
      'Paid in 3 installments of Rs. 2000 each',
      'Direct benefit to bank account',
      'No intermediaries'
    ],
    documents: [
      'Aadhaar Card',
      'Land Ownership Documents',
      'Bank Account Details',
      'Income Certificate'
    ],
    applicationProcess: [
      'Visit nearest CSC or agriculture office',
      'Submit required documents',
      'Verification by authorities',
      'Approval and benefit disbursement'
    ],
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    stats: {
      totalBeneficiaries: 110000000,
      successRate: 95
    }
  },
  {
    id: 'ayushman-bharat',
    name: 'Ayushman Bharat PM-JAY',
    description: 'Health insurance coverage of up to Rs. 5 lakh per family per year for secondary and tertiary care hospitalization.',
    category: 'healthcare',
    ministry: 'Ministry of Health',
    eligibilityCriteria: {
      maxIncome: 500000,
      categories: ['sc', 'st', 'obc', 'general'],
    },
    benefits: [
      'Health cover up to Rs. 5 lakh per family',
      'Cashless treatment at empaneled hospitals',
      'Covers pre-existing diseases',
      'No cap on family size or age'
    ],
    documents: [
      'Aadhaar Card',
      'Ration Card / BPL Card',
      'Income Certificate',
      'Family Photograph'
    ],
    applicationProcess: [
      'Check eligibility on PM-JAY portal',
      'Visit nearest Ayushman Mitra',
      'Get e-card generated',
      'Use card at empaneled hospitals'
    ],
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&q=80',
    stats: {
      totalBeneficiaries: 50000000,
      successRate: 92
    }
  },
  {
    id: 'pm-awas-yojana',
    name: 'PM Awas Yojana (PMAY)',
    description: 'Housing for All scheme providing affordable housing to urban and rural poor with interest subsidy on home loans.',
    category: 'housing',
    ministry: 'Ministry of Housing',
    eligibilityCriteria: {
      maxIncome: 1800000,
      categories: ['sc', 'st', 'obc', 'general', 'minority'],
    },
    benefits: [
      'Interest subsidy up to 6.5% on home loan',
      'Subsidy amount up to Rs. 2.67 lakh',
      'Affordable housing units',
      'Credit linked subsidy'
    ],
    documents: [
      'Aadhaar Card',
      'Income Proof',
      'Property Documents',
      'Bank Account Statement'
    ],
    applicationProcess: [
      'Apply online through PMAY portal',
      'Submit documents at bank/CSC',
      'Application verification',
      'Subsidy disbursement to bank'
    ],
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    stats: {
      totalBeneficiaries: 30000000,
      successRate: 88
    }
  },
  {
    id: 'skill-india',
    name: 'Skill India Mission (PMKVY)',
    description: 'Free skill training and certification program to enhance employability of youth across various sectors.',
    category: 'education',
    ministry: 'Ministry of Skill Development',
    eligibilityCriteria: {
      minAge: 18,
      maxAge: 35,
      education: ['10th', '12th', 'graduate'],
    },
    benefits: [
      'Free skill training',
      'NSDC certification',
      'Placement assistance',
      'Monthly stipend during training'
    ],
    documents: [
      'Aadhaar Card',
      'Educational Certificates',
      'Bank Account Details',
      'Passport Size Photos'
    ],
    applicationProcess: [
      'Register on Skill India portal',
      'Choose training center and course',
      'Attend training program',
      'Get certified and placement support'
    ],
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
    stats: {
      totalBeneficiaries: 15000000,
      successRate: 85
    }
  },
  {
    id: 'mudra-loan',
    name: 'MUDRA Loan Scheme',
    description: 'Loans up to Rs. 10 lakh for non-corporate, non-farm small/micro enterprises without collateral.',
    category: 'business',
    ministry: 'Ministry of Finance',
    eligibilityCriteria: {
      minAge: 18,
      maxAge: 65,
      occupations: ['self-employed', 'business', 'entrepreneur'],
    },
    benefits: [
      'Loans from Rs. 50,000 to 10 lakh',
      'No collateral required',
      'Concessional interest rates',
      'Flexible repayment options'
    ],
    documents: [
      'Identity Proof',
      'Business Proof',
      'Bank Statements',
      'Project Report'
    ],
    applicationProcess: [
      'Approach any bank offering MUDRA',
      'Submit loan application',
      'Business verification',
      'Loan sanction and disbursement'
    ],
    image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&q=80',
    stats: {
      totalBeneficiaries: 25000000,
      successRate: 90
    }
  },
  {
    id: 'post-matric-scholarship',
    name: 'Post-Matric Scholarship for SC/ST',
    description: 'Scholarship for SC/ST students pursuing post-matriculation courses to reduce dropout rates.',
    category: 'education',
    ministry: 'Ministry of Social Justice',
    eligibilityCriteria: {
      categories: ['sc', 'st'],
      minAge: 15,
      maxAge: 30,
      education: ['11th', '12th', 'graduate', 'postgraduate'],
    },
    benefits: [
      'Full tuition fee reimbursement',
      'Maintenance allowance',
      'Study tour charges',
      'Thesis typing charges'
    ],
    documents: [
      'Caste Certificate',
      'Income Certificate',
      'Previous Year Marksheet',
      'Institute Verification'
    ],
    applicationProcess: [
      'Apply on National Scholarship Portal',
      'Institute verification',
      'District scrutiny',
      'Scholarship disbursement'
    ],
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
    stats: {
      totalBeneficiaries: 8000000,
      successRate: 93
    }
  },
  {
    id: 'ujjwala-yojana',
    name: 'PM Ujjwala Yojana',
    description: 'Free LPG connections to women from BPL households to provide clean cooking fuel.',
    category: 'social',
    ministry: 'Ministry of Petroleum',
    eligibilityCriteria: {
      gender: ['female'],
      maxIncome: 200000,
      categories: ['sc', 'st', 'obc', 'general'],
    },
    benefits: [
      'Free LPG connection',
      'Free first refill',
      'Stove and regulator',
      'Subsidy on subsequent refills'
    ],
    documents: [
      'BPL Ration Card',
      'Aadhaar Card',
      'Bank Account Details',
      'Passport Size Photo'
    ],
    applicationProcess: [
      'Apply at LPG distributor',
      'Submit BPL documents',
      'Verification by OMC',
      'Connection installation'
    ],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    stats: {
      totalBeneficiaries: 90000000,
      successRate: 97
    }
  },
  {
    id: 'swachh-bharat',
    name: 'Swachh Bharat Mission (Grameen)',
    description: 'Financial assistance for construction of individual household latrines in rural areas.',
    category: 'social',
    ministry: 'Ministry of Jal Shakti',
    eligibilityCriteria: {
      maxIncome: 200000,
      categories: ['sc', 'st', 'obc', 'general'],
    },
    benefits: [
      'Rs. 12,000 for toilet construction',
      'Rs. 9,000 from Centre',
      'Rs. 3,000 from State',
      'IEC support'
    ],
    documents: [
      'Aadhaar Card',
      'Bank Account Details',
      'Self-declaration',
      'Photograph of existing condition'
    ],
    applicationProcess: [
      'Apply at Gram Panchayat',
      'Verification by authorities',
      'Toilet construction',
      'Reimbursement after verification'
    ],
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80',
    stats: {
      totalBeneficiaries: 60000000,
      successRate: 94
    }
  },
  {
    id: 'atal-pension',
    name: 'Atal Pension Yojana',
    description: 'Pension scheme for unorganized sector workers providing guaranteed monthly pension after 60 years.',
    category: 'social',
    ministry: 'Ministry of Finance',
    eligibilityCriteria: {
      minAge: 18,
      maxAge: 40,
      occupations: ['unorganized', 'self-employed', 'worker'],
    },
    benefits: [
      'Monthly pension Rs. 1000-5000',
      'Government co-contribution',
      'Tax benefits under 80CCD',
      'Nominee benefits'
    ],
    documents: [
      'Aadhaar Card',
      'Bank Account Details',
      'Mobile Number',
      'Nominee Details'
    ],
    applicationProcess: [
      'Visit bank or post office',
      'Fill APY form',
      'Auto-debit setup',
      'Start contributing'
    ],
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    stats: {
      totalBeneficiaries: 40000000,
      successRate: 91
    }
  },
  {
    id: 'pm-svanidhi',
    name: 'PM SVANidhi',
    description: 'Micro-credit facility for street vendors to help them resume livelihoods post-COVID.',
    category: 'business',
    ministry: 'Ministry of Housing',
    eligibilityCriteria: {
      minAge: 18,
      maxAge: 65,
      occupations: ['street_vendor'],
    },
    benefits: [
      'Working capital loan up to Rs. 10,000',
      '7% interest subsidy',
      'No collateral required',
      'Higher loans on timely repayment'
    ],
    documents: [
      'Street Vendor Certificate',
      'Aadhaar Card',
      'Bank Account Details',
      'Vending Location Proof'
    ],
    applicationProcess: [
      'Apply through ULB or portal',
      'Vendor verification',
      'Loan sanction',
      'Direct disbursement'
    ],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    stats: {
      totalBeneficiaries: 5000000,
      successRate: 89
    }
  }
];

export const mockUser: UserProfile = {
  id: 'user-001',
  name: 'Ramesh Kumar',
  email: 'ramesh.kumar@example.com',
  phone: '9876543210',
  age: 32,
  gender: 'male',
  occupation: 'farmer',
  income: 120000,
  state: 'Uttar Pradesh',
  district: 'Varanasi',
  category: 'sc',
  education: '10th',
  maritalStatus: 'married',
  hasDisability: false,
  isFarmer: true,
  landSize: 2.5,
  familyMembers: 5
};

export const mockApplications: SchemeApplication[] = [
  {
    id: 'app-001',
    schemeId: 'pm-kisan',
    userId: 'user-001',
    status: 'approved',
    appliedDate: '2024-01-15',
    updatedDate: '2024-02-01',
    documents: [
      {
        id: 'doc-001',
        name: 'Aadhaar Card',
        type: 'identity',
        url: '/documents/aadhaar.pdf',
        uploadDate: '2024-01-15',
        verified: true
      },
      {
        id: 'doc-002',
        name: 'Land Records',
        type: 'land',
        url: '/documents/land.pdf',
        uploadDate: '2024-01-15',
        verified: true
      }
    ],
    remarks: 'Application approved. Benefits will be credited shortly.',
    expectedAmount: 6000,
    disbursedAmount: 6000
  },
  {
    id: 'app-002',
    schemeId: 'ayushman-bharat',
    userId: 'user-001',
    status: 'under_review',
    appliedDate: '2024-02-10',
    updatedDate: '2024-02-12',
    documents: [
      {
        id: 'doc-003',
        name: 'Ration Card',
        type: 'income',
        url: '/documents/ration.pdf',
        uploadDate: '2024-02-10',
        verified: true
      },
      {
        id: 'doc-004',
        name: 'Income Certificate',
        type: 'income',
        url: '/documents/income.pdf',
        uploadDate: '2024-02-10',
        verified: false
      }
    ],
    remarks: 'Under verification by district authorities.'
  },
  {
    id: 'app-003',
    schemeId: 'pm-awas-yojana',
    userId: 'user-001',
    status: 'submitted',
    appliedDate: '2024-02-13',
    updatedDate: '2024-02-13',
    documents: [
      {
        id: 'doc-005',
        name: 'Property Documents',
        type: 'property',
        url: '/documents/property.pdf',
        uploadDate: '2024-02-13',
        verified: false
      }
    ],
    remarks: 'Application submitted successfully.'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'notif-001',
    userId: 'user-001',
    title: 'Application Approved!',
    message: 'Your PM Kisan application has been approved. Rs. 6000 will be credited soon.',
    type: 'success',
    read: false,
    createdAt: '2024-02-01T10:30:00Z',
    link: '/dashboard/applications/app-001'
  },
  {
    id: 'notif-002',
    userId: 'user-001',
    title: 'Document Verification Pending',
    message: 'Please upload a clearer copy of your Income Certificate for Ayushman Bharat.',
    type: 'warning',
    read: false,
    createdAt: '2024-02-12T14:15:00Z',
    link: '/dashboard/applications/app-002'
  },
  {
    id: 'notif-003',
    userId: 'user-001',
    title: 'New Scheme Alert',
    message: 'A new education scholarship scheme has been launched that you may be eligible for.',
    type: 'info',
    read: true,
    createdAt: '2024-02-10T09:00:00Z',
    link: '/schemes/post-matric-scholarship'
  }
];

// Helper function to check eligibility
export function checkEligibility(scheme: Scheme, user: UserProfile): { eligible: boolean; reasons: string[] } {
  const criteria = scheme.eligibilityCriteria;
  const reasons: string[] = [];
  let eligible = true;

  if (criteria.minAge && user.age < criteria.minAge) {
    eligible = false;
    reasons.push(`Minimum age required: ${criteria.minAge} years`);
  }

  if (criteria.maxAge && user.age > criteria.maxAge) {
    eligible = false;
    reasons.push(`Maximum age allowed: ${criteria.maxAge} years`);
  }

  if (criteria.gender && !criteria.gender.includes('any') && !criteria.gender.includes(user.gender)) {
    eligible = false;
    reasons.push(`This scheme is for specific gender categories`);
  }

  if (criteria.maxIncome && user.income > criteria.maxIncome) {
    eligible = false;
    reasons.push(`Maximum income limit: Rs. ${criteria.maxIncome.toLocaleString()}`);
  }

  if (criteria.minIncome && user.income < criteria.minIncome) {
    eligible = false;
    reasons.push(`Minimum income required: Rs. ${criteria.minIncome.toLocaleString()}`);
  }

  if (criteria.categories && !criteria.categories.includes(user.category)) {
    eligible = false;
    reasons.push(`This scheme is for specific categories`);
  }

  if (criteria.farmer && !user.isFarmer) {
    eligible = false;
    reasons.push(`This scheme is only for farmers`);
  }

  if (criteria.disability && !user.hasDisability) {
    eligible = false;
    reasons.push(`This scheme is only for persons with disability`);
  }

  if (criteria.states && !criteria.states.includes(user.state)) {
    eligible = false;
    reasons.push(`This scheme is not available in your state`);
  }

  return { eligible, reasons };
}

// Get eligible schemes for user
export function getEligibleSchemes(user: UserProfile): Scheme[] {
  return schemes.filter(scheme => checkEligibility(scheme, user).eligible);
}

// Get scheme by ID
export function getSchemeById(id: string): Scheme | undefined {
  return schemes.find(s => s.id === id);
}

// Get applications for user
export function getUserApplications(userId: string): SchemeApplication[] {
  return mockApplications.filter(app => app.userId === userId);
}

// Get notifications for user
export function getUserNotifications(userId: string): Notification[] {
  return mockNotifications.filter(n => n.userId === userId);
}
