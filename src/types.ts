export interface Consultant {
  id: string; // e.g. ECO-NZC-2026-000001
  appointmentId: string; // e.g. APT-20260727-000001
  kitNumber?: string; // e.g. 000001
  token: string; // 64 char token
  tokenExpiry: string; // ISO String
  
  // Registration Info
  name: string;
  email: string;
  mobile: string;
  address: string;
  city: string;
  state: string;
  country: string;
  profession: string;
  referralCode: string;
  
  // Status
  status: 'Pending' | 'Accepted' | 'Rejected';
  createdAt: string;
  issueDate: string;
  expiryDate: string;
  
  // Acceptance Audit
  acceptedAt?: string;
  ipAddress?: string;
  browser?: string;
  device?: string;
  location?: string;
  digitalSignature?: string; // base64 or text
  otpVerified?: boolean;
  
  // Learning & Impact Metrics
  kitReleased: boolean;
  learningStatus: 'Not Started' | 'In Progress' | 'Completed';
  learningProgressPercentage: number;
  greenCredits: number;
  clientCount: number;
  projectCount: number;
}

export interface AcceptanceData {
  token: string;
  typedName: string;
  signatureBase64: string;
  agreedTerms: boolean;
  agreedCodeOfConduct: boolean;
  otp: string;
}

export interface OTPResponse {
  success: boolean;
  otpSentTo?: string;
  message: string;
  mockCode?: string;
}

export interface NotificationLog {
  id: string;
  type: 'Email' | 'WhatsApp';
  recipient: string;
  subjectOrHeader: string;
  messagePreview: string;
  timestamp: string;
  status: 'Delivered' | 'Failed';
  channel: 'Gmail API' | 'WhatsApp Business API';
}

export interface LearningCourse {
  id: string;
  title: string;
  category: 'ESG' | 'Carbon' | 'Energy' | 'Sales' | 'Green Credits';
  duration: string;
  modules: number;
  completedModules: number;
  description: string;
  creditsAwarded: number;
  unlocked: boolean;
}

export interface DigitalAsset {
  id: string;
  title: string;
  type: 'PDF' | 'PPTX' | 'ZIP' | 'DOCX';
  size: string;
  description: string;
  downloadUrl: string;
  category: string;
}

export interface AdminStats {
  totalRegistered: number;
  pendingCount: number;
  acceptedCount: number;
  rejectedCount: number;
  totalGreenCredits: number;
  activeLearners: number;
  totalProjects: number;
  growthRatePercent: number;
}

// Permanent Consultant Real-Time Task & Maintenance Engine Types
export interface ProjectProcedure {
  stepNumber: number;
  title: string;
  description: string;
  requiredDeliverable: string;
}

export interface ProjectPaymentLevel {
  levelName: string;
  payoutAmount: number;
  greenCredits: number;
  status?: 'Pending' | 'In Progress' | 'Completed' | 'Paid';
}

export interface ClientEngagement {
  id: string;
  clientName: string;
  industry: string;
  location: string;
  revenueAllocated: number;
  status: 'Active' | 'Audit Completed' | 'Contract Pending';
  tasksAssignedCount?: number;
}

export interface KitForm {
  id: string;
  title: string;
  type: 'Data Intake' | 'Audit Checklist' | 'Client Onboarding Form' | 'Site Inspection';
  description: string;
  fieldsCount: number;
  status: 'Ready' | 'Submitted';
}

export interface KitEBrochure {
  id: string;
  title: string;
  description: string;
  format: 'PDF Brochure' | 'Executive Presentation' | 'One-Pager Flyer';
  fileSize: string;
}

export interface KitNewsletter {
  id: string;
  title: string;
  issue: string;
  topic: string;
  summary: string;
}

export interface KitRelationshipTool {
  id: string;
  title: string;
  toolType: 'Kickoff Deck' | 'Client Engagement Agreement & NDA' | 'Monthly Review Deck' | 'ROI Calculator';
  description: string;
}

export interface ProjectLaunchKit {
  kitName: string;
  version: string;
  forms: KitForm[];
  eBrochures: KitEBrochure[];
  newsletters: KitNewsletter[];
  relationshipTools: KitRelationshipTool[];
}

export interface ClientAccount {
  id: string; // e.g. CLI-ACC-101
  clientName: string;
  companyName: string;
  industry: string;
  contactPerson: string;
  email: string;
  phone: string;
  city: string;
  location: string;
  
  // Permanent Account Ownership
  owningConsultantId: string;
  owningConsultantName: string;
  createdAt: string;
  
  // Funnel & Pipeline Lifecycle Stage
  funnelStage: 'Prospect / Lead' | 'Initial Pitch' | 'Data Intake Audit' | 'Agreement Signed' | 'Active Project Service' | 'Billed & Closed';
  
  // Multi-Project & Multi-Product Account Expansion
  enrolledProjectIds: string[]; // Project IDs this client is enrolled in
  purchasedProductIds?: string[]; // Eco Mall product IDs purchased
  totalBillingRevenue: number;
  totalConsultantEarningsFromClient: number;
  greenCreditsGenerated: number;
  notes?: string;
}

export interface NetZeroProject {
  id: string;
  title: string;
  clientName: string; // Primary Client or Program Lead
  clients?: ClientEngagement[]; // Multi-client portfolio list under this project
  category: 'GHG Audit' | 'Energy Efficiency' | 'Solar Rooftop' | 'Waste to Energy' | 'Carbon Credit Verification';
  location: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Under Review' | 'Completed';
  assignedConsultantId?: string;
  assignedConsultantName?: string;
  
  // Green Credits unlock threshold for Consultants
  requiredGreenCreditsToUnlock?: number; // Minimum Green Credits required in Learning Hub to take/enroll in project

  // Assigned Digital Launch Kit for Consultant
  digitalKit?: ProjectLaunchKit;

  // Payout Configuration programmed by Admin
  payoutType: 'Fixed Amount' | 'Milestone Levels' | 'Percentage Commission' | 'Per Task';
  totalBudget: number;
  fixedPayoutAmount?: number;
  commissionPercent?: number;
  greenCreditsReward: number;
  
  paymentLevels?: ProjectPaymentLevel[];
  procedures: ProjectProcedure[];
  
  deadline: string;
  createdDate: string;
}

export interface RealTimeTask {
  id: string;
  projectId: string;
  projectTitle: string;
  clientName?: string; // Associated client for multi-client projects
  consultantId?: string;
  consultantName?: string;
  title: string;
  category: string;
  payoutAmount: number;
  greenCredits: number;
  procedureSummary: string;
  status: 'Open' | 'Accepted' | 'Submitted' | 'Approved' | 'Rejected';
  
  submittedAt?: string;
  submissionNotes?: string;
  proofDocumentUrl?: string;
  metricsSubmitted?: {
    co2eReducedTons?: number;
    kwhSaved?: number;
    auditScore?: number;
  };
  adminFeedback?: string;
  approvedAt?: string;
}

export interface EcoMallProduct {
  id: string;
  title: string;
  category: 'Audit Hardware' | 'SaaS Software' | 'Solar Solutions' | 'Carbon Offset Kits' | 'IoT Energy Nodes';
  price: number;
  consultantIncome: number;
  consultantCommissionPercent: number;
  greenCredits: number;
  description: string;
  imageUrl: string;
  specifications: string[];
  inStock: boolean;
  featured: boolean;
}

export interface WalletTransaction {
  id: string;
  date: string;
  type: 'Project Payout' | 'Task Milestone' | 'Eco Mall Commission' | 'Green Credits Bonus' | 'Withdrawal';
  description: string;
  amount: number;
  greenCredits: number;
  status: 'Credited' | 'Pending Approval' | 'Processing Bank Transfer';
  referenceId?: string;
  projectId?: string;
  projectTitle?: string;
  clientName?: string;
}

export interface ConsultantWallet {
  consultantId: string;
  totalBalance: number;
  pendingPayouts: number;
  totalEarnedToDate: number;
  totalGreenCredits: number;
  transactions: WalletTransaction[];
}

export interface EcoMallOrder {
  id: string;
  productId: string;
  productTitle: string;
  consultantId: string;
  consultantName: string;
  clientName: string;
  clientMobile: string;
  saleAmount: number;
  consultantEarnedIncome: number;
  greenCreditsAwarded: number;
  orderDate: string;
  status: 'Pending Dispatch' | 'Completed & Paid' | 'Delivered';
}

export interface DigitalKitLibraryItem {
  id: string;
  title: string;
  category: 'E-Brochure' | 'Newsletter Template' | 'Project Documentation' | 'Relationship Tool';
  format: 'PDF' | 'PPTX' | 'DOCX' | 'ZIP' | 'XLSX' | 'HTML';
  fileSize: string;
  description: string;
  downloadUrl?: string;
  uploadedBy: string;
  uploadedAt: string;
  targetProjectId?: string;
  targetProjectTitle?: string;
  downloadsCount: number;
  previewContent?: string;
}

