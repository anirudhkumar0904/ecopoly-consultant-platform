import express, { Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import cookieParser from 'cookie-parser';
import QRCode from 'qrcode';
import { renderToStream, Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import React from 'react';
import crypto from 'crypto';

declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import {
  INITIAL_CONSULTANTS,
  INITIAL_PROJECTS,
  INITIAL_TASKS,
  INITIAL_ECO_MALL_PRODUCTS,
  INITIAL_WALLETS,
  INITIAL_ECO_MALL_ORDERS,
  INITIAL_CLIENT_ACCOUNTS,
  INITIAL_DIGITAL_KIT_LIBRARY
} from './src/data/mockData';
import {
  Consultant,
  NotificationLog,
  NetZeroProject,
  RealTimeTask,
  EcoMallProduct,
  ConsultantWallet,
  EcoMallOrder,
  ClientAccount,
  DigitalKitLibraryItem
} from './src/types.js';

// In-memory store for Consultants and Notifications (Google Sheet CRM Simulator)
let consultantsStore: Consultant[] = [...INITIAL_CONSULTANTS];
let projectsStore: NetZeroProject[] = [...INITIAL_PROJECTS];
let tasksStore: RealTimeTask[] = [...INITIAL_TASKS];
let ecoMallProductsStore: EcoMallProduct[] = [...INITIAL_ECO_MALL_PRODUCTS];
let walletsStore: Record<string, ConsultantWallet> = { ...INITIAL_WALLETS };
let ecoMallOrdersStore: EcoMallOrder[] = [...INITIAL_ECO_MALL_ORDERS];
let clientAccountsStore: ClientAccount[] = [...INITIAL_CLIENT_ACCOUNTS];
let digitalKitLibraryStore: DigitalKitLibraryItem[] = [...INITIAL_DIGITAL_KIT_LIBRARY];

let notificationsLog: NotificationLog[] = [
  {
    id: 'NOTIF-001',
    type: 'Email',
    recipient: 'rajesh.sharma@example.com',
    subjectOrHeader: 'Ecopoly Net Zero Appointment Letter & Acceptance Link',
    messagePreview: 'Dear Dr. Rajesh Sharma, congratulations on your appointment as Ecopoly Net Zero Consultant (ECO-NZC-2026-000001)...',
    timestamp: '2026-07-20T09:30:05.000Z',
    status: 'Delivered',
    channel: 'Gmail API'
  },
  {
    id: 'NOTIF-002',
    type: 'WhatsApp',
    recipient: '+919876543210',
    subjectOrHeader: 'Ecopoly Onboarding Welcome',
    messagePreview: 'Congratulations! Your Consultant ID is ECO-NZC-2026-000001. Accept your appointment here: https://ecopoly.org/consultant/accept/a8f9e12c...',
    timestamp: '2026-07-20T09:30:08.000Z',
    status: 'Delivered',
    channel: 'WhatsApp Business API'
  }
];

// Helper to pad numbers
function padZero(num: number, size: number): string {
  let s = num + '';
  while (s.length < size) s = '0' + s;
  return s;
}

// Random token generator
function generateToken(length = 64): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let token = '';
  for (let i = 0; i < length; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
}

// Initialize Gemini Client server-side
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;
if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

// Initialize Supabase Backend Client
const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));
  app.use(cookieParser());

  // --- AUTH MIDDLEWARE ---
  const verifyAuth = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const accessToken = req.cookies['sb-access-token'];
      if (!accessToken) return res.status(401).json({ error: 'Unauthorized: No token provided' });
      
      const { data: { user }, error } = await supabase.auth.getUser(accessToken);
      if (error || !user) return res.status(401).json({ error: 'Unauthorized: Invalid token' });
      
      req.user = user;
      next();
    } catch (err) {
      console.error('Auth verification error:', err);
      res.status(500).json({ error: 'Internal server error during authentication' });
    }
  };

  const requireAdmin = async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    // Securely check Supabase metadata for the admin role instead of email substring matching
    if (req.user.app_metadata?.role === 'admin' || req.user.user_metadata?.role === 'admin') {
      next();
    } else {
      res.status(403).json({ error: 'Forbidden: Admin access required' });
    }
  };

  const requireConsultant = async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    // Securely query the public.users table to verify this identity has a linked consultant profile
    const { data: profile, error } = await supabase.from('users').select('consultant_id').eq('id', req.user.id).single();
    
    if (profile?.consultant_id) {
      next();
    } else {
      res.status(403).json({ error: 'Forbidden: Consultant profile required' });
    }
  };

  // --- AUTH API ROUTES ---
  app.post('/api/auth/login', async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      
      if (error || !data.session) {
        console.error('Login failed for', email, error?.message);
        if (data?.user) {
          const { error: insertErr } = await supabase.from('login_history').insert({ user_id: data.user.id, status: 'FAILED' });
          if (insertErr) console.error(insertErr);
        }
        return res.status(401).json({ error: error?.message || 'Login failed' });
      }

      const { error: histErr } = await supabase.from('login_history').insert({ user_id: data.user.id, status: 'SUCCESS' });
      if (histErr) console.error(histErr);
      const { error: upErr } = await supabase.from('users').upsert({ id: data.user.id }, { onConflict: 'id' });
      if (upErr) console.error(upErr);

      const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict' as const,
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      };
      
      res.cookie('sb-access-token', data.session.access_token, cookieOptions);
      res.cookie('sb-refresh-token', data.session.refresh_token, cookieOptions);
      
      res.json({ message: 'Login successful', user: data.user });
    } catch (err) {
      console.error('Login error:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.post('/api/auth/refresh', async (req: Request, res: Response) => {
    try {
      const refreshToken = req.cookies['sb-refresh-token'];
      if (!refreshToken) return res.status(401).json({ error: 'No refresh token' });

      const { data, error } = await supabase.auth.refreshSession({ refresh_token: refreshToken });
      
      if (error || !data.session) {
        res.clearCookie('sb-access-token');
        res.clearCookie('sb-refresh-token');
        return res.status(401).json({ error: 'Invalid refresh token' });
      }

      const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict' as const,
        maxAge: 7 * 24 * 60 * 60 * 1000
      };
      
      res.cookie('sb-access-token', data.session.access_token, cookieOptions);
      res.cookie('sb-refresh-token', data.session.refresh_token, cookieOptions);
      
      res.json({ message: 'Token refreshed' });
    } catch (err) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.post('/api/auth/logout', async (req: Request, res: Response) => {
    try {
      const accessToken = req.cookies['sb-access-token'];
      if (accessToken) {
        const { error } = await supabase.auth.signOut(accessToken);
        if (error) console.error('Signout error:', error);
      }
      res.clearCookie('sb-access-token');
      res.clearCookie('sb-refresh-token');
      res.json({ message: 'Logged out successfully' });
    } catch (err) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.get('/api/auth/me', verifyAuth, (req: Request, res: Response) => {
    res.json({ user: req.user });
  });

  // API Routes
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Get all consultants (CRM Data)
  app.get('/api/consultants', async (req: Request, res: Response) => {
    try {
      if (!supabaseUrl || !supabaseKey) {
        throw new Error('Supabase configuration is missing or unavailable.');
      }
      
      const { data, error } = await supabase
        .from('consultants')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      
      // Map DB rows back to the frontend's expected TypeScript interface
      const mappedConsultants = data.map(row => ({
        id: row.display_id,
        appointmentId: row.appointment_id,
        kitNumber: row.kit_number || undefined,
        token: '', // Tokens are not stored in DB yet, unmigrated APIs handle them in memory
        tokenExpiry: '',
        name: row.name,
        email: row.email,
        mobile: row.mobile,
        address: row.address || '',
        city: row.city || '',
        state: row.state || '',
        country: row.country || '',
        profession: row.profession || '',
        referralCode: 'DIRECT-RECRUIT',
        status: row.status,
        createdAt: row.created_at,
        issueDate: row.created_at.slice(0, 10),
        expiryDate: '',
        acceptedAt: row.accepted_at || undefined,
        ipAddress: row.ip_address || undefined,
        browser: row.browser || undefined,
        device: row.device || undefined,
        location: row.location || undefined,
        digitalSignature: row.digital_signature || undefined,
        kitReleased: !!row.kit_number,
        learningStatus: row.learning_status,
        learningProgressPercentage: row.learning_progress_percentage,
        greenCredits: 0,
        clientCount: 0,
        projectCount: 0
      }));

      res.json({ consultants: mappedConsultants });
    } catch (err: any) {
      console.error('Supabase GET /consultants error:', err);
      res.status(500).json({ error: err.message || 'Failed to fetch consultants from database' });
    }
  });

  // Get notifications log
  app.get('/api/notifications', (req: Request, res: Response) => {
    res.json({ notifications: notificationsLog });
  });

  // Helper for generating PDF Buffer
  const generateAppointmentPDF = async (name: string, displayId: string, appointmentId: string): Promise<Buffer> => {
    const styles = StyleSheet.create({
      page: { flexDirection: 'column', padding: 40, fontFamily: 'Helvetica' },
      header: { fontSize: 24, marginBottom: 20, textAlign: 'center', color: '#064e3b' },
      text: { fontSize: 12, marginBottom: 10, color: '#333' }
    });

    const doc = React.createElement(Document, null, 
      React.createElement(Page, { size: "A4", style: styles.page }, 
        React.createElement(View, null, 
          React.createElement(Text, { style: styles.header }, "Ecopoly Official Appointment Letter"),
          React.createElement(Text, { style: styles.text }, `Name: ${name}`),
          React.createElement(Text, { style: styles.text }, `Consultant ID: ${displayId}`),
          React.createElement(Text, { style: styles.text }, `Appointment ID: ${appointmentId}`),
          React.createElement(Text, { style: styles.text }, `Date of Issue: ${new Date().toISOString().slice(0, 10)}`)
        )
      )
    );

    const stream = await renderToStream(doc);
    return new Promise((resolve, reject) => {
      const chunks: any[] = [];
      stream.on('data', chunk => chunks.push(chunk));
      stream.on('end', () => resolve(Buffer.concat(chunks)));
      stream.on('error', err => reject(err));
    });
  };

  // Step 1 - 8: Register Consultant & Auto-generate IDs, Tokens, Appointment
  app.post('/api/consultants/register', async (req: Request, res: Response) => {
    try {
      const { name, email, mobile, address, city, state, country, profession, referralCode } = req.body;

      if (!name || !email || !mobile) {
        return res.status(400).json({ error: 'Name, Email, and Mobile are required.' });
      }

      if (!supabaseUrl || !supabaseKey) {
        throw new Error('Supabase configuration is missing or unavailable.');
      }

      // Check existing email in Supabase
      const { data: existingData, error: checkError } = await supabase
        .from('consultants')
        .select('id, display_id')
        .eq('email', email.toLowerCase())
        .is('deleted_at', null)
        .maybeSingle();

      if (checkError && checkError.code !== 'PGRST116') {
        throw checkError;
      }

      if (existingData) {
        return res.status(400).json({
          error: `A consultant with email ${email} is already registered under ID ${existingData.display_id}.`
        });
      }

      // Generate Auto-Incremented Consultant ID via Sequence (Atomic)
      const { data: seqValue, error: seqError } = await supabase.rpc('get_next_consultant_sequence');
      
      if (seqError) throw seqError;
      
      const count = seqValue || (consultantsStore.length + 1);
      const consultantId = `ECO-NZC-2026-${padZero(count, 6)}`;

      // Generate Appointment ID (APT-YYYYMMDD-XXXXXX)
      const now = new Date();
      const datePart = now.toISOString().slice(0, 10).replace(/-/g, '');
      const appointmentId = `APT-${datePart}-${padZero(count, 6)}`;

      // Generate 64-char Secure Token
      const token = generateToken(64);

      // Expiry dates (30 days)
      const expiry = new Date();
      expiry.setDate(now.getDate() + 30);

      const issueDateStr = now.toISOString().slice(0, 10);
      const expiryDateStr = expiry.toISOString().slice(0, 10);

      // Generate PDF Buffer
      const pdfBuffer = await generateAppointmentPDF(name, consultantId, appointmentId);
      
      // Generate QR Code Buffer
      const acceptanceUrl = `https://ecopoly.org/consultant/accept/${token}`;
      const qrDataUrl = await QRCode.toDataURL(acceptanceUrl, { errorCorrectionLevel: 'H' });
      const qrBuffer = Buffer.from(qrDataUrl.split(',')[1], 'base64');

      // Attempt to upload to Supabase Storage (ignoring errors to allow local dev without storage buckets setup)
      let pdfUrl = '';
      let qrUrl = '';
      try {
        await supabase.storage.from('documents').upload(`appointments/${appointmentId}.pdf`, pdfBuffer, { contentType: 'application/pdf', upsert: true });
        await supabase.storage.from('documents').upload(`qrcodes/${consultantId}.png`, qrBuffer, { contentType: 'image/png', upsert: true });
        
        pdfUrl = `appointments/${appointmentId}.pdf`;
        qrUrl = `qrcodes/${consultantId}.png`;
      } catch (e) {
        console.warn('Could not upload to Supabase storage, using mock paths', e);
        pdfUrl = `mock/appointments/${appointmentId}.pdf`;
        qrUrl = `mock/qrcodes/${consultantId}.png`;
      }

      // 1. Insert into Supabase `consultants`
      const { error: insertError } = await supabase.from('consultants').insert({
        display_id: consultantId,
        appointment_id: appointmentId,
        name,
        email: email.toLowerCase(),
        mobile,
        profession: profession || 'Sustainability Professional',
        address: address || '',
        city: city || 'New Delhi',
        state: state || 'Delhi',
        country: country || 'India',
        status: 'Pending',
        learning_status: 'Not Started',
        learning_progress_percentage: 0
      });

      if (insertError) {
        if (insertError.code === '23505') {
          return res.status(400).json({ error: 'A consultant with this email or mobile is already registered.' });
        }
        throw insertError;
      }

      // 2. Insert into `consultant_invitations`
      const { error: invError } = await supabase.from('consultant_invitations').insert({
        consultant_id: consultantId,
        token: token,
        expires_at: expiry.toISOString(),
        appointment_pdf_url: pdfUrl,
        qr_code_url: qrUrl
      });
      if (invError) throw invError;

      // Mock email sending (plug in provider here later)
      console.log(`[EMAIL DISPATCH] Sending appointment letter to ${email} for ${name}...`);

      const newConsultant: Consultant = {
        id: consultantId,
        appointmentId: appointmentId,
        token: token,
        tokenExpiry: expiry.toISOString(),
        name,
        email,
        mobile,
        address: address || '',
        city: city || 'New Delhi',
        state: state || 'Delhi',
        country: country || 'India',
        profession: profession || 'Sustainability Professional',
        referralCode: referralCode || 'DIRECT-RECRUIT',
        status: 'Pending',
        createdAt: now.toISOString(),
        issueDate: issueDateStr,
        expiryDate: expiryDateStr,
        kitReleased: false,
        learningStatus: 'Not Started',
        learningProgressPercentage: 0,
        greenCredits: 0,
        clientCount: 0,
        projectCount: 0
      };

      // Also push to in-memory array to keep unmigrated APIs working seamlessly
      consultantsStore.unshift(newConsultant);

      res.json({
        success: true,
        message: 'Consultant successfully registered and appointment generated.',
        consultant: newConsultant,
        acceptanceUrl
      });
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: err.message || 'Server registration error' });
    }
  });

  // Get consultant by token for Acceptance Page
  app.get('/api/consultants/token/:token', async (req: Request, res: Response) => {
    try {
      const { token } = req.params;
      
      // Query from DB via invitations table
      const { data: invData, error: invError } = await supabase
        .from('consultant_invitations')
        .select(`
          status, expires_at,
          consultants (*)
        `)
        .eq('token', token)
        .maybeSingle();

      if (invError || !invData || !invData.consultants) {
        // Fallback to memory store if not migrated
        const memConsultant = consultantsStore.find(c => c.token === token);
        if (memConsultant) return res.json({ consultant: memConsultant });
        return res.status(404).json({ error: 'Appointment token not found or invalid.' });
      }

      if (new Date(invData.expires_at) < new Date() && invData.status === 'pending') {
        return res.status(400).json({ error: 'This invitation link has expired.' });
      }

      const cData: any = Array.isArray(invData.consultants) ? invData.consultants[0] : invData.consultants;
      
      // Map DB row to TypeScript interface
      const dbConsultant: Consultant = {
        id: cData.display_id,
        appointmentId: cData.appointment_id,
        kitNumber: cData.kit_number || undefined,
        token: token,
        tokenExpiry: invData.expires_at,
        name: cData.name,
        email: cData.email,
        mobile: cData.mobile,
        address: cData.address || '',
        city: cData.city || '',
        state: cData.state || '',
        country: cData.country || '',
        profession: cData.profession || '',
        referralCode: 'DIRECT-RECRUIT',
        status: invData.status === 'accepted' ? 'Accepted' : cData.status,
        createdAt: cData.created_at,
        issueDate: cData.created_at.slice(0, 10),
        expiryDate: invData.expires_at.slice(0, 10),
        kitReleased: !!cData.kit_number,
        learningStatus: cData.learning_status,
        learningProgressPercentage: cData.learning_progress_percentage,
        greenCredits: 0,
        clientCount: 0,
        projectCount: 0
      };

      res.json({ consultant: dbConsultant });
    } catch (err) {
      res.status(500).json({ error: 'Failed to retrieve invitation token details' });
    }
  });

  // Step 9: Send OTP for acceptance
  app.post('/api/consultants/otp/send', (req: Request, res: Response) => {
    const { mobile } = req.body;
    // Mock OTP generation (e.g. 582914)
    const mockOTP = '582914';
    res.json({
      success: true,
      message: `OTP sent to ${mobile || 'registered mobile number'}.`,
      mockCode: mockOTP
    });
  });

  // Step 9-12: Process Acceptance
  app.post('/api/consultants/accept', async (req: Request, res: Response) => {
    try {
      const { token, typedName, signatureBase64, ipAddress, userAgent, location } = req.body;

      // Find token in DB
      const { data: invData, error: invError } = await supabase
        .from('consultant_invitations')
        .select(`id, consultant_id, status, consultants (*)`)
        .eq('token', token)
        .maybeSingle();
      
      if (invError || !invData) {
        return res.status(404).json({ error: 'Invalid invitation token.' });
      }
      
      if (invData.status === 'accepted') {
        return res.status(400).json({ error: 'This appointment has already been accepted and the token cannot be reused.' });
      }
      
      if (invData.status !== 'pending') {
        return res.status(400).json({ error: 'This invitation token is not in a valid pending state.' });
      }
      
      if (new Date(invData.expires_at) < new Date()) {
        return res.status(400).json({ error: 'This invitation token has expired.' });
      }

      // Calculate Kit Number from DB
      const { count: acceptedCount } = await supabase.from('consultants').select('*', { count: 'exact', head: true }).eq('status', 'Accepted');
      const kitNumber = padZero((acceptedCount || 0) + 1, 6);
      
      const now = new Date().toISOString();

      // Update Consultant
      const { error: updateError } = await supabase
        .from('consultants')
        .update({
          status: 'Accepted',
          kit_number: kitNumber,
          digital_signature: typedName,
          ip_address: ipAddress || null,
          browser: userAgent || null,
          location: location || null,
          accepted_at: now,
          learning_status: 'In Progress',
          learning_progress_percentage: 10
        })
        .eq('display_id', invData.consultant_id);
      
      if (updateError) throw updateError;

      // Update Invitation
      await supabase
        .from('consultant_invitations')
        .update({ status: 'accepted', accepted_at: now })
        .eq('id', invData.id);

      // Mock Welcome Email Dispatch (Plug in SES/Resend later)
      const cData: any = Array.isArray(invData.consultants) ? invData.consultants[0] : invData.consultants;
      console.log(`[EMAIL DISPATCH] Sending Welcome Kit #${kitNumber} to ${cData.email}...`);

      const updatedConsultant: Consultant = {
        id: cData.display_id,
        appointmentId: cData.appointment_id,
        kitNumber: kitNumber,
        token: token,
        tokenExpiry: '',
        name: cData.name,
        email: cData.email,
        mobile: cData.mobile,
        address: cData.address || '',
        city: cData.city || '',
        state: cData.state || '',
        country: cData.country || '',
        profession: cData.profession || '',
        referralCode: 'DIRECT-RECRUIT',
        status: 'Accepted',
        createdAt: cData.created_at,
        issueDate: cData.created_at.slice(0, 10),
        expiryDate: '',
        kitReleased: true,
        learningStatus: 'In Progress',
        learningProgressPercentage: 10,
        greenCredits: 0,
        clientCount: 0,
        projectCount: 0
      };

      // Also update memory store to keep the CRM dashboard functioning (since it reads the list via /api/consultants which we modified to read DB, wait, no, the CRM reads /api/consultants which returns DB data now, so we are good).
      
      res.json({
        success: true,
        message: 'Appointment successfully accepted and Digital Kit released!',
        consultant: updatedConsultant
      });
    } catch (err: any) {
      console.error('Acceptance error:', err);
      res.status(500).json({ error: err.message || 'Acceptance processing failed.' });
    }
  });

  // Update learning progress & Green Credits
  app.post('/api/learning/progress', (req: Request, res: Response) => {
    const { consultantId, progress, creditsToAdd } = req.body;
    const consultant = consultantsStore.find(c => c.id === consultantId);
    if (!consultant) {
      return res.status(404).json({ error: 'Consultant not found' });
    }

    consultant.learningProgressPercentage = Math.min(100, progress);
    if (progress >= 100) {
      consultant.learningStatus = 'Completed';
    } else if (progress > 0) {
      consultant.learningStatus = 'In Progress';
    }

    if (creditsToAdd) {
      consultant.greenCredits += creditsToAdd;
    }

    res.json({ success: true, consultant });
  });

  // ---------------------------------------------------------------------------
  // REAL-TIME PROJECTS & TASKS DISPATCHER ENDPOINTS
  // ---------------------------------------------------------------------------
  app.get('/api/projects', (req: Request, res: Response) => {
    res.json({ projects: projectsStore });
  });

  app.post('/api/projects', (req: Request, res: Response) => {
    const {
      title,
      clientName,
      clients,
      category,
      location,
      description,
      payoutType,
      totalBudget,
      fixedPayoutAmount,
      commissionPercent,
      greenCreditsReward,
      procedures,
      paymentLevels,
      deadline
    } = req.body;

    const newProject: NetZeroProject = {
      id: `PRJ-2026-${100 + projectsStore.length + 1}`,
      title: title || 'Net Zero Carbon Audit Project',
      clientName: clientName || 'Enterprise Client',
      clients: clients && Array.isArray(clients) ? clients : [
        { id: `CLI-${Date.now()}-1`, clientName: clientName || 'Primary Enterprise Facility', industry: 'Industrial / Commercial', location: location || 'India Hub', revenueAllocated: Number(totalBudget) || 25000, status: 'Active', tasksAssignedCount: 1 }
      ],
      category: category || 'GHG Audit',
      location: location || 'India Hub',
      description: description || 'Scope 1, 2, & 3 GHG protocol verification and carbon offset strategy.',
      status: 'Open',
      payoutType: payoutType || 'Fixed Amount',
      totalBudget: Number(totalBudget) || 25000,
      fixedPayoutAmount: fixedPayoutAmount ? Number(fixedPayoutAmount) : (payoutType === 'Fixed Amount' ? Number(totalBudget) : undefined),
      commissionPercent: commissionPercent ? Number(commissionPercent) : undefined,
      greenCreditsReward: Number(greenCreditsReward) || 300,
      digitalKit: req.body.digitalKit || {
        kitName: `${title || 'Project'} Launch Kit`,
        version: 'v2026.1',
        forms: [
          { id: `KIT-FORM-${Date.now()}-1`, title: 'On-site Energy & Emissions Intake Form', type: 'Data Intake', description: 'Interactive field audit form for recording utility bills, sub-meters, and equipment runtimes.', fieldsCount: 10, status: 'Ready' },
          { id: `KIT-FORM-${Date.now()}-2`, title: 'Facility Onboarding Baseline Survey', type: 'Client Onboarding Form', description: 'Pre-audit questionnaire for client engineers to provide baseline building parameters.', fieldsCount: 8, status: 'Ready' }
        ],
        eBrochures: [
          { id: `KIT-BRO-${Date.now()}-1`, title: `${category || 'Net Zero'} Executive E-Brochure (PDF)`, description: 'Co-branded marketing flyer and decarbonization ROI presentation for C-suite client stakeholders.', format: 'PDF Brochure', fileSize: '3.5 MB' }
        ],
        newsletters: [
          { id: `KIT-NEWS-${Date.now()}-1`, title: 'Quarterly Decarbonization & ESG Insights Digest', issue: 'Issue #01', topic: 'Net Zero Roadmap Execution', summary: 'Pre-written digital newsletter template to share with client leadership to maintain advisory engagement.' }
        ],
        relationshipTools: [
          { id: `KIT-TOOL-${Date.now()}-1`, title: 'Client Non-Disclosure Agreement (NDA) & Terms', toolType: 'Client Engagement Agreement & NDA', description: 'Legal framework terms of engagement ready for client signature.' },
          { id: `KIT-TOOL-${Date.now()}-2`, title: 'Executive Kickoff Slide Deck', toolType: 'Kickoff Deck', description: '12-slide presentation deck to introduce project deliverables to client management.' }
        ]
      },
      procedures: procedures && Array.isArray(procedures) ? procedures : [
        { stepNumber: 1, title: 'Scope & Data Intake', description: 'Review energy bills, fuel invoices, and facility floorplans.', requiredDeliverable: 'Utility Matrix' },
        { stepNumber: 2, title: 'On-site Audit & Measurements', description: 'Perform emissions measurement and equipment inspection.', requiredDeliverable: 'Audit Findings Report' }
      ],
      paymentLevels: paymentLevels || undefined,
      deadline: deadline || '2026-10-31',
      createdDate: new Date().toISOString().split('T')[0]
    };

    projectsStore.unshift(newProject);
    res.json({ success: true, project: newProject });
  });

  app.get('/api/tasks', (req: Request, res: Response) => {
    res.json({ tasks: tasksStore });
  });

  app.post('/api/tasks', (req: Request, res: Response) => {
    const { projectId, clientName, title, category, payoutAmount, greenCredits, procedureSummary, consultantId, consultantName } = req.body;
    const project = projectsStore.find(p => p.id === projectId);

    const isAssigned = Boolean(consultantId && consultantName);

    const newTask: RealTimeTask = {
      id: `TASK-2026-${800 + tasksStore.length + 1}`,
      projectId: projectId || (project ? project.id : 'PRJ-2026-101'),
      projectTitle: project ? project.title : 'Net Zero Audit Project',
      clientName: clientName || (project ? project.clientName : 'Client Unit 1'),
      title: title || 'Collect Energy Baseline Data',
      category: category || 'Data Intake',
      payoutAmount: Number(payoutAmount) || 5000,
      greenCredits: Number(greenCredits) || 100,
      procedureSummary: procedureSummary || 'Follow standard operating procedure (SOP) step 1 to collect data.',
      status: isAssigned ? 'Accepted' : 'Open',
      consultantId: consultantId || undefined,
      consultantName: consultantName || undefined
    };

    if (isAssigned && project) {
      if (project.status === 'Open') {
        project.status = 'In Progress';
      }
      project.assignedConsultantId = consultantId;
      project.assignedConsultantName = consultantName;
    }

    // Add notification log if assigned to consultant
    if (isAssigned) {
      notificationsLog.unshift({
        id: `NOTIF-${Date.now()}`,
        type: 'Email',
        recipient: consultantName ? `${consultantName} (${consultantId})` : consultantId,
        subjectOrHeader: `New Net Zero Task Assigned: ${title}`,
        messagePreview: `Task assigned by Admin with ₹${Number(payoutAmount).toLocaleString()} monetary reward and ${greenCredits} Green Credits. SOP: ${procedureSummary.slice(0, 80)}...`,
        timestamp: new Date().toISOString(),
        status: 'Delivered',
        channel: 'Gmail API'
      });
    }

    tasksStore.unshift(newTask);
    res.json({ success: true, task: newTask });
  });

  app.post('/api/tasks/bulk-assign', (req: Request, res: Response) => {
    const { projectId, clientName, title, category, payoutAmount, payoutType, rewardPercentage, greenCredits, procedureSummary, consultantsList } = req.body;
    const project = projectsStore.find(p => p.id === projectId);

    if (!Array.isArray(consultantsList) || consultantsList.length === 0) {
      return res.status(400).json({ error: 'consultantsList must be a non-empty array' });
    }

    const createdTasks: RealTimeTask[] = [];

    consultantsList.forEach((c: { id: string; name: string }) => {
      const newTask: RealTimeTask = {
        id: `TASK-2026-${800 + tasksStore.length + 1}`,
        projectId: projectId || (project ? project.id : 'PRJ-2026-101'),
        projectTitle: project ? project.title : 'Net Zero Audit Project',
        clientName: clientName || (project ? project.clientName : 'Client Unit 1'),
        title: title || 'Net Zero Assignment Task',
        category: category || 'GHG Audit',
        payoutAmount: Number(payoutAmount) || 5000,
        greenCredits: Number(greenCredits) || 100,
        procedureSummary: procedureSummary || 'Follow standard operating procedure (SOP) step.',
        status: 'Accepted',
        consultantId: c.id,
        consultantName: c.name
      };

      tasksStore.unshift(newTask);
      createdTasks.push(newTask);

      notificationsLog.unshift({
        id: `NOTIF-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        type: 'Email',
        recipient: `${c.name} (${c.id})`,
        subjectOrHeader: `New Net Zero Task Assigned: ${title}`,
        messagePreview: `Task assigned by Admin with ${payoutType === 'Percentage-Based Reward' ? `${rewardPercentage}% Commission` : 'Fixed'} payout (₹${Number(payoutAmount).toLocaleString()}) & ${greenCredits} GCR. SOP: ${procedureSummary.slice(0, 80)}...`,
        timestamp: new Date().toISOString(),
        status: 'Delivered',
        channel: 'Gmail API'
      });
    });

    if (project && project.status === 'Open') {
      project.status = 'In Progress';
    }

    res.json({ success: true, count: createdTasks.length, tasks: createdTasks });
  });

  // Consultant accepts task
  app.post('/api/tasks/:id/accept', (req: Request, res: Response) => {
    const { consultantId, consultantName } = req.body;
    const task = tasksStore.find(t => t.id === req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    task.status = 'Accepted';
    task.consultantId = consultantId;
    task.consultantName = consultantName;

    // Update project status
    const project = projectsStore.find(p => p.id === task.projectId);
    if (project && project.status === 'Open') {
      project.status = 'In Progress';
      project.assignedConsultantId = consultantId;
      project.assignedConsultantName = consultantName;
    }

    res.json({ success: true, task });
  });

  // Consultant submits performance & output proof
  app.post('/api/tasks/:id/submit', (req: Request, res: Response) => {
    const { submissionNotes, proofDocumentUrl, metricsSubmitted } = req.body;
    const task = tasksStore.find(t => t.id === req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    task.status = 'Submitted';
    task.submittedAt = new Date().toISOString();
    task.submissionNotes = submissionNotes || 'Task completed as per standard procedure.';
    task.proofDocumentUrl = proofDocumentUrl || 'https://ecopoly.org/docs/audit_report_proof.pdf';
    task.metricsSubmitted = metricsSubmitted || { co2eReducedTons: 15, kwhSaved: 25000, auditScore: 95 };

    res.json({ success: true, task });
  });

  // Admin approves task submission -> Credits consultant wallet & Green credits
  app.post('/api/tasks/:id/approve', (req: Request, res: Response) => {
    const { adminFeedback } = req.body;
    const task = tasksStore.find(t => t.id === req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    task.status = 'Approved';
    task.approvedAt = new Date().toISOString();
    task.adminFeedback = adminFeedback || 'Approved by Ecopoly Admin Desk.';

    const consultantId = task.consultantId || 'ECO-NZC-2026-000001';

    // Helper: Initialize wallet if not present
    if (!walletsStore[consultantId]) {
      walletsStore[consultantId] = {
        consultantId,
        totalBalance: 0,
        pendingPayouts: 0,
        totalEarnedToDate: 0,
        totalGreenCredits: 0,
        transactions: []
      };
    }

    const wallet = walletsStore[consultantId];
    wallet.totalBalance += task.payoutAmount;
    wallet.totalEarnedToDate += task.payoutAmount;
    wallet.totalGreenCredits += task.greenCredits;

    wallet.transactions.unshift({
      id: `TXN-${Date.now()}`,
      date: new Date().toISOString(),
      type: 'Task Milestone',
      description: `Approved Task ${task.id}: ${task.title}`,
      amount: task.payoutAmount,
      greenCredits: task.greenCredits,
      status: 'Credited',
      referenceId: task.id,
      projectId: task.projectId,
      projectTitle: task.projectTitle,
      clientName: task.clientName || 'General Project Client'
    });

    // Also update consultant profile green credits in main store
    const consultant = consultantsStore.find(c => c.id === consultantId);
    if (consultant) {
      consultant.greenCredits += task.greenCredits;
      consultant.projectCount += 1;
    }

    res.json({ success: true, task, wallet });
  });

  // ---------------------------------------------------------------------------
  // ECO MALL & CONSULTANT PREDEFINED INCOME ENDPOINTS
  // ---------------------------------------------------------------------------
  app.get('/api/eco-mall/products', (req: Request, res: Response) => {
    res.json({ products: ecoMallProductsStore });
  });

  app.post('/api/eco-mall/products', (req: Request, res: Response) => {
    const { title, category, price, consultantIncome, consultantCommissionPercent, greenCredits, description, imageUrl, specifications } = req.body;
    const priceNum = Number(price) || 20000;
    const incomeNum = consultantIncome ? Number(consultantIncome) : Math.round(priceNum * 0.15);

    const newProduct: EcoMallProduct = {
      id: `MALL-PROD-${padZero(ecoMallProductsStore.length + 1, 3)}`,
      title: title || 'Net Zero Carbon Monitoring Node',
      category: category || 'Audit Hardware',
      price: priceNum,
      consultantIncome: incomeNum,
      consultantCommissionPercent: consultantCommissionPercent ? Number(consultantCommissionPercent) : 15,
      greenCredits: Number(greenCredits) || 150,
      description: description || 'Ecopoly certified Net Zero hardware/software tool for carbon consultants.',
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
      specifications: specifications && Array.isArray(specifications) ? specifications : ['Ecopoly Certified', '1 Year Warranty', 'Full API Access'],
      inStock: true,
      featured: true
    };

    ecoMallProductsStore.unshift(newProduct);
    res.json({ success: true, product: newProduct });
  });

  app.get('/api/eco-mall/orders', (req: Request, res: Response) => {
    res.json({ orders: ecoMallOrdersStore });
  });

  // Place Eco Mall order -> Credits predefined income directly to consultant wallet
  app.post('/api/eco-mall/orders', (req: Request, res: Response) => {
    const { productId, consultantId, clientName, clientMobile } = req.body;
    const product = ecoMallProductsStore.find(p => p.id === productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const cId = consultantId || 'ECO-NZC-2026-000001';
    const consultant = consultantsStore.find(c => c.id === cId);
    const consultantName = consultant ? consultant.name : 'Ecopoly Consultant';

    const newOrder: EcoMallOrder = {
      id: `ORD-2026-${700 + ecoMallOrdersStore.length + 1}`,
      productId: product.id,
      productTitle: product.title,
      consultantId: cId,
      consultantName,
      clientName: clientName || 'Client Business Entity',
      clientMobile: clientMobile || '+91 9344621432',
      saleAmount: product.price,
      consultantEarnedIncome: product.consultantIncome,
      greenCreditsAwarded: product.greenCredits,
      orderDate: new Date().toISOString(),
      status: 'Completed & Paid'
    };

    ecoMallOrdersStore.unshift(newOrder);

    // Credit consultant wallet instantly
    if (!walletsStore[cId]) {
      walletsStore[cId] = {
        consultantId: cId,
        totalBalance: 0,
        pendingPayouts: 0,
        totalEarnedToDate: 0,
        totalGreenCredits: 0,
        transactions: []
      };
    }

    const wallet = walletsStore[cId];
    wallet.totalBalance += product.consultantIncome;
    wallet.totalEarnedToDate += product.consultantIncome;
    wallet.totalGreenCredits += product.greenCredits;

    wallet.transactions.unshift({
      id: `TXN-${Date.now()}`,
      date: new Date().toISOString(),
      type: 'Eco Mall Commission',
      description: `Eco Mall Sale: ${product.title} to ${newOrder.clientName}`,
      amount: product.consultantIncome,
      greenCredits: product.greenCredits,
      status: 'Credited',
      referenceId: newOrder.id
    });

    if (consultant) {
      consultant.greenCredits += product.greenCredits;
      consultant.clientCount += 1;
    }

    res.json({ success: true, order: newOrder, wallet });
  });

  // Get Consultant Wallet
  app.get('/api/wallet/:consultantId', (req: Request, res: Response) => {
    const consultantId = req.params.consultantId;
    if (!walletsStore[consultantId]) {
      walletsStore[consultantId] = {
        consultantId,
        totalBalance: 0,
        pendingPayouts: 0,
        totalEarnedToDate: 0,
        totalGreenCredits: 0,
        transactions: []
      };
    }
    res.json({ wallet: walletsStore[consultantId] });
  });

  // ---------------------------------------------------------------------------
  // CLIENT ACCOUNT FUNNEL & MULTI-PROJECT EXPANSION ENDPOINTS
  // Permanent Account Ownership Rule:
  // A client once assigned to a consultant remains their permanent relationship.
  // All future multi-project / multi-product billing credits earnings to that consultant.
  // ---------------------------------------------------------------------------

  app.get('/api/client-accounts', (req: Request, res: Response) => {
    res.json({ clientAccounts: clientAccountsStore });
  });

  // Create new Client Account in Funnel
  app.post('/api/client-accounts', (req: Request, res: Response) => {
    try {
      const {
        clientName,
        companyName,
        industry,
        contactPerson,
        email,
        phone,
        city,
        location,
        owningConsultantId,
        owningConsultantName,
        initialProjectId,
        notes
      } = req.body;

      if (!clientName || !owningConsultantId) {
        return res.status(400).json({ error: 'Client Name and Owning Consultant ID are required.' });
      }

      const consultant = consultantsStore.find(c => c.id === owningConsultantId);
      const cName = owningConsultantName || (consultant ? consultant.name : 'Unassigned Consultant');

      const newAccount: ClientAccount = {
        id: `CLI-ACC-${100 + clientAccountsStore.length + 1}`,
        clientName,
        companyName: companyName || clientName,
        industry: industry || 'Commercial Enterprise',
        contactPerson: contactPerson || 'Facility Manager',
        email: email || 'contact@client.com',
        phone: phone || '+919000000000',
        city: city || 'New Delhi',
        location: location || 'Delhi NCR',
        owningConsultantId,
        owningConsultantName: cName,
        createdAt: new Date().toISOString(),
        funnelStage: 'Prospect / Lead',
        enrolledProjectIds: initialProjectId ? [initialProjectId] : ['PRJ-2026-101'],
        purchasedProductIds: [],
        totalBillingRevenue: 25000,
        totalConsultantEarningsFromClient: 5000,
        greenCreditsGenerated: 150,
        notes: notes || 'Prospect client added to consultant funnel.'
      };

      clientAccountsStore.unshift(newAccount);

      if (consultant) {
        consultant.clientCount += 1;
      }

      // Log notification
      notificationsLog.unshift({
        id: `NOTIF-${Date.now()}`,
        type: 'Email',
        recipient: `${cName} (${owningConsultantId})`,
        subjectOrHeader: `New Client Account Created: ${clientName}`,
        messagePreview: `Client ${clientName} (${companyName || clientName}) permanently assigned to your account portfolio in stage: Prospect / Lead.`,
        timestamp: new Date().toISOString(),
        status: 'Delivered',
        channel: 'Gmail API'
      });

      res.json({ success: true, clientAccount: newAccount });
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Failed to create client account.' });
    }
  });

  // Update Funnel Stage
  app.post('/api/client-accounts/:id/update-stage', (req: Request, res: Response) => {
    const { funnelStage, notes } = req.body;
    const account = clientAccountsStore.find(a => a.id === req.params.id);
    if (!account) return res.status(404).json({ error: 'Client account not found' });

    account.funnelStage = funnelStage || account.funnelStage;
    if (notes) account.notes = notes;

    res.json({ success: true, clientAccount: account });
  });

  // Multi-Project / Multi-Product Expansion: Enroll existing client into additional projects/products
  app.post('/api/client-accounts/:id/enroll-project', (req: Request, res: Response) => {
    const { projectId, productId, additionalBilling, additionalEarnings, additionalGreenCredits } = req.body;
    const account = clientAccountsStore.find(a => a.id === req.params.id);
    if (!account) return res.status(404).json({ error: 'Client account not found' });

    if (projectId && !account.enrolledProjectIds.includes(projectId)) {
      account.enrolledProjectIds.push(projectId);
    }
    if (productId && (!account.purchasedProductIds || !account.purchasedProductIds.includes(productId))) {
      if (!account.purchasedProductIds) account.purchasedProductIds = [];
      account.purchasedProductIds.push(productId);
    }

    const billingAdd = Number(additionalBilling) || 35000;
    const earningsAdd = Number(additionalEarnings) || 5250;
    const creditsAdd = Number(additionalGreenCredits) || 200;

    account.totalBillingRevenue += billingAdd;
    account.totalConsultantEarningsFromClient += earningsAdd;
    account.greenCreditsGenerated += creditsAdd;

    // Credit consultant wallet
    const cId = account.owningConsultantId;
    if (!walletsStore[cId]) {
      walletsStore[cId] = {
        consultantId: cId,
        totalBalance: 0,
        pendingPayouts: 0,
        totalEarnedToDate: 0,
        totalGreenCredits: 0,
        transactions: []
      };
    }

    const wallet = walletsStore[cId];
    wallet.totalBalance += earningsAdd;
    wallet.totalEarnedToDate += earningsAdd;
    wallet.totalGreenCredits += creditsAdd;

    const prj = projectsStore.find(p => p.id === projectId);
    const prjTitle = prj ? prj.title : 'Net Zero Project Expansion';

    wallet.transactions.unshift({
      id: `TXN-${Date.now()}`,
      date: new Date().toISOString(),
      type: 'Project Payout',
      description: `Account Multi-Project Enrollment: ${account.clientName} enrolled in ${prjTitle}`,
      amount: earningsAdd,
      greenCredits: creditsAdd,
      status: 'Credited',
      referenceId: account.id,
      projectId: projectId || 'PRJ-EXPANSION',
      projectTitle: prjTitle,
      clientName: account.clientName
    });

    const consultant = consultantsStore.find(c => c.id === cId);
    if (consultant) {
      consultant.greenCredits += creditsAdd;
    }

    res.json({ success: true, clientAccount: account, wallet });
  });

  // ---------------------------------------------------------------------------
  // DIGITAL KIT LIBRARY & ADMIN DOCUMENT MANAGEMENT ENDPOINTS
  // ---------------------------------------------------------------------------
  app.get('/api/digital-kit-library', (req: Request, res: Response) => {
    res.json({ library: digitalKitLibraryStore });
  });

  app.post('/api/digital-kit-library', (req: Request, res: Response) => {
    const {
      title,
      category,
      format,
      fileSize,
      description,
      targetProjectId,
      targetProjectTitle,
      previewContent,
      uploadedBy
    } = req.body;

    if (!title || !category) {
      return res.status(400).json({ error: 'Title and Category are required' });
    }

    const prj = projectsStore.find(p => p.id === targetProjectId);

    const newItem: DigitalKitLibraryItem = {
      id: `KIT-${category.substring(0, 3).toUpperCase()}-${padZero(digitalKitLibraryStore.length + 1, 3)}`,
      title,
      category: category || 'E-Brochure',
      format: format || 'PDF',
      fileSize: fileSize || '2.5 MB',
      description: description || 'Official digital kit asset uploaded by Net Zero Administration.',
      uploadedBy: uploadedBy || 'Admin - Net Zero Directorate',
      uploadedAt: new Date().toISOString(),
      targetProjectId: targetProjectId || undefined,
      targetProjectTitle: targetProjectTitle || (prj ? prj.title : undefined),
      downloadsCount: 0,
      previewContent: previewContent || `[OFFICIAL DIGITAL ASSET PREVIEW]\nDocument: ${title}\nCategory: ${category}\nTarget Project: ${targetProjectTitle || 'All Projects'}`
    };

    digitalKitLibraryStore.unshift(newItem);
    res.json({ success: true, item: newItem, library: digitalKitLibraryStore });
  });

  app.post('/api/digital-kit-library/:id/increment-download', (req: Request, res: Response) => {
    const item = digitalKitLibraryStore.find(k => k.id === req.params.id);
    if (item) {
      item.downloadsCount += 1;
      return res.json({ success: true, item });
    }
    res.status(404).json({ error: 'Digital kit asset not found' });
  });

  app.delete('/api/digital-kit-library/:id', (req: Request, res: Response) => {
    digitalKitLibraryStore = digitalKitLibraryStore.filter(k => k.id !== req.params.id);
    res.json({ success: true, library: digitalKitLibraryStore });
  });

  // WIPE ALL SAMPLE DATA (LIVE SYSTEM INITIALIZATION)
  app.post('/api/admin/wipe-sample-data', (req: Request, res: Response) => {
    consultantsStore = [];
    projectsStore = [];
    tasksStore = [];
    ecoMallOrdersStore = [];
    clientAccountsStore = [];
    notificationsLog = [];
    walletsStore = {};
    digitalKitLibraryStore = [];

    res.json({
      success: true,
      message: 'All sample data erased. System initialized for live production data.',
      consultants: consultantsStore,
      projects: projectsStore,
      tasks: tasksStore,
      clientAccounts: clientAccountsStore,
      orders: ecoMallOrdersStore
    });
  });

  // AI Assistant endpoint using Gemini 3.6 Flash
  app.post('/api/ai/consultant-guide', async (req: Request, res: Response) => {
    try {
      const { profession, city, prompt } = req.body;

      if (!aiClient) {
        return res.status(200).json({
          text: `[Gemini API Offline Mode]: As an Ecopoly Net Zero Consultant in ${city || 'your region'} with a background in ${profession || 'Sustainability'}, focus on Scope 1 & 2 energy audits first. Offer local SMEs a 30-minute preliminary carbon assessment using our survey template.`
        });
      }

      const response = await aiClient.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt || `Act as Ecopoly's AI Net Zero Strategy Director. Provide 3 specific, high-impact consulting strategies for a newly appointed Ecopoly Net Zero Consultant whose profession is "${profession || 'Consultant'}" located in "${city || 'India'}". Detail how they can pitch green credits and ESG audits to local corporate clients.`,
        config: {
          systemInstruction: 'You are Ecopoly AI Strategy Director (Promoted by Xylem Foundations). You empower Net Zero Consultants with actionable carbon accounting, ESG advice, and client pitch strategies. Be encouraging, concise, professional, and practical.'
        }
      });

      res.json({ text: response.text || 'Unable to generate response.' });
    } catch (err: any) {
      console.error('Gemini API Error:', err);
      res.status(500).json({
        error: err.message || 'Failed to call Gemini API'
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
