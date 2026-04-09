import { Client, Property } from '../types';

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'Modern Sunset Villa',
    address: '742 Evergreen Terrace',
    city: 'Austin',
    state: 'TX',
    zip: '78701',
    price: 1250000,
    beds: 4,
    baths: 3.5,
    sqft: 3400,
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    status: 'Active',
    propertyType: 'Luxury Estate',
    description: 'Contemporary estate with custom pool, panoramic skyline views, open concept floorplan, and smart home integration.'
  },
  {
    id: 'prop-2',
    title: 'Oakwood Heights Heights Home',
    address: '1208 Crestview Drive',
    city: 'Austin',
    state: 'TX',
    zip: '78704',
    price: 850000,
    beds: 3,
    baths: 2.5,
    sqft: 2250,
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    status: 'Active',
    propertyType: 'Single Family',
    description: 'Renovated bungalow featuring gourmet kitchen, white oak floors, large private backyard with outdoor kitchen.'
  },
  {
    id: 'prop-3',
    title: 'Downtown Skyline Penthouse',
    address: '301 Congress Ave #2804',
    city: 'Austin',
    state: 'TX',
    zip: '78701',
    price: 2100000,
    beds: 2,
    baths: 3,
    sqft: 2800,
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    status: 'Active',
    propertyType: 'Condo',
    description: 'Corner unit penthouse with floor-to-ceiling glass, private terrace, 24-hour concierge, and resort-style pool.'
  },
  {
    id: 'prop-4',
    title: 'Barton Creek Modern Townhome',
    address: '4509 Barton Springs Rd',
    city: 'Austin',
    state: 'TX',
    zip: '78746',
    price: 695000,
    beds: 3,
    baths: 2.5,
    sqft: 1980,
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
    status: 'Active',
    propertyType: 'Townhouse',
    description: 'Energy-efficient urban retreat walking distance to greenbelt trails, private garage, stainless appliances.'
  },
  {
    id: 'prop-5',
    title: 'Westlake Hills Heritage Estate',
    address: '3204 Westlake Dr',
    city: 'Austin',
    state: 'TX',
    zip: '78746',
    price: 3450000,
    beds: 5,
    baths: 5.5,
    sqft: 5600,
    imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
    status: 'Under Contract',
    propertyType: 'Luxury Estate',
    description: 'Gated Hill Country sanctuary with infinity edge pool, guest house, 3-car garage, and top-rated Eanes ISD schools.'
  },
  {
    id: 'prop-6',
    title: 'Mueller Community Family Home',
    address: '1802 Simond Ave',
    city: 'Austin',
    state: 'TX',
    zip: '78723',
    price: 775000,
    beds: 4,
    baths: 3,
    sqft: 2550,
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
    status: 'Active',
    propertyType: 'Single Family',
    description: 'Solar-powered modern craftsman near parks, retail, and community pools. Open floor plan with abundant natural light.'
  }
];

export const INITIAL_CLIENTS: Client[] = [
  {
    id: 'client-101',
    name: 'Marcus Vance',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    email: 'marcus.vance@techcorp.io',
    phone: '(512) 892-3401',
    stage: 'Touring',
    dealValue: 1250000,
    budgetMin: 1000000,
    budgetMax: 1400000,
    preferredLocations: ['Austin - Downtown', 'Austin - Westlake'],
    preferredPropertyTypes: ['Luxury Estate', 'Single Family'],
    tags: ['Buyer', 'Luxury', 'Pre-Approved'],
    leadScore: 92,
    createdAt: '2026-07-10T09:00:00Z',
    lastActivityAt: '2026-08-06T15:30:00Z',
    nextFollowUpDate: '2026-08-08T10:00:00Z',
    notes: 'Relocating from California for VP Role. Needs move-in ready home by September. Prefers pool and high ceilings.',
    assignedAgent: 'Sarah Jenkins',
    savedPropertyIds: ['prop-1', 'prop-3'],
    tours: [
      {
        id: 'tour-1',
        clientId: 'client-101',
        propertyId: 'prop-1',
        propertyTitle: 'Modern Sunset Villa',
        propertyAddress: '742 Evergreen Terrace',
        scheduledAt: '2026-08-08T14:00:00Z',
        status: 'Upcoming',
        notes: 'Client wants to inspect garage size and master suite sunset orientation.'
      }
    ],
    activities: [
      {
        id: 'act-1',
        clientId: 'client-101',
        type: 'Meeting',
        summary: 'Initial consultation & Pre-Approval review',
        details: 'Confirmed $1.4M pre-approval letter from Chase Private Client. Wants 4+ beds.',
        timestamp: '2026-07-12T11:00:00Z',
        agentName: 'Sarah Jenkins'
      },
      {
        id: 'act-2',
        clientId: 'client-101',
        type: 'Tour Note',
        summary: 'Toured 301 Congress Ave Penthouse',
        details: 'Loved the view, but felt balcony was slightly small for entertaining. Rating: 7.5/10.',
        timestamp: '2026-08-02T16:00:00Z',
        agentName: 'Sarah Jenkins'
      },
      {
        id: 'act-3',
        clientId: 'client-101',
        type: 'Call',
        summary: 'Follow-up regarding Sunset Villa tour',
        details: 'Scheduled Saturday 2 PM tour for 742 Evergreen Terrace. Marcus is bringing his spouse.',
        timestamp: '2026-08-06T15:30:00Z',
        agentName: 'Sarah Jenkins'
      }
    ]
  },
  {
    id: 'client-102',
    name: 'Elena & David Rostova',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    email: 'elena.rostova@designstudio.com',
    phone: '(512) 441-9012',
    stage: 'Contacted',
    dealValue: 850000,
    budgetMin: 750000,
    budgetMax: 900000,
    preferredLocations: ['Austin - South Congress', 'Austin - Crestview'],
    preferredPropertyTypes: ['Single Family', 'Townhouse'],
    tags: ['Buyer', 'First-Time', 'Pre-Approved'],
    leadScore: 78,
    createdAt: '2026-07-28T14:15:00Z',
    lastActivityAt: '2026-08-05T11:20:00Z',
    nextFollowUpDate: '2026-08-07T16:00:00Z',
    notes: 'Young couple expecting first child. Looking for walkable neighborhood with great backyard.',
    assignedAgent: 'Sarah Jenkins',
    savedPropertyIds: ['prop-2', 'prop-4'],
    tours: [],
    activities: [
      {
        id: 'act-4',
        clientId: 'client-102',
        type: 'Call',
        summary: 'Discovery Call',
        details: 'Discussed timeline (October move-in). Sent list of 4 recommended homes in 78704.',
        timestamp: '2026-07-29T10:00:00Z',
        agentName: 'Sarah Jenkins'
      },
      {
        id: 'act-5',
        clientId: 'client-102',
        type: 'Email',
        summary: 'Sent Oakwood Heights property packet',
        details: 'Elena opened packet 3 times. Expressed strong interest in 1208 Crestview Drive.',
        timestamp: '2026-08-05T11:20:00Z',
        agentName: 'Sarah Jenkins'
      }
    ]
  },
  {
    id: 'client-103',
    name: 'Apex Horizon Investments',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    email: 'acquisitions@apexhorizon.com',
    phone: '(512) 900-8811',
    stage: 'New',
    dealValue: 3450000,
    budgetMin: 2500000,
    budgetMax: 5000000,
    preferredLocations: ['Austin - Westlake', 'Austin - Central'],
    preferredPropertyTypes: ['Luxury Estate', 'Multi-Family'],
    tags: ['Investor', 'Commercial', 'Luxury'],
    leadScore: 85,
    createdAt: '2026-08-06T18:00:00Z',
    lastActivityAt: '2026-08-06T18:00:00Z',
    nextFollowUpDate: '2026-08-07T09:00:00Z',
    notes: 'Inbound web lead inquiring about off-market luxury multi-family or high-end residential flip opportunities.',
    assignedAgent: 'Sarah Jenkins',
    savedPropertyIds: ['prop-5'],
    tours: [],
    activities: [
      {
        id: 'act-6',
        clientId: 'client-103',
        type: 'Email',
        summary: 'Inbound Web Inquiry',
        details: 'Submitted contact form for luxury portfolio acquisitions.',
        timestamp: '2026-08-06T18:00:00Z',
        agentName: 'System Automation'
      }
    ]
  },
  {
    id: 'client-104',
    name: 'Sophia Sterling',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    email: 's.sterling@architects.org',
    phone: '(512) 330-7711',
    stage: 'Closed',
    dealValue: 2100000,
    budgetMin: 1800000,
    budgetMax: 2200000,
    preferredLocations: ['Austin - Downtown'],
    preferredPropertyTypes: ['Condo'],
    tags: ['Buyer', 'Luxury'],
    leadScore: 98,
    createdAt: '2026-05-15T08:30:00Z',
    lastActivityAt: '2026-08-01T14:00:00Z',
    nextFollowUpDate: '2026-09-01T09:00:00Z',
    notes: 'Closed on Downtown Skyline Penthouse! Commission earned $63,000. Send anniversary gift hamper in 6 months.',
    assignedAgent: 'Sarah Jenkins',
    savedPropertyIds: ['prop-3'],
    tours: [
      {
        id: 'tour-2',
        clientId: 'client-104',
        propertyId: 'prop-3',
        propertyTitle: 'Downtown Skyline Penthouse',
        propertyAddress: '301 Congress Ave #2804',
        scheduledAt: '2026-07-20T11:00:00Z',
        status: 'Completed',
        notes: 'Submitted offer same day.'
      }
    ],
    activities: [
      {
        id: 'act-7',
        clientId: 'client-104',
        type: 'Stage Change',
        summary: 'Deal Closed & Keys Transferred',
        details: 'Title finalized with Heritage Title Co. Final purchase price $2,100,000.',
        timestamp: '2026-08-01T14:00:00Z',
        agentName: 'Sarah Jenkins'
      }
    ]
  },
  {
    id: 'client-105',
    name: 'Dr. Robert & Karen Chen',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    email: 'rchen@austinhealth.org',
    phone: '(512) 772-9104',
    stage: 'Touring',
    dealValue: 775000,
    budgetMin: 700000,
    budgetMax: 820000,
    preferredLocations: ['Austin - Mueller', 'Austin - Central'],
    preferredPropertyTypes: ['Single Family', 'Townhouse'],
    tags: ['Buyer', 'Relocation', 'Pre-Approved'],
    leadScore: 88,
    createdAt: '2026-06-20T10:00:00Z',
    lastActivityAt: '2026-08-04T17:45:00Z',
    nextFollowUpDate: '2026-08-09T11:00:00Z',
    notes: 'Relocating for Dell Medical Center residency. Very interested in energy efficiency and low HOA.',
    assignedAgent: 'Sarah Jenkins',
    savedPropertyIds: ['prop-6', 'prop-4'],
    tours: [
      {
        id: 'tour-3',
        clientId: 'client-105',
        propertyId: 'prop-6',
        propertyTitle: 'Mueller Community Family Home',
        propertyAddress: '1802 Simond Ave',
        scheduledAt: '2026-08-09T11:00:00Z',
        status: 'Upcoming',
        notes: 'Second walkthrough with home inspector candidate.'
      }
    ],
    activities: [
      {
        id: 'act-8',
        clientId: 'client-105',
        type: 'Tour Note',
        summary: 'First Tour at Mueller Community',
        details: 'Loved the solar panels and floorplan. Asked for utility bill averages for last 12 months.',
        timestamp: '2026-08-04T17:45:00Z',
        agentName: 'Sarah Jenkins'
      }
    ]
  },
  {
    id: 'client-106',
    name: 'Jordan Miller',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    email: 'jordan.m@venturecapital.com',
    phone: '(512) 662-1100',
    stage: 'Contacted',
    dealValue: 695000,
    budgetMin: 600000,
    budgetMax: 725000,
    preferredLocations: ['Austin - Barton Springs', 'Austin - Zilker'],
    preferredPropertyTypes: ['Townhouse', 'Condo'],
    tags: ['Buyer', 'Pre-Approved'],
    leadScore: 71,
    createdAt: '2026-07-02T13:00:00Z',
    lastActivityAt: '2026-08-03T12:00:00Z',
    nextFollowUpDate: '2026-08-10T14:00:00Z',
    notes: 'Looking for low-maintenance townhome close to Zilker park for easy commuting.',
    assignedAgent: 'Sarah Jenkins',
    savedPropertyIds: ['prop-4'],
    tours: [],
    activities: [
      {
        id: 'act-9',
        clientId: 'client-106',
        type: 'Call',
        summary: 'Budget adjustment call',
        details: 'Increased budget cap from $650k to $725k after pre-approval update.',
        timestamp: '2026-08-03T12:00:00Z',
        agentName: 'Sarah Jenkins'
      }
    ]
  }
];
