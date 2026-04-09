export type PipelineStage = 'New' | 'Contacted' | 'Touring' | 'Closed' | 'Lost';

export type ClientTag = 
  | 'Buyer' 
  | 'Seller' 
  | 'Investor' 
  | 'Luxury' 
  | 'Relocation' 
  | 'Pre-Approved' 
  | 'First-Time'
  | 'Commercial';

export type ActivityType = 'Call' | 'Email' | 'Meeting' | 'Tour Note' | 'SMS' | 'Stage Change';

export interface ActivityLog {
  id: string;
  clientId: string;
  type: ActivityType;
  summary: string;
  details?: string;
  timestamp: string;
  agentName: string;
}

export interface Property {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  imageUrl: string;
  status: 'Active' | 'Under Contract' | 'Sold';
  propertyType: 'Single Family' | 'Condo' | 'Townhouse' | 'Multi-Family' | 'Luxury Estate';
  description: string;
}

export interface ScheduledTour {
  id: string;
  clientId: string;
  propertyId: string;
  propertyTitle: string;
  propertyAddress: string;
  scheduledAt: string; // ISO string or readable date
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  notes?: string;
}

export interface Client {
  id: string;
  name: string;
  avatarUrl?: string;
  email: string;
  phone: string;
  stage: PipelineStage;
  dealValue: number;
  budgetMin: number;
  budgetMax: number;
  preferredLocations: string[];
  preferredPropertyTypes: string[];
  tags: ClientTag[];
  leadScore: number; // 0 - 100
  createdAt: string;
  lastActivityAt: string;
  nextFollowUpDate: string;
  notes: string;
  assignedAgent: string;
  savedPropertyIds: string[];
  tours: ScheduledTour[];
  activities: ActivityLog[];
}

export type ViewMode = 'kanban' | 'table' | 'properties' | 'analytics';

export interface FilterOptions {
  searchQuery: string;
  stage: PipelineStage | 'All';
  tag: ClientTag | 'All';
  minBudget: number;
  maxBudget: number;
  sortBy: 'lastActivity' | 'dealValue' | 'leadScore' | 'name';
  sortOrder: 'asc' | 'desc';
}
