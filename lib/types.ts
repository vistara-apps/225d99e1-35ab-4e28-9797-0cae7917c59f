export interface User {
  userId: string;
  username: string;
  walletAddress: string;
  subscriptionTier: 'free' | 'chefs-kiss' | 'master-producer';
  createdAt: Date;
}

export interface Sample {
  sampleId: string;
  title: string;
  artist: string;
  genre: string;
  mood: string;
  tempo: number;
  key: string;
  sampleType: 'loop' | 'one-shot' | 'vocal' | 'drum' | 'melody';
  audioUrl: string;
  rightsOwnerId: string;
  licenseTerms: LicenseTerms;
  duration: number;
  tags: string[];
  price: number;
  isLicensed?: boolean;
}

export interface LicenseTerms {
  type: 'basic' | 'premium' | 'exclusive';
  price: number;
  royaltyPercentage: number;
  commercialUse: boolean;
  creditRequired: boolean;
  exclusivityPeriod?: number;
}

export interface RightsOwner {
  ownerId: string;
  name: string;
  contactInfo: string;
  walletAddress: string;
}

export interface Project {
  projectId: string;
  userId: string;
  title: string;
  description: string;
  createdAt: Date;
  samples: SampleInProject[];
}

export interface SampleInProject {
  projectSampleId: string;
  projectId: string;
  sampleId: string;
  sample: Sample;
  usageStartsAt?: number;
  usageEndsAt?: number;
  royaltySplit: number;
  isLicensed: boolean;
}

export interface License {
  licenseId: string;
  sampleInProjectId: string;
  userId: string;
  licenseeWallet: string;
  termsHash: string;
  status: 'pending' | 'active' | 'expired';
  createdAt: Date;
}

export interface FilterOptions {
  genre?: string;
  mood?: string;
  tempo?: [number, number];
  key?: string;
  sampleType?: string;
  priceRange?: [number, number];
}

export interface SamplePack {
  packId: string;
  title: string;
  description: string;
  theme: string;
  samples: Sample[];
  price: number;
  imageUrl: string;
  tags: string[];
}
