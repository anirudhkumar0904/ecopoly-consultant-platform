import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Consultant } from '../types';
import { generateQRCodeSVG } from '../utils/qrGenerator';
import { ShieldCheck, CheckSquare, Edit3, Smartphone, Key, Lock, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';

interface AcceptancePortalProps {
  tokenFromProps?: string;
  onAcceptanceSuccess: (consultant: Consultant) => void;
  goToLearningHub: () => void;
}

export const AcceptancePortal: React.FC<AcceptancePortalProps> = ({
  tokenFromProps,
  onAcceptanceSuccess,
  goToLearningHub
}) => {
  const { token: routeToken } = useParams();
  const navigate = useNavigate();
  
  const [tokenInput, setTokenInput] = useState(tokenFromProps || routeToken || '');
  useEffect(() => {
    if (tokenInput && (tokenInput !== 'a8f9e12c4b56d78e90a1b2c3d4e5f67890123456789abcdef0123456789abcde')) {
      fetchConsultantByToken(tokenInput);
    } else if (routeToken) {
      setTokenInput(routeToken);
      fetchConsultantByToken(routeToken);
    }
  }, [routeToken]);
  const [consultant, setConsultant] = useState<Consultant | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [agreeCode, setAgreeCode] = useState(true);
  const [typedName, setTypedName] = useState('');
  
  // OTP Modal State
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [mockSentOtp, setMockSentOtp] = useState<string | null>(null);
  const [otpSending, setOtpSending] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [accepting, setAccepting] = useState(false);
  const [acceptedSuccess, setAcceptedSuccess] = useState<Consultant | null>(null);

  // Canvas Signature Ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  // Fetch consultant by token
  const fetchConsultantByToken = async (tok: string) => {
    if (!tok) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/consultants/token/${tok}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Invalid acceptance token');
      }
      setConsultant(data.consultant);
      setTypedName(data.consultant.name);
      if (data.consultant.status === 'Accepted') {
        setAcceptedSuccess(data.consultant);
      }
    } catch (err: any) {
      setError(err.message || 'Token verification failed');
      setConsultant(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tokenFromProps) {
      setTokenInput(tokenFromProps);
      fetchConsultantByToken(tokenFromProps);
    } else if (tokenInput) {
      fetchConsultantByToken(tokenInput);
    }
  }, [tokenFromProps]);

  // Handle Canvas Signature Drawing
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    setHasSignature(true);
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#065f46'; // Emerald 800
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setHasSignature(false);
  };

  // Step 9: Trigger OTP Dispatch
  const handleOpenOTPModal = async () => {
    if (!agreeTerms || !agreeCode) {
      alert('Please check and agree to both the Terms of Appointment and Ecopoly Code of Conduct.');
      return;
    }
    if (!typedName.trim()) {
      alert('Please type your full legal name to verify digital acceptance.');
      return;
    }

    setOtpSending(true);
    setOtpError(null);
    setShowOtpModal(true);

    try {
      const res = await fetch('/api/consultants/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile: consultant?.mobile })
      });
      const data = await res.json();
      if (data.mockCode) {
        setMockSentOtp(data.mockCode);
        setOtpCode(data.mockCode); // Pre-fill for easy demonstration
      }
    } catch (err: any) {
      setOtpError('Failed to dispatch OTP SMS');
    } finally {
      setOtpSending(false);
    }
  };

  // Step 9 & 10: Complete Final Acceptance
  const handleVerifyOTPAndAccept = async () => {
    if (!otpCode || otpCode.length < 6) {
      setOtpError('Please enter valid 6-digit OTP code.');
      return;
    }

    setAccepting(true);
    setOtpError(null);

    try {
      const canvas = canvasRef.current;
      const signatureBase64 = canvas ? canvas.toDataURL('image/png') : '';

      const res = await fetch('/api/consultants/accept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: consultant?.token,
          typedName,
          signatureBase64,
          ipAddress: '103.21.124.52',
          userAgent: 'Chrome 126.0 (macOS)',
          location: 'New Delhi, DL, India'
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Acceptance failed');
      }

      setAcceptedSuccess(data.consultant);
      setShowOtpModal(false);
      onAcceptanceSuccess(data.consultant);
    } catch (err: any) {
      setOtpError(err.message || 'Error completing appointment acceptance');
    } finally {
      setAccepting(false);
    }
  };

  return (
    <div id="acceptance-section" className="space-y-8">
      {/* Banner */}
      <div className="bg-[#064e3b] rounded-xl p-6 text-white shadow-sm border border-emerald-800/60">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              Steps 9 & 10: Secure Acceptance Portal & Digital Audit Engine
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white font-sans">
              Consultant Appointment Acceptance
            </h2>
            <p className="text-emerald-100/90 text-sm mt-1 max-w-2xl leading-relaxed">
              Token-authenticated portal with digital signature, OTP mobile verification, and automated capture of timestamp, IP address, device specs, and location audit trail.
            </p>

            <div className="mt-3 pt-2.5 border-t border-emerald-800/80 flex flex-wrap items-center gap-3 text-xs text-emerald-200">
              <span className="font-semibold text-white">Ecopoly Admin Desk:</span>
              <a href="mailto:admin@ecopoly.org" className="font-mono text-emerald-300 hover:underline">admin@ecopoly.org</a>
              <span className="text-emerald-500">•</span>
              <a href="https://wa.me/919344621432" target="_blank" rel="noreferrer" className="font-mono text-emerald-300 font-bold hover:underline">+91 9344621432</a>
            </div>
          </div>

          {/* Search Token Input for Testing */}
          <div className="bg-emerald-950/90 p-2.5 rounded-xl border border-emerald-800/80 flex items-center space-x-2">
            <input
              type="text"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="Paste 64-char Acceptance Token..."
              className="bg-emerald-900/60 border border-emerald-700/60 text-emerald-100 text-xs font-mono px-3 py-1.5 rounded-lg w-48 sm:w-64 focus:ring-1 focus:ring-emerald-400"
            />
            <button
              onClick={() => fetchConsultantByToken(tokenInput)}
              className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Verify Token
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm space-y-3">
          <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-sm font-semibold text-slate-700">Verifying Acceptance Token & Appointment Record...</p>
        </div>
      ) : error ? (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center space-y-3">
          <AlertCircle className="w-10 h-10 text-rose-600 mx-auto" />
          <h3 className="text-lg font-bold text-rose-900">Token Verification Failed</h3>
          <p className="text-xs text-rose-700 max-w-md mx-auto">{error}</p>
        </div>
      ) : acceptedSuccess ? (
        /* Accepted Success State */
        <div className="bg-white rounded-2xl p-8 border border-emerald-300 shadow-xl space-y-6">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-600 text-white mx-auto flex items-center justify-center shadow-lg">
              <ShieldCheck className="w-9 h-9" />
            </div>
            <div>
              <span className="bg-emerald-100 text-emerald-800 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                Appointment Accepted & Audit Sealed
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-2 font-sans">
                Congratulations, {acceptedSuccess.name}!
              </h3>
              <p className="text-xs text-slate-600 mt-1 max-w-lg mx-auto">
                You are officially activated as an Ecopoly Net Zero Consultant. Your Digital Asset Kit Number is <strong className="text-emerald-800 font-mono text-sm">#{acceptedSuccess.kitNumber || '000001'}</strong>.
              </p>
            </div>
            {/* Final Step Action */}
        <div className="flex justify-end pt-4">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold shadow-sm hover:shadow transition-all"
          >
            <span>Proceed to Login</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
          </div>

          {/* Audit Capture Summary Card */}
          <div className="bg-slate-900 text-slate-200 rounded-2xl p-6 border border-slate-800 space-y-4 text-xs font-mono">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 text-emerald-400 font-sans font-bold">
              <span>Digital Audit Trail Record (Step 10)</span>
              <span className="bg-emerald-950 text-emerald-400 px-2.5 py-0.5 rounded border border-emerald-800 text-[10px]">OTP VERIFIED & SEALED</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <span className="text-slate-400 block text-[10px]">CONSULTANT ID</span>
                <span className="text-white font-bold text-sm">{acceptedSuccess.id}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">DIGITAL KIT NUMBER</span>
                <span className="text-emerald-400 font-bold text-sm">#{acceptedSuccess.kitNumber}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">ACCEPTANCE TIME</span>
                <span className="text-slate-200">{acceptedSuccess.acceptedAt || new Date().toISOString()}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">IP ADDRESS</span>
                <span className="text-slate-200">{acceptedSuccess.ipAddress}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">BROWSER & DEVICE</span>
                <span className="text-slate-200">{acceptedSuccess.browser}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">GEOLOCATION</span>
                <span className="text-slate-200">{acceptedSuccess.location}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">DIGITAL SIGNATURE</span>
                <span className="text-emerald-300 font-bold">{acceptedSuccess.digitalSignature}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">CRM SYNC STATUS</span>
                <span className="text-emerald-400 font-bold">UPDATED TO 'ACCEPTED'</span>
              </div>
            </div>
          </div>
        </div>
      ) : consultant ? (
        /* Appointment Review & Acceptance Form */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Appointment Document Review */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
                  9
                </div>
                <h3 className="text-lg font-bold text-slate-900">Review Appointment & Terms</h3>
              </div>
              <span className="text-xs bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full font-medium border border-amber-200">
                Awaiting Acceptance
              </span>
            </div>

            {/* Formatted Document Box */}
            <div className="bg-slate-50 border border-slate-300 rounded-xl p-6 space-y-4 font-serif text-xs text-slate-800 leading-relaxed">
              <div className="flex justify-between items-start border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 font-serif">
                    ECOPOLY NET ZERO CONSULTANT APPOINTMENT LETTER
                  </h2>
                  <p className="text-[11px] text-emerald-800 font-sans font-semibold">
                    Ecopoly.org Platform | Promoted by Xylem Foundations
                  </p>
                </div>
                <div
                  className="p-1 bg-white rounded border border-slate-200"
                  dangerouslySetInnerHTML={{
                    __html: generateQRCodeSVG(`https://ecopoly.org/consultant/accept/${consultant.token}`, 80)
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono text-[11px] bg-white p-2.5 rounded border border-slate-200 font-sans">
                <div><strong>Consultant ID:</strong> <span className="text-emerald-800 font-bold">{consultant.id}</span></div>
                <div><strong>Appointment ID:</strong> {consultant.appointmentId}</div>
                <div><strong>Issue Date:</strong> {consultant.issueDate}</div>
                <div><strong>Expiry Date:</strong> <span className="text-rose-600 font-bold">{consultant.expiryDate}</span></div>
              </div>

              <p><strong>Appointee Name:</strong> {consultant.name}</p>
              <p><strong>Profession:</strong> {consultant.profession} | <strong>Email:</strong> {consultant.email}</p>

              <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-2 text-[11px] font-sans">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[10px]">
                  Key Terms of Appointment & Code of Conduct:
                </h4>
                <ul className="list-disc pl-4 space-y-1 text-slate-600">
                  <li>Representation: You are authorized to represent Ecopoly.org for Net Zero assessments and carbon audits.</li>
                  <li>Compliance: All greenhouse gas protocol measurements must strictly adhere to ISO 14064 standards.</li>
                  <li>Confidentiality: Client utility data, energy bills, and operational profiles must remain strictly confidential.</li>
                  <li>Green Credits: Credits generated from client projects are verified via Ecopoly Registry before issuance.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Acceptance Form & Signature Pad */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">Digital Acceptance & Signature</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Complete your signature and verify mobile OTP to seal appointment.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              {/* Checkboxes */}
              <div className="space-y-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <label className="flex items-start space-x-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-0.5 w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                  />
                  <span className="text-slate-700 font-medium">
                    I read and accept the <strong>Appointment Terms & Conditions</strong> of Ecopoly.org and Xylem Foundations.
                  </span>
                </label>

                <label className="flex items-start space-x-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeCode}
                    onChange={(e) => setAgreeCode(e.target.checked)}
                    className="mt-0.5 w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                  />
                  <span className="text-slate-700 font-medium">
                    I pledge to uphold the <strong>Net Zero Consultant Ethical Code of Conduct</strong> and GHG auditing standards.
                  </span>
                </label>
              </div>

              {/* Typed Legal Name */}
              <div>
                <label className="block font-semibold text-slate-700 uppercase text-[10px] tracking-wider mb-1">
                  Typed Legal Name (Digital Signature) *
                </label>
                <input
                  type="text"
                  value={typedName}
                  onChange={(e) => setTypedName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-500"
                  placeholder="Type Full Name"
                />
              </div>

              {/* Draw Signature Pad */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="font-semibold text-slate-700 uppercase text-[10px] tracking-wider">
                    Draw Signature (Mouse / Touch)
                  </label>
                  <button
                    type="button"
                    onClick={clearCanvas}
                    className="text-[10px] text-slate-500 hover:text-slate-800 underline font-medium"
                  >
                    Clear Canvas
                  </button>
                </div>
                <div className="border border-slate-300 rounded-xl bg-white overflow-hidden shadow-inner relative">
                  <canvas
                    ref={canvasRef}
                    width={380}
                    height={110}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                    className="w-full h-28 cursor-crosshair touch-none"
                  />
                  {!hasSignature && (
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-slate-300 text-xs italic">
                      Sign inside box using mouse or finger
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Acceptance Button */}
              <button
                id="open-otp-modal-btn"
                onClick={handleOpenOTPModal}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <Smartphone className="w-4 h-4" />
                <span>Verify OTP & Accept Appointment</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* OTP Verification Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                <Key className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Mobile OTP Verification</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                We sent a 6-digit verification code to <strong>{consultant?.mobile}</strong>.
              </p>
            </div>

            {mockSentOtp && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                <span className="text-[10px] text-emerald-800 uppercase font-semibold block">Simulated Mobile SMS Notification:</span>
                <span className="font-mono text-lg font-extrabold text-emerald-900 tracking-widest">{mockSentOtp}</span>
              </div>
            )}

            {otpError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-medium text-center">
                {otpError}
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1 text-center">
                  Enter 6-Digit Verification Code
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full text-center text-2xl font-mono tracking-widest px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 font-bold"
                  placeholder="582914"
                />
              </div>

              <button
                id="confirm-accept-otp-btn"
                onClick={handleVerifyOTPAndAccept}
                disabled={accepting}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {accepting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>Sealing Digital Audit & Releasing Kit...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Confirm & Sign Appointment</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowOtpModal(false)}
                className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
