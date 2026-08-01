import {
  Consultant,
  LearningCourse,
  DigitalAsset,
  NotificationLog,
  NetZeroProject,
  RealTimeTask,
  EcoMallProduct,
  ConsultantWallet,
  EcoMallOrder,
  ClientAccount,
  DigitalKitLibraryItem
} from '../types';

declare const DriveApp: any;
declare const DocumentApp: any;
declare const CONFIG: any;

export const INITIAL_CONSULTANTS: Consultant[] = [
  {
    id: 'ECO-NZC-2026-000001',
    appointmentId: 'APT-20260720-000001',
    kitNumber: '000001',
    token: 'a8f9e12c4b56d78e90a1b2c3d4e5f67890123456789abcdef0123456789abcde',
    tokenExpiry: '2026-08-20T12:00:00.000Z',
    name: 'Dr. Rajesh Sharma',
    email: 'rajesh.sharma@example.com',
    mobile: '+919876543210',
    address: '104 Green Park Main',
    city: 'New Delhi',
    state: 'Delhi',
    country: 'India',
    profession: 'Environmental Engineer',
    referralCode: 'XYLEM-NZ-2026',
    status: 'Accepted',
    createdAt: '2026-07-20T09:30:00.000Z',
    issueDate: '2026-07-20',
    expiryDate: '2026-08-19',
    acceptedAt: '2026-07-20T10:15:22.000Z',
    ipAddress: '103.21.124.52',
    browser: 'Chrome 126.0 (macOS)',
    device: 'MacBook Pro',
    location: 'New Delhi, DL, India',
    digitalSignature: 'Rajesh Sharma (OTP Verified)',
    otpVerified: true,
    kitReleased: true,
    learningStatus: 'In Progress',
    learningProgressPercentage: 65,
    greenCredits: 240,
    clientCount: 3,
    projectCount: 2
  },
  {
    id: 'ECO-NZC-2026-000002',
    appointmentId: 'APT-20260722-000002',
    kitNumber: '000002',
    token: 'b7e8d12f3a45c67b89d0e1f2a3b4c5d678901234567890abcdef0123456789ab',
    tokenExpiry: '2026-08-22T12:00:00.000Z',
    name: 'Priya Verma',
    email: 'priya.verma@example.com',
    mobile: '+919811223344',
    address: '52 Bandra Kurla Complex',
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    profession: 'Sustainability Advisor',
    referralCode: 'ECO-MUM-01',
    status: 'Accepted',
    createdAt: '2026-07-22T11:00:00.000Z',
    issueDate: '2026-07-22',
    expiryDate: '2026-08-21',
    acceptedAt: '2026-07-22T11:45:10.000Z',
    ipAddress: '49.207.180.12',
    browser: 'Safari 17.4 (iOS)',
    device: 'iPhone 15 Pro',
    location: 'Mumbai, MH, India',
    digitalSignature: 'Priya Verma (OTP Verified)',
    otpVerified: true,
    kitReleased: true,
    learningStatus: 'Completed',
    learningProgressPercentage: 100,
    greenCredits: 500,
    clientCount: 5,
    projectCount: 4
  },
  {
    id: 'ECO-NZC-2026-000003',
    appointmentId: 'APT-20260726-000003',
    token: 'c6d5e4f3a2b10987654321fedcba098765432109876543210123456789abcdef',
    tokenExpiry: '2026-08-25T12:00:00.000Z',
    name: 'Anand K. Kulkarni',
    email: 'anand.kulkarni@example.com',
    mobile: '+919988776655',
    address: '22 Electronic City Phase 1',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    profession: 'Energy Auditor',
    referralCode: 'DIRECT-RECRUIT',
    status: 'Pending',
    createdAt: '2026-07-26T14:20:00.000Z',
    issueDate: '2026-07-26',
    expiryDate: '2026-08-25',
    kitReleased: false,
    learningStatus: 'Not Started',
    learningProgressPercentage: 0,
    greenCredits: 0,
    clientCount: 0,
    projectCount: 0
  }
];

export const LEARNING_COURSES: LearningCourse[] = [
  {
    id: 'COURSE-01',
    title: 'Ecopoly Net Zero Consultant Foundation',
    category: 'ESG',
    duration: '2.5 Hours',
    modules: 5,
    completedModules: 5,
    description: 'Master the fundamentals of Net Zero targets, Scope 1, 2, and 3 emissions, and Xylem Foundation framework.',
    creditsAwarded: 100,
    unlocked: true
  },
  {
    id: 'COURSE-02',
    title: 'Carbon Footprint & GHG Accounting',
    category: 'Carbon',
    duration: '4 Hours',
    modules: 8,
    completedModules: 4,
    description: 'Practical greenhouse gas accounting methodologies compliant with ISO 14064 and GHG Protocol Standards.',
    creditsAwarded: 150,
    unlocked: true
  },
  {
    id: 'COURSE-03',
    title: 'Commercial Energy Auditing & Solar Advisory',
    category: 'Energy',
    duration: '3.5 Hours',
    modules: 6,
    completedModules: 2,
    description: 'How to conduct industrial/commercial energy audits, HVAC optimization, and solar ROI calculations.',
    creditsAwarded: 120,
    unlocked: true
  },
  {
    id: 'COURSE-04',
    title: 'Net Zero Client Acquisition & Pitch Masterclass',
    category: 'Sales',
    duration: '2 Hours',
    modules: 4,
    completedModules: 0,
    description: 'Sales scripts, client proposal drafting, objection handling, and pitching Net Zero strategies to C-suite executives.',
    creditsAwarded: 100,
    unlocked: true
  },
  {
    id: 'COURSE-05',
    title: 'Ecopoly Green Credits & Carbon Offsetting Exchange',
    category: 'Green Credits',
    duration: '3 Hours',
    modules: 6,
    completedModules: 0,
    description: 'How Ecopoly Green Credits work, registering client projects, verification workflows, and monetization.',
    creditsAwarded: 200,
    unlocked: true
  }
];

export const DIGITAL_ASSETS: DigitalAsset[] = [
  {
    id: 'ASSET-01',
    title: 'Ecopoly Net Zero Consultant Official Digital Handbook',
    type: 'PDF',
    size: '4.8 MB',
    description: 'Complete operational guide, code of conduct, brand guidelines, and consulting standards.',
    downloadUrl: '#download-handbook',
    category: 'Handbook'
  },
  {
    id: 'ASSET-02',
    title: 'Ecopoly Co-Branded Marketing & Social Media Flyers',
    type: 'ZIP',
    size: '18.2 MB',
    description: 'High-resolution promotional flyers, LinkedIn banners, and WhatsApp shareable graphics.',
    downloadUrl: '#download-flyers',
    category: 'Marketing'
  },
  {
    id: 'ASSET-03',
    title: 'Corporate Net Zero Masterclass Presentation Deck',
    type: 'PPTX',
    size: '12.5 MB',
    description: 'Editable 35-slide presentation deck for pitching Net Zero services to corporate clients.',
    downloadUrl: '#download-presentation',
    category: 'Presentations'
  },
  {
    id: 'ASSET-04',
    title: 'Initial Client Carbon Assessment & Survey Forms',
    type: 'DOCX',
    size: '1.4 MB',
    description: 'Standardized questionnaire for gathering client utility bills, fuel usage, and operational data.',
    downloadUrl: '#download-survey',
    category: 'Forms'
  },
  {
    id: 'ASSET-05',
    title: 'Official Ecopoly Appointment & Authorization Letter',
    type: 'PDF',
    size: '850 KB',
    description: 'Your signed appointment document with embedded verification QR Code.',
    downloadUrl: '#download-appointment',
    category: 'Legal'
  },
  {
    id: 'ASSET-06',
    title: 'Turnkey Net Zero Client Proposal & Pricing Calculator',
    type: 'DOCX',
    size: '2.1 MB',
    description: 'Customizable client proposal template with automated audit fee and green credit estimate formulas.',
    downloadUrl: '#download-proposal',
    category: 'Proposals'
  }
];

export const GOOGLE_SHEETS_SCHEMA = [
  { col: 'A', field: 'Consultant ID', example: 'ECO-NZC-2026-000001' },
  { col: 'B', field: 'Appointment ID', example: 'APT-20260727-000001' },
  { col: 'C', field: 'Kit Number', example: '000001' },
  { col: 'D', field: 'Full Name', example: 'Dr. Rajesh Sharma' },
  { col: 'E', field: 'Email Address', example: 'rajesh.sharma@example.com' },
  { col: 'F', field: 'Mobile Number', example: '+919876543210' },
  { col: 'G', field: 'Street Address', example: '104 Green Park Main' },
  { col: 'H', field: 'City', example: 'New Delhi' },
  { col: 'I', field: 'State', example: 'Delhi' },
  { col: 'J', field: 'Country', example: 'India' },
  { col: 'K', field: 'Profession', example: 'Environmental Engineer' },
  { col: 'L', field: 'Referral Code', example: 'XYLEM-NZ-2026' },
  { col: 'M', field: 'Acceptance Token', example: '64-character random string' },
  { col: 'N', field: 'Token Expiry', example: '2026-08-26 12:00:00' },
  { col: 'O', field: 'Acceptance Status', example: 'Accepted / Pending / Rejected' },
  { col: 'P', field: 'Issue Date', example: '2026-07-27' },
  { col: 'Q', field: 'Expiry Date', example: '2026-08-26' },
  { col: 'R', field: 'Acceptance Time', example: '2026-07-27 10:15:22' },
  { col: 'S', field: 'IP Address', example: '103.21.124.52' },
  { col: 'T', field: 'Browser & Device', example: 'Chrome / macOS' },
  { col: 'U', field: 'Location', example: 'New Delhi, IN' },
  { col: 'V', field: 'Digital Signature', example: 'Rajesh Sharma (OTP Verified)' },
  { col: 'W', field: 'OTP Verified', example: 'TRUE' },
  { col: 'X', field: 'Digital Kit Released', example: 'TRUE' },
  { col: 'Y', field: 'Learning Progress (%)', example: '65' },
  { col: 'Z', field: 'Green Credits', example: '240' },
  { col: 'AA', field: 'Client Count', example: '3' },
  { col: 'AB', field: 'Project Count', example: '2' }
];

export const APPS_SCRIPT_CODE = `/**
 * ECOPOLY NET ZERO CONSULTANT ONBOARDING ENGINE
 * Platform: Ecopoly.org (Xylem Foundations)
 * Google Apps Script Production Code v1.0
 */

const CONFIG = {
  SHEET_NAME: 'Consultants_CRM',
  DRIVE_FOLDER_NAME: 'Consultant Appointments',
  SENDER_NAME: 'Ecopoly Net Zero Onboarding',
  ADMIN_EMAIL: 'admin@ecopoly.org',
  ADMIN_WHATSAPP: '+91 9344621432',
  BASE_URL: 'https://ecopoly.org/consultant/accept/'
};

/**
 * Triggered on Form Submit or API Webhook
 */
function onFormSubmit(e) {
  const data = e ? e.namedValues : getMockRegistrationData();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // Prevent duplicate ID generation under concurrency

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
    if (!sheet) {
      sheet = initDatabaseSheet(ss);
    }

    // Generate Auto Incremented Consultant ID & Appointment ID
    const nextRow = sheet.getLastRow() + 1;
    const consultantIndex = nextRow - 1; // Row 2 = Index 1
    const consultantId = 'ECO-NZC-2026-' + padNumber(consultantIndex, 6);
    const todayStr = Utilities.formatDate(new Date(), 'GMT+05:30', 'yyyyMMdd');
    const appointmentId = 'APT-' + todayStr + '-' + padNumber(consultantIndex, 6);
    const token = generateSecureToken(64);
    
    const issueDate = new Date();
    const expiryDate = new Date();
    expiryDate.setDate(issueDate.getDate() + 30);

    const issueDateStr = Utilities.formatDate(issueDate, 'GMT+05:30', 'yyyy-MM-dd');
    const expiryDateStr = Utilities.formatDate(expiryDate, 'GMT+05:30', 'yyyy-MM-dd');
    const acceptanceUrl = CONFIG.BASE_URL + token;

    // Create PDF in Google Drive
    const pdfFile = createAppointmentPDF({
      consultantId: consultantId,
      appointmentId: appointmentId,
      name: data['Name'][0],
      email: data['Email'][0],
      mobile: data['Mobile'][0],
      city: data['City'][0],
      profession: data['Profession'][0],
      issueDate: issueDateStr,
      expiryDate: expiryDateStr,
      acceptanceUrl: acceptanceUrl
    });

    // Write row to Google Sheet CRM
    sheet.appendRow([
      consultantId,
      appointmentId,
      '', // Kit Number assigned on acceptance
      data['Name'][0],
      data['Email'][0],
      data['Mobile'][0],
      data['Address'][0] || '',
      data['City'][0] || '',
      data['State'][0] || '',
      data['Country'][0] || 'India',
      data['Profession'][0] || '',
      data['Referral Code'][0] || 'DIRECT',
      token,
      expiryDate.toISOString(),
      'Pending',
      issueDateStr,
      expiryDateStr,
      '', // Acceptance Time
      '', // IP Address
      '', // Device
      '', // Location
      '', // Digital Signature
      'FALSE', // OTP Verified
      'FALSE', // Kit Released
      0, // Learning Progress
      0, // Green Credits
      0, // Client Count
      0  // Project Count
    ]);

    // Send Email via Gmail API
    sendAppointmentEmail(data['Email'][0], data['Name'][0], consultantId, acceptanceUrl, pdfFile);

    // Send WhatsApp Message via Webhook API
    sendWhatsAppNotification(data['Mobile'][0], consultantId, acceptanceUrl);

    Logger.log('Successfully onboarded consultant: ' + consultantId);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Web App Endpoint for Acceptance Portal (doGet & doPost)
 */
function doGet(e) {
  const token = e.parameter.token;
  const template = HtmlService.createTemplateFromFile('Acceptance');
  template.token = token;
  template.consultantData = getConsultantByToken(token);
  return template.evaluate().setTitle('Ecopoly Consultant Acceptance').setXframeOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  if (body.action === 'sendOTP') {
    return ContentService.createTextOutput(JSON.stringify(processSendOTP(body.mobile))).setMimeType(ContentService.MimeType.JSON);
  } else if (body.action === 'acceptAppointment') {
    return ContentService.createTextOutput(JSON.stringify(processAcceptance(body))).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Process Token Acceptance & Release Kit
 */
function processAcceptance(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  const rows = sheet.getDataRange().getValues();
  
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][12] === data.token) { // Column M (Token)
      const consultantId = rows[i][0];
      const name = rows[i][3];
      const email = rows[i][4];
      const kitNumber = padNumber(i, 6); // Kit # 000001
      
      const rowNum = i + 1;
      sheet.getRange(rowNum, 3).setValue(kitNumber); // Kit Number
      sheet.getRange(rowNum, 15).setValue('Accepted'); // Status
      sheet.getRange(rowNum, 18).setValue(new Date().toISOString()); // Acceptance Time
      sheet.getRange(rowNum, 19).setValue(data.ipAddress || 'Client IP');
      sheet.getRange(rowNum, 20).setValue(data.device || 'Browser');
      sheet.getRange(rowNum, 21).setValue(data.location || 'Verified Location');
      sheet.getRange(rowNum, 22).setValue(data.signature);
      sheet.getRange(rowNum, 23).setValue('TRUE'); // OTP Verified
      sheet.getRange(rowNum, 24).setValue('TRUE'); // Kit Released
      
      // Send Welcome Kit Email & Enable Learning Hub
      sendWelcomeKitEmail(email, name, consultantId, kitNumber);
      notifyAdminOfAcceptance(consultantId, name, email);
      
      return { success: true, consultantId: consultantId, kitNumber: kitNumber };
    }
  }
  return { success: false, message: 'Invalid or expired token' };
}

/**
 * PDF Generation Helper
 */
function createAppointmentPDF(info: any) {
  const folder = getOrCreateFolder(CONFIG.DRIVE_FOLDER_NAME);
  const doc = DocumentApp.create('Appointment_Letter_' + info.consultantId);
  const body = doc.getBody();
  
  body.appendParagraph('ECOPOLY NET ZERO CONSULTANT APPOINTMENT').setHeading(DocumentApp.ParagraphHeading.HEADING1);
  body.appendParagraph('Promoted by Xylem Foundations | https://ecopoly.org').setHeading(DocumentApp.ParagraphHeading.SUBTITLE);
  body.appendParagraph('--------------------------------------------------------------------------------');
  body.appendParagraph('Date: ' + info.issueDate);
  body.appendParagraph('Consultant ID: ' + info.consultantId);
  body.appendParagraph('Appointment ID: ' + info.appointmentId);
  body.appendParagraph('Name: ' + info.name);
  body.appendParagraph('Email: ' + info.email + ' | Mobile: ' + info.mobile);
  body.appendParagraph('\\nDear ' + info.name + ',\\n');
  body.appendParagraph('We are pleased to appoint you as an Official Ecopoly Net Zero Consultant. In this role, you are empowered to guide organizations towards ESG compliance, carbon footprint reduction, and sustainable energy practices.');
  body.appendParagraph('\\nTo accept this appointment, please visit: ' + info.acceptanceUrl + ' within 30 days of issue.');
  body.appendParagraph('\\nIssued under seal of Ecopoly Board of Directors.');
  
  doc.saveAndClose();
  const pdfBlob = doc.getAs('application/pdf');
  const pdfFile = folder.createFile(pdfBlob).setName(info.consultantId + '_Appointment_Letter.pdf');
  DriveApp.getFileById(doc.getId()).setTrashed(true); // Clean up temporary doc
  return pdfFile;
}

function generateSecureToken(len: number) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let token = '';
  for (let i = 0; i < len; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
}

function padNumber(num: number, size: number) {
  let s = num + "";
  while (s.length < size) s = "0" + s;
  return s;
}

function getOrCreateFolder(folderName: string) {
  const folders = DriveApp.getFoldersByName(folderName);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(folderName);
}
`;

// ---------------------------------------------------------------------------
// REAL-TIME PROJECTS, TASKS, ECO MALL & WALLET INITIAL DATASETS
// ---------------------------------------------------------------------------

export const INITIAL_PROJECTS: NetZeroProject[] = [
  {
    id: 'PRJ-2026-101',
    title: 'Industrial Tech Park Scope 1 & 2 GHG Audit Program',
    clientName: 'CyberCity Eco-Infrastructure Group',
    category: 'GHG Audit',
    location: 'Gurugram, Haryana',
    description: 'Comprehensive carbon accounting and flue gas emission inventory across 4 client office towers and central boiler facilities.',
    status: 'In Progress',
    assignedConsultantId: 'ECO-NZC-2026-000001',
    assignedConsultantName: 'Dr. Rajesh Sharma',
    payoutType: 'Milestone Levels',
    totalBudget: 45000,
    greenCreditsReward: 650,
    requiredGreenCreditsToUnlock: 150,
    deadline: '2026-08-30',
    createdDate: '2026-07-22',
    clients: [
      { id: 'CLI-101-A', clientName: 'CyberCity Tower A (IT Hub)', industry: 'Software & Technology', location: 'Gurugram, HR', revenueAllocated: 18000, status: 'Active', tasksAssignedCount: 2 },
      { id: 'CLI-101-B', clientName: 'AeroSpace Logistics Park', industry: 'Warehousing & Supply Chain', location: 'Gurugram, HR', revenueAllocated: 15000, status: 'Active', tasksAssignedCount: 1 },
      { id: 'CLI-101-C', clientName: 'Vertex Pharma R&D Facility', industry: 'Pharmaceuticals', location: 'Manesar, HR', revenueAllocated: 12000, status: 'Contract Pending', tasksAssignedCount: 1 }
    ],
    paymentLevels: [
      { levelName: 'Stage 1: Energy & Fuel Data Collection', payoutAmount: 12000, greenCredits: 150, status: 'Completed' },
      { levelName: 'Stage 2: On-site Thermal Leakage & Boiler Audit', payoutAmount: 18000, greenCredits: 250, status: 'In Progress' },
      { levelName: 'Stage 3: ISO 14064 Compliance Report & Board Presentation', payoutAmount: 15000, greenCredits: 250, status: 'Pending' }
    ],
    procedures: [
      { stepNumber: 1, title: 'Utility Invoice & Sub-Meter Review', description: 'Download past 12 months electricity, diesel generator, and piped natural gas invoices from client portal.', requiredDeliverable: 'Excel Fuel Matrix Sheet' },
      { stepNumber: 2, title: 'Boiler & Chiller Thermal Scan', description: 'Deploy Eco-Audit Thermal Camera to detect heat dissipation and pipeline leaks across Block A-D.', requiredDeliverable: 'Thermal Imagery Log (PDF)' },
      { stepNumber: 3, title: 'Scope 1 Emission Calculations', description: 'Apply GHG Protocol emission factors for stationary combustion and fugitive refrigerant gases.', requiredDeliverable: 'Carbon Inventory Table' },
      { stepNumber: 4, title: 'Executive Mitigation Plan', description: 'Formulate top 5 energy conservation measures with financial payback ROI timeline.', requiredDeliverable: 'Final Net Zero Roadmap' }
    ],
    digitalKit: {
      kitName: 'Scope 1 & 2 GHG Audit Launch Kit',
      version: 'v2026.1',
      forms: [
        { id: 'KIT-FORM-101', title: 'On-site Fuel & Generator Consumption Log', type: 'Data Intake', description: 'Interactive audit form for recording diesel fuel bills, generator runtime, and sub-meter kwH readings.', fieldsCount: 14, status: 'Ready' },
        { id: 'KIT-FORM-102', title: 'Boiler & Chiller Thermal Leak Checklist', type: 'Audit Checklist', description: 'Digital inspection form with photo upload fields for pipeline insulation defects.', fieldsCount: 10, status: 'Ready' },
        { id: 'KIT-FORM-103', title: 'Facility Management Baseline Survey', type: 'Client Onboarding Form', description: 'Pre-audit questionnaire sent to client facility engineers prior to site visit.', fieldsCount: 8, status: 'Submitted' }
      ],
      eBrochures: [
        { id: 'KIT-BRO-101', title: 'Enterprise GHG Protocol & ISO 14064 Executive E-Brochure', description: 'High-impact 12-page presentation brochure detailing decarbonization ROI and carbon tax compliance.', format: 'PDF Brochure', fileSize: '4.2 MB' },
        { id: 'KIT-BRO-102', title: 'CyberCity Eco-Infrastructure Corporate Profile Flyer', description: 'Co-branded marketing flyer for presenting to client board members and property heads.', format: 'One-Pager Flyer', fileSize: '1.1 MB' }
      ],
      newsletters: [
        { id: 'KIT-NEWS-101', title: 'Carbon Insights Q3: Industrial Energy Optimization Digest', issue: 'Issue #18', topic: 'Thermal Efficiency & Heat Recovery', summary: 'Pre-formatted digital newsletter ready to email to client facility managers to foster long-term advisory.' },
        { id: 'KIT-NEWS-102', title: 'BRSR & ESG Regulatory Update Bulletin 2026', issue: 'Issue #19', topic: 'SEBI Mandatory Scope 1-3 Compliance', summary: 'Executive regulatory summary explaining new carbon disclosure mandates to C-suite stakeholders.' }
      ],
      relationshipTools: [
        { id: 'KIT-TOOL-101', title: 'Client Engagement Proposal & Non-Disclosure Agreement (NDA)', toolType: 'Client Engagement Agreement & NDA', description: 'Legal framework agreement and audit terms of engagement ready for client signature.' },
        { id: 'KIT-TOOL-102', title: 'CXO Kickoff Meeting Slide Deck (16:9 Widescreen)', toolType: 'Kickoff Deck', description: 'Professional PowerPoint / Google Slides deck to align client leadership on audit timelines.' },
        { id: 'KIT-TOOL-103', title: 'Interactive Payback & Energy ROI Calculator Tool', toolType: 'ROI Calculator', description: 'Excel / Web tool calculating ROI payback years for LED retrofit, solar VFDs, and heat exchangers.' }
      ]
    }
  },
  {
    id: 'PRJ-2026-102',
    title: '500 kWp Commercial Solar PV Feasibility & Carbon Offset',
    clientName: 'GreenTex Textiles India Pvt Ltd',
    category: 'Solar Rooftop',
    location: 'Coimbatore, Tamil Nadu',
    description: 'Structural rooftop feasibility study, solar irradiation mapping, grid net-metering approval submission, and carbon offset calculation.',
    status: 'Open',
    payoutType: 'Fixed Amount',
    totalBudget: 35000,
    fixedPayoutAmount: 35000,
    greenCreditsReward: 500,
    deadline: '2026-09-15',
    createdDate: '2026-07-25',
    clients: [
      { id: 'CLI-102-A', clientName: 'GreenTex Spinning Mill Unit 1', industry: 'Textile Manufacturing', location: 'Coimbatore, TN', revenueAllocated: 20000, status: 'Active', tasksAssignedCount: 1 },
      { id: 'CLI-102-B', clientName: 'GreenTex Weaving Factory Unit 2', industry: 'Textile Processing', location: 'Tirupur, TN', revenueAllocated: 15000, status: 'Contract Pending', tasksAssignedCount: 0 }
    ],
    procedures: [
      { stepNumber: 1, title: 'Rooftop Structural Load & Shadow Analysis', description: 'Perform drone inspection and 3D shadow modeling using PVsyst software.', requiredDeliverable: 'Rooftop Feasibility Report' },
      { stepNumber: 2, title: 'Grid Connectivity & Tariff Policy Review', description: 'Verify state DISCOM net-metering regulations and solar subsidy eligibility.', requiredDeliverable: 'Regulatory Checklist' },
      { stepNumber: 3, title: 'Avoided CO2e Emission Estimate', description: 'Calculate annual offset based on regional grid emission factor (0.82 kg CO2e/kWh).', requiredDeliverable: 'Offset Verification Sheet' }
    ],
    digitalKit: {
      kitName: '500 kWp Commercial Solar Launch Kit',
      version: 'v2026.1',
      forms: [
        { id: 'KIT-FORM-201', title: 'Rooftop Area & Structural Load Inspection Form', type: 'Site Inspection', description: 'On-site survey form recording roof dimensions, tilt angles, and structural beam capacity.', fieldsCount: 12, status: 'Ready' },
        { id: 'KIT-FORM-202', title: 'State Net-Metering Subsidy Application Form', type: 'Data Intake', description: 'Pre-filled state electricity distribution board application for grid tie-in.', fieldsCount: 9, status: 'Ready' }
      ],
      eBrochures: [
        { id: 'KIT-BRO-201', title: 'Commercial Solar PV ROI & Accelerated Depreciation Brochure', description: 'Financial brochure demonstrating 3.2 year payback period and 40% income tax benefits for solar.', format: 'PDF Brochure', fileSize: '3.8 MB' }
      ],
      newsletters: [
        { id: 'KIT-NEWS-201', title: 'Solar Energy Dispatch Issue #12: Battery Storage Trends', issue: 'Issue #12', topic: 'BESS Integration & Peak Shaving', summary: 'Client newsletter explaining energy storage options to maximize solar self-consumption.' }
      ],
      relationshipTools: [
        { id: 'KIT-TOOL-201', title: 'Solar EPC Contract & Power Purchase Agreement (PPA)', toolType: 'Client Engagement Agreement & NDA', description: 'Standard PPA contract and EPC warranty terms ready for client review.' },
        { id: 'KIT-TOOL-202', title: 'Client Board Solar Pitch Presentation', toolType: 'Kickoff Deck', description: '15-slide presentation deck formatted for client CFO & Managing Director meetings.' }
      ]
    }
  },
  {
    id: 'PRJ-2026-103',
    title: 'Hospitality Chain Waste-to-Energy & Organic Composting Audit',
    clientName: 'Grand Horizon Luxury Resorts Group',
    category: 'Waste to Energy',
    location: 'Bengaluru, Karnataka',
    description: 'Zero-waste-to-landfill certification, food waste vermicomposting setup evaluation, and methane reduction recording.',
    status: 'In Progress',
    assignedConsultantId: 'ECO-NZC-2026-000002',
    assignedConsultantName: 'Priya Verma',
    payoutType: 'Percentage Commission',
    totalBudget: 120000,
    commissionPercent: 15, // Earns 18,000
    greenCreditsReward: 400,
    deadline: '2026-08-20',
    createdDate: '2026-07-24',
    clients: [
      { id: 'CLI-103-A', clientName: 'Grand Horizon Resort & Spa (Nandi Hills)', industry: 'Hospitality', location: 'Bengaluru, KA', revenueAllocated: 60000, status: 'Audit Completed', tasksAssignedCount: 2 },
      { id: 'CLI-103-B', clientName: 'Grand Horizon Business Hotel (MG Road)', industry: 'Hospitality', location: 'Bengaluru, KA', revenueAllocated: 60000, status: 'Active', tasksAssignedCount: 1 }
    ],
    procedures: [
      { stepNumber: 1, title: 'Daily Kitchen Waste Sampling', description: 'Categorize wet waste, dry recyclables, and hazardous waste over a 7-day period.', requiredDeliverable: 'Waste Audit Summary' },
      { stepNumber: 2, title: 'Biogas Digestor Installation Plan', description: 'Design 250 kg/day anaerobic digester layout for onsite LPG replacement.', requiredDeliverable: 'Technical Blueprint' }
    ],
    digitalKit: {
      kitName: 'Zero-Waste & Biogas Launch Kit',
      version: 'v2026.1',
      forms: [
        { id: 'KIT-FORM-301', title: 'Hotel Kitchen Wet Waste Audit Form', type: 'Data Intake', description: 'Daily logging form for food waste weight, organic fraction, and moisture levels.', fieldsCount: 8, status: 'Ready' }
      ],
      eBrochures: [
        { id: 'KIT-BRO-301', title: 'Zero Waste to Landfill Certification E-Brochure', description: 'Luxury hotel ESG positioning brochure explaining green certification milestones.', format: 'PDF Brochure', fileSize: '2.9 MB' }
      ],
      newsletters: [
        { id: 'KIT-NEWS-301', title: 'Hospitality Sustainability Bulletin', issue: 'Issue #05', topic: 'Circular Food Systems & Methane Abatement', summary: 'Newsletter highlighting hotel sustainability achievements for guest engagement.' }
      ],
      relationshipTools: [
        { id: 'KIT-TOOL-301', title: 'Resort General Manager Kickoff Deck', toolType: 'Kickoff Deck', description: 'Executive presentation deck for introducing zero-waste initiatives to resort staff.' }
      ]
    }
  }
];

export const INITIAL_TASKS: RealTimeTask[] = [
  {
    id: 'TASK-2026-801',
    projectId: 'PRJ-2026-101',
    projectTitle: 'Industrial Tech Park Scope 1 & 2 GHG Audit Program',
    clientName: 'CyberCity Tower A (IT Hub)',
    consultantId: 'ECO-NZC-2026-000001',
    consultantName: 'Dr. Rajesh Sharma',
    title: 'Collect & Verify Diesel Generator (DG Set) Fuel Receipts',
    category: 'Scope 1 Data',
    payoutAmount: 6000,
    greenCredits: 100,
    procedureSummary: 'Verify 2025-2026 fuel purchase logs, check meter calibration stamps, and compute fuel consumption in Liters.',
    status: 'Approved',
    submittedAt: '2026-07-23T14:30:00.000Z',
    submissionNotes: 'Verified 14 fuel invoices totalling 42,500 Liters of High-Speed Diesel. Meter calibration certificates uploaded.',
    proofDocumentUrl: 'https://ecopoly.org/docs/audit_proof_801.pdf',
    metricsSubmitted: { co2eReducedTons: 114, kwhSaved: 0, auditScore: 98 },
    adminFeedback: 'Excellent verification accuracy. Approved for payout.',
    approvedAt: '2026-07-24T09:10:00.000Z'
  },
  {
    id: 'TASK-2026-802',
    projectId: 'PRJ-2026-101',
    projectTitle: 'Industrial Tech Park Scope 1 & 2 GHG Audit Program',
    clientName: 'AeroSpace Logistics Park',
    consultantId: 'ECO-NZC-2026-000001',
    consultantName: 'Dr. Rajesh Sharma',
    title: 'Execute Thermal Infra-red Leak Audit on Central HVAC Chiller Units',
    category: 'Energy Efficiency',
    payoutAmount: 12000,
    greenCredits: 150,
    procedureSummary: 'Use thermal camera to scan cold water pipelines and compressor valves for insulation degradation.',
    status: 'Submitted',
    submittedAt: '2026-07-29T16:45:00.000Z',
    submissionNotes: 'Identified 3 major insulation gaps in Chiller B piping causing approx 8.5% energy waste. Full thermal imagery report attached.',
    proofDocumentUrl: 'https://ecopoly.org/docs/thermal_report_802.pdf',
    metricsSubmitted: { co2eReducedTons: 42, kwhSaved: 51000, auditScore: 94 }
  },
  {
    id: 'TASK-2026-803',
    projectId: 'PRJ-2026-102',
    projectTitle: '500 kWp Commercial Solar PV Feasibility & Carbon Offset',
    clientName: 'GreenTex Spinning Mill Unit 1',
    title: 'Perform Drone Shadow Mapping & Solar Irradiation Estimation',
    category: 'Solar Feasibility',
    payoutAmount: 10000,
    greenCredits: 120,
    procedureSummary: 'Conduct 3D aerial rooftop survey, measure azimuth angle, and simulate monthly power yield.',
    status: 'Open'
  },
  {
    id: 'TASK-2026-804',
    projectId: 'PRJ-2026-103',
    projectTitle: 'Hospitality Chain Waste-to-Energy Audit',
    clientName: 'Grand Horizon Resort & Spa (Nandi Hills)',
    consultantId: 'ECO-NZC-2026-000002',
    consultantName: 'Priya Verma',
    title: 'Setup Food Waste Weighing Station & Staff Training Workshop',
    category: 'Waste Management',
    payoutAmount: 8000,
    greenCredits: 150,
    procedureSummary: 'Train kitchen staff on 3-bin waste segregation at source and log daily wet waste weights.',
    status: 'Approved',
    submittedAt: '2026-07-26T11:20:00.000Z',
    submissionNotes: 'Trained 24 kitchen staff members. Daily waste reduced by 18% in first week.',
    proofDocumentUrl: 'https://ecopoly.org/docs/training_log_804.pdf',
    metricsSubmitted: { co2eReducedTons: 18, kwhSaved: 0, auditScore: 96 },
    adminFeedback: 'Great initiative. Training logs verified.',
    approvedAt: '2026-07-27T10:00:00.000Z'
  }
];

export const INITIAL_ECO_MALL_PRODUCTS: EcoMallProduct[] = [
  {
    id: 'MALL-PROD-001',
    title: 'Eco-Audit Thermal IR Imaging Leak Detector Kit',
    category: 'Audit Hardware',
    price: 45000,
    consultantIncome: 6750, // 15% income prescribed by Admin
    consultantCommissionPercent: 15,
    greenCredits: 250,
    description: 'High-precision handheld thermal camera calibrated for industrial pipe insulation leaks, electrical hot-spots, and building envelope audits.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    specifications: ['320x240 Thermal Resolution', '-20°C to 550°C Temp Range', 'Bluetooth Report Sync', 'Ecopoly Certified Software Included'],
    inStock: true,
    featured: true
  },
  {
    id: 'MALL-PROD-002',
    title: 'Ecopoly Enterprise Carbon Accounting SaaS (Annual License)',
    category: 'SaaS Software',
    price: 120000,
    consultantIncome: 18000, // 15% income
    consultantCommissionPercent: 15,
    greenCredits: 600,
    description: 'Cloud-native GHG Protocol Scope 1, 2, & 3 inventory platform with automated BRSR (Business Responsibility & Sustainability Reporting) module.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    specifications: ['Unlimited Facility Nodes', 'Automated Electricity & Fuel API Sync', 'ISO 14064 Audit Export', 'White-label Consultant Portal'],
    inStock: true,
    featured: true
  },
  {
    id: 'MALL-PROD-003',
    title: 'Smart IoT 3-Phase Energy & Power Quality Node',
    category: 'IoT Energy Nodes',
    price: 28000,
    consultantIncome: 4200, // 15% income
    consultantCommissionPercent: 15,
    greenCredits: 180,
    description: 'DIN-rail mounted IoT power meter with RS485 Modbus and 4G Cellular gateway for live factory energy telemetry.',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80',
    specifications: ['Class 0.5S Energy Accuracy', '4G LTE + MQTT Cloud Upload', 'Harmonics Analysis up to 31st', 'Over-the-Air Firmware Updates'],
    inStock: true,
    featured: false
  },
  {
    id: 'MALL-PROD-004',
    title: 'Commercial Solar PV Rooftop Assessment Kit',
    category: 'Solar Solutions',
    price: 35000,
    consultantIncome: 5250, // 15% income
    consultantCommissionPercent: 15,
    greenCredits: 200,
    description: 'Solar irradiation meter, pyranometer, digital inclinometer, and 3D shadow drone survey preset for rapid rooftop solar proposals.',
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80',
    specifications: ['Calibrated Pyranometer (W/m²)', 'Digital Compass & Inclinometer', 'Solar Yield Calculator Mobile App', 'Carrying Hard Case'],
    inStock: true,
    featured: true
  }
];

export const INITIAL_WALLETS: Record<string, ConsultantWallet> = {
  'ECO-NZC-2026-000001': {
    consultantId: 'ECO-NZC-2026-000001',
    totalBalance: 12750, // Available
    pendingPayouts: 12000, // Awaiting task approval
    totalEarnedToDate: 22750,
    totalGreenCredits: 490,
    transactions: [
      {
        id: 'TXN-901',
        date: '2026-07-24T09:10:00.000Z',
        type: 'Task Milestone',
        description: 'Approved Task TASK-2026-801: Verify Diesel Generator Fuel Receipts',
        amount: 6000,
        greenCredits: 100,
        status: 'Credited',
        referenceId: 'TASK-2026-801',
        projectId: 'PRJ-2026-101',
        projectTitle: 'Industrial Tech Park Scope 1 & 2 GHG Audit Program',
        clientName: 'CyberCity Tower A (IT Hub)'
      },
      {
        id: 'TXN-902',
        date: '2026-07-27T15:30:00.000Z',
        type: 'Eco Mall Commission',
        description: 'Eco Mall Sale: Thermal IR Camera to CyberCity Tech Park',
        amount: 6750,
        greenCredits: 250,
        status: 'Credited',
        referenceId: 'ORD-2026-701',
        projectId: 'PRJ-2026-101',
        projectTitle: 'Industrial Tech Park Scope 1 & 2 GHG Audit Program',
        clientName: 'CyberCity Tower A (IT Hub)'
      }
    ]
  },
  'ECO-NZC-2026-000002': {
    consultantId: 'ECO-NZC-2026-000002',
    totalBalance: 26000,
    pendingPayouts: 0,
    totalEarnedToDate: 26000,
    totalGreenCredits: 650,
    transactions: [
      {
        id: 'TXN-903',
        date: '2026-07-27T10:00:00.000Z',
        type: 'Task Milestone',
        description: 'Approved Task TASK-2026-804: Food Waste Weighing Station & Staff Workshop',
        amount: 8000,
        greenCredits: 150,
        status: 'Credited',
        referenceId: 'TASK-2026-804',
        projectId: 'PRJ-2026-103',
        projectTitle: 'Hospitality Chain Waste-to-Energy Audit',
        clientName: 'Grand Horizon Resort & Spa (Nandi Hills)'
      },
      {
        id: 'TXN-904',
        date: '2026-07-28T12:00:00.000Z',
        type: 'Eco Mall Commission',
        description: 'Eco Mall Sale: Carbon Accounting SaaS License',
        amount: 18000,
        greenCredits: 500,
        status: 'Credited',
        referenceId: 'ORD-2026-702',
        projectId: 'PRJ-2026-103',
        projectTitle: 'Hospitality Chain Waste-to-Energy Audit',
        clientName: 'Grand Horizon Business Hotel (MG Road)'
      }
    ]
  }
};

export const INITIAL_ECO_MALL_ORDERS: EcoMallOrder[] = [
  {
    id: 'ORD-2026-701',
    productId: 'MALL-PROD-001',
    productTitle: 'Eco-Audit Thermal IR Imaging Leak Detector Kit',
    consultantId: 'ECO-NZC-2026-000001',
    consultantName: 'Dr. Rajesh Sharma',
    clientName: 'CyberCity Tech Park',
    clientMobile: '+919812345678',
    saleAmount: 45000,
    consultantEarnedIncome: 6750,
    greenCreditsAwarded: 250,
    orderDate: '2026-07-27T14:20:00.000Z',
    status: 'Completed & Paid'
  }
];

export const INITIAL_CLIENT_ACCOUNTS: ClientAccount[] = [
  {
    id: 'CLI-ACC-101',
    clientName: 'CyberCity Tower A & B',
    companyName: 'CyberCity Eco-Infrastructure Group',
    industry: 'Software & Real Estate',
    contactPerson: 'Vikram Mehta (Chief Sustainability Officer)',
    email: 'v.mehta@cybercitytech.com',
    phone: '+919812345678',
    city: 'Gurugram',
    location: 'Cyber Hub Phase 2, HR',
    owningConsultantId: 'ECO-NZC-2026-000001',
    owningConsultantName: 'Dr. Rajesh Sharma',
    createdAt: '2026-07-21T10:00:00.000Z',
    funnelStage: 'Active Project Service',
    enrolledProjectIds: ['PRJ-2026-101', 'PRJ-2026-102'],
    purchasedProductIds: ['MALL-PROD-001', 'MALL-PROD-002'],
    totalBillingRevenue: 125000,
    totalConsultantEarningsFromClient: 24750,
    greenCreditsGenerated: 900,
    notes: 'Primary enterprise account. Permanently assigned to Dr. Rajesh Sharma. Active across GHG Audit & Rooftop Solar feasibility.'
  },
  {
    id: 'CLI-ACC-102',
    clientName: 'Grand Horizon Resort & Convention Center',
    companyName: 'Grand Horizon Hospitality Ltd',
    industry: 'Hospitality & Luxury Tourism',
    contactPerson: 'Ananya Roy (Operations Director)',
    email: 'ananya.roy@grandhorizonresorts.com',
    phone: '+919876500112',
    city: 'Bengaluru',
    location: 'Nandi Hills Road, KA',
    owningConsultantId: 'ECO-NZC-2026-000001',
    owningConsultantName: 'Dr. Rajesh Sharma',
    createdAt: '2026-07-23T11:30:00.000Z',
    funnelStage: 'Data Intake Audit',
    enrolledProjectIds: ['PRJ-2026-103'],
    purchasedProductIds: ['MALL-PROD-004'],
    totalBillingRevenue: 78000,
    totalConsultantEarningsFromClient: 18000,
    greenCreditsGenerated: 650,
    notes: 'Multi-property hospitality account. Performing organic waste to bio-CNG feasibility and installing IoT smart meters.'
  },
  {
    id: 'CLI-ACC-103',
    clientName: 'Apex Green Logistics Park',
    companyName: 'Apex Warehousing & Supply Chain',
    industry: 'Logistics & Warehousing',
    contactPerson: 'Rohan Gupta (Head of Infrastructure)',
    email: 'rohan@apexlogistics.co.in',
    phone: '+919988776655',
    city: 'Mumbai',
    location: 'Bhiwandi Hub, MH',
    owningConsultantId: 'ECO-NZC-2026-000002',
    owningConsultantName: 'Priya Verma',
    createdAt: '2026-07-25T14:15:00.000Z',
    funnelStage: 'Agreement Signed',
    enrolledProjectIds: ['PRJ-2026-102'],
    purchasedProductIds: [],
    totalBillingRevenue: 60000,
    totalConsultantEarningsFromClient: 9000,
    greenCreditsGenerated: 350,
    notes: 'Roof evaluation completed for 1.2MW solar installation. NDA and engagement agreement signed.'
  }
];

export const INITIAL_DIGITAL_KIT_LIBRARY: DigitalKitLibraryItem[] = [
  {
    id: 'KIT-BRO-001',
    title: 'Ecopoly Corporate Decarbonization & Net Zero E-Brochure 2026',
    category: 'E-Brochure',
    format: 'PDF',
    fileSize: '4.8 MB',
    description: 'Comprehensive 16-page executive brochure covering GHG Protocol Scope 1-3 audits, ESG compliance, and Green Credit monetization for C-suite clients.',
    uploadedBy: 'Admin - Net Zero Directorate',
    uploadedAt: '2026-07-28T10:00:00.000Z',
    targetProjectId: 'PRJ-2026-101',
    targetProjectTitle: 'GHG Protocol Carbon Audit Master',
    downloadsCount: 142,
    previewContent: 'ECOPOLY CORPORATE DECARBONIZATION BROCHURE\n• Executive Summary: Achieving Net Zero by 2030\n• Scope 1, 2, & 3 Audit Frameworks\n• ESG Reporting Standards (BRSR, GRI, TCFD)\n• Green Credit Monetization Flowcharts'
  },
  {
    id: 'KIT-BRO-002',
    title: 'Commercial Rooftop Solar & Microgrid Solutions E-Brochure',
    category: 'E-Brochure',
    format: 'PDF',
    fileSize: '3.2 MB',
    description: 'High-impact client brochure highlighting financial ROI, CAPEX vs OPEX models, and net metering benefits for industrial estates.',
    uploadedBy: 'Admin - Energy Engineering Cell',
    uploadedAt: '2026-07-26T14:20:00.000Z',
    targetProjectId: 'PRJ-2026-102',
    targetProjectTitle: 'Rooftop Solar & BESS Microgrid',
    downloadsCount: 98,
    previewContent: 'ROOFTOP SOLAR & BESS SOLUTION HIGHLIGHTS\n• Accelerated Depreciation & Tax Rebates\n• 25-Year Performance Guarantees\n• Integrated Battery Energy Storage (BESS)\n• Payback Period: 3.2 Years'
  },
  {
    id: 'KIT-NEWS-001',
    title: 'Monthly Client ESG & Carbon Update Newsletter Template',
    category: 'Newsletter Template',
    format: 'DOCX',
    fileSize: '1.2 MB',
    description: 'Editable Word & HTML email newsletter template for consultants to send monthly sustainability insights and progress updates to client executives.',
    uploadedBy: 'Admin - Marketing & Communications',
    uploadedAt: '2026-07-25T09:15:00.000Z',
    targetProjectId: 'PRJ-2026-101',
    targetProjectTitle: 'GHG Protocol Carbon Audit Master',
    downloadsCount: 215,
    previewContent: 'SUBJECT: [Client Name] Monthly Net Zero & Carbon Reduction Briefing - July 2026\nDear Executive Board,\nHere is your monthly carbon offset digest and regulatory update from Ecopoly Net Zero Services...'
  },
  {
    id: 'KIT-NEWS-002',
    title: 'CBAM & EU Carbon Border Tax Executive Bulletin Template',
    category: 'Newsletter Template',
    format: 'HTML',
    fileSize: '850 KB',
    description: 'Ready-to-send newsletter format explaining the Carbon Border Adjustment Mechanism (CBAM) requirements for exporting clients.',
    uploadedBy: 'Admin - Legal & Compliance',
    uploadedAt: '2026-07-24T16:00:00.000Z',
    targetProjectId: 'PRJ-2026-104',
    targetProjectTitle: 'Smart HVAC & Building Automation',
    downloadsCount: 87,
    previewContent: 'CBAM COMPLIANCE UPDATE: What Exporters Need to Know\n• Key Deadlines for EU Customs Verification\n• Calculating Embedded Carbon Intensity\n• Scope 1 & 2 Verification Guidelines'
  },
  {
    id: 'KIT-DOC-001',
    title: 'PRJ-2026-101 Data Intake Questionnaire & Audit Field Inspection Form',
    category: 'Project Documentation',
    format: 'DOCX',
    fileSize: '2.1 MB',
    description: 'Standardized operational audit checklist for collecting fuel bills, grid electricity logs, diesel generator hours, and refrigerants.',
    uploadedBy: 'Admin - Field Operations Head',
    uploadedAt: '2026-07-27T11:00:00.000Z',
    targetProjectId: 'PRJ-2026-101',
    targetProjectTitle: 'GHG Protocol Carbon Audit Master',
    downloadsCount: 310,
    previewContent: 'FIELD AUDIT INTAKE CHECKLIST\n1. Annual Utility Bills (Grid Electricity kWh)\n2. Generator Fuel Logbooks (Diesel Liters)\n3. Fleet Vehicle Fueling Statements\n4. HVAC Refrigerant Top-up Logs'
  },
  {
    id: 'KIT-DOC-002',
    title: 'PRJ-2026-102 Solar Feasibility Study & Financial Yield Calculator',
    category: 'Project Documentation',
    format: 'XLSX',
    fileSize: '4.5 MB',
    description: 'Automated Excel spreadsheet with built-in solar irradiation lookup, tariff calculations, debt service coverage, and green credit estimates.',
    uploadedBy: 'Admin - Financial Engineering',
    uploadedAt: '2026-07-23T15:30:00.000Z',
    targetProjectId: 'PRJ-2026-102',
    targetProjectTitle: 'Rooftop Solar & BESS Microgrid',
    downloadsCount: 176,
    previewContent: 'SOLAR FINANCIAL YIELD MODEL (EXCEL)\n• Inputs: Roof Area (sq.ft), Local Tariff (INR/kWh)\n• Outputs: kWp Capacity, Annual Generation (kWh), IRR (%), Payback (Months)\n• Automatic Green Credit Generation Rate: 1 credit per 1,000 kWh'
  },
  {
    id: 'KIT-DOC-003',
    title: 'Hospital & Cleanroom HVAC Energy Efficiency Audit Protocol',
    category: 'Project Documentation',
    format: 'PDF',
    fileSize: '3.6 MB',
    description: 'Technical guidance protocol for conducting air change rate measurements, chiller COP testing, and HEPA filter pressure drop checks.',
    uploadedBy: 'Admin - Healthcare Solutions Cell',
    uploadedAt: '2026-07-22T12:00:00.000Z',
    targetProjectId: 'PRJ-2026-104',
    targetProjectTitle: 'Smart HVAC & Building Automation',
    downloadsCount: 112,
    previewContent: 'CLEANROOM HVAC EFFICIENCY PROTOCOL\n• Air Changes Per Hour (ACH) Verification\n• Variable Frequency Drive (VFD) Modulation Logs\n• Chilled Water Delta T Optimization Guidelines'
  },
  {
    id: 'KIT-TOOL-001',
    title: 'Corporate Client Master Engagement Agreement & NDA Template',
    category: 'Relationship Tool',
    format: 'DOCX',
    fileSize: '950 KB',
    description: 'Legally vetted non-disclosure agreement and consulting service agreement drafted for Ecopoly consultants.',
    uploadedBy: 'Admin - Legal Directorate',
    uploadedAt: '2026-07-21T08:00:00.000Z',
    downloadsCount: 420,
    previewContent: 'MASTER SERVICES AGREEMENT & NON-DISCLOSURE\nThis Agreement is entered into between Ecopoly Net Zero Services and [Client Organization Name] for ESG Audit & Decarbonization Advisory...'
  },
  {
    id: 'KIT-TOOL-002',
    title: 'Executive Board Pitch Deck (35-Slide Customizable Presentation)',
    category: 'Relationship Tool',
    format: 'PPTX',
    fileSize: '15.2 MB',
    description: 'High-converting presentation slides equipped with animations, financial charts, case studies, and Ecopoly accreditation badges.',
    uploadedBy: 'Admin - Creative Strategy',
    uploadedAt: '2026-07-20T10:00:00.000Z',
    downloadsCount: 380,
    previewContent: 'EXECUTIVE PITCH DECK SLIDE OUTLINE\nSlide 1: The Cost of Carbon Inaction\nSlide 2: Regulatory Mandates (BRSR & SEC)\nSlide 3: Ecopoly Turnkey Decarbonization Roadmap\nSlide 4: Guaranteed Green Credit Yields'
  }
];

