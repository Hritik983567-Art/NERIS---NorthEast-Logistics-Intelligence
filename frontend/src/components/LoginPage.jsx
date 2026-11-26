import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  User,
  Shield,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  BarChart2,
  Users,
  RotateCw,
  Globe,
  MessageSquare,
  Phone,
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldCheck,
  Smartphone,
  RefreshCw
} from 'lucide-react';

export const LoginPage = () => {
  const { login, loginAsPublic, lang, setLang } = useApp();

  // Mode: 'citizen' or 'officer'
  const [authRole, setAuthRole] = useState('citizen');

  // Input states
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  // Flow step: 'login' | 'method_select' | 'loading' | 'otp' | 'success'
  const [flowStep, setFlowStep] = useState('login');

  // Selected Verification Method: 'email' | 'sms' | 'whatsapp' | null
  const [selectedMethod, setSelectedMethod] = useState(null);

  // 4-box OTP digits state
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [otpError, setOtpError] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // Countdown timer for Resend OTP (seconds)
  const [countdown, setCountdown] = useState(59);
  const [resendNotification, setResendNotification] = useState(null);

  // Input element refs for automatic focus management
  const digitInputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  // Autofill demo credentials
  const handleQuickFill = () => {
    if (authRole === 'officer') {
      setEmailInput('NER-CMD-8041');
      setPasswordInput('••••••••');
    } else {
      setEmailInput('citizen@neris.gov.in');
      setPasswordInput('••••••••');
    }
  };

  // Timer countdown hook for OTP screen
  useEffect(() => {
    let timer = null;
    if (flowStep === 'otp' && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [flowStep, countdown]);

  // Loading transition screen timer
  useEffect(() => {
    let loadTimer = null;
    if (flowStep === 'loading') {
      loadTimer = setTimeout(() => {
        setFlowStep('otp');
        setCountdown(59);
        setOtpDigits(['', '', '', '']);
        setOtpError(null);
        // Focus first box upon arrival at OTP screen
        setTimeout(() => {
          digitInputRefs[0].current?.focus();
        }, 120);
      }, 1400);
    }
    return () => {
      if (loadTimer) clearTimeout(loadTimer);
    };
  }, [flowStep]);

  // Step 2 Action: User enters login details and clicks Continue -> goes to Method Selection
  const handleLoginContinue = (e) => {
    e.preventDefault();
    setErrorMessage(null);
    setSelectedMethod(null); // Require explicit method selection
    setFlowStep('method_select');
  };

  // Direct active authentication (for users needing immediate access without prototype preview)
  const handleDirectOperationalLogin = async () => {
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      if (authRole === 'officer') {
        const id = emailInput.trim() || 'NER-CMD-8041';
        const pwd = passwordInput || '••••••••';
        await login(id, pwd, 'Disaster Logistics Commander', 'Guwahati Central Depot (Assam)');
      } else {
        const name = emailInput.trim() || 'Ananya Sharma';
        loginAsPublic(name, '+91 98765 43210', 'Local Citizen / Traveler', 'Kamrup Metropolitan (Guwahati)');
      }
    } catch (err) {
      console.warn("Authentication error:", err);
      setErrorMessage(err.message || 'Authentication Failed: Invalid credentials or connection error.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Step 5 Action: Method Selection -> Transition Screen
  const handleMethodContinue = () => {
    if (!selectedMethod) return;
    setFlowStep('loading');
  };

  // Digit Input Handler with auto-advance
  const handleDigitChange = (index, value) => {
    const char = value.slice(-1); // Take last typed char
    if (char && !/^\d$/.test(char)) return; // Allow only digits

    const newDigits = [...otpDigits];
    newDigits[index] = char;
    setOtpDigits(newDigits);
    setOtpError(null);

    // Auto-advance to next input if digit entered
    if (char && index < 3) {
      digitInputRefs[index + 1].current?.focus();
    }
  };

  // Backspace handler
  const handleDigitKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      digitInputRefs[index - 1].current?.focus();
    }
  };

  // Paste OTP Support
  const handleDigitPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    const digitsOnly = pastedData.replace(/\D/g, '').slice(0, 4);

    if (digitsOnly.length > 0) {
      const newDigits = ['', '', '', ''];
      for (let i = 0; i < digitsOnly.length; i++) {
        newDigits[i] = digitsOnly[i];
      }
      setOtpDigits(newDigits);
      setOtpError(null);

      const targetFocusIndex = Math.min(digitsOnly.length, 3);
      digitInputRefs[targetFocusIndex].current?.focus();
    }
  };

  // Resend OTP Interaction
  const handleResendOtp = () => {
    if (countdown > 0) return;
    setCountdown(59);
    setOtpDigits(['', '', '', '']);
    setOtpError(null);
    const channelName = selectedMethod ? verificationMethods[selectedMethod]?.label : 'selected method';
    setResendNotification(`New 4-digit code dispatched to your ${channelName}`);
    setTimeout(() => setResendNotification(null), 4000);
    digitInputRefs[0].current?.focus();
  };

  // Verify Code Submission
  const handleVerifyOtp = (e) => {
    if (e) e.preventDefault();
    const code = otpDigits.join('');

    if (code.length < 4) {
      setOtpError('Please enter the complete 4-digit verification code.');
      // Focus first empty box
      const emptyIdx = otpDigits.findIndex((d) => !d);
      if (emptyIdx !== -1) {
        digitInputRefs[emptyIdx].current?.focus();
      }
      return;
    }

    setIsVerifying(true);
    setOtpError(null);

    // Simulated verification progress animation (750ms)
    setTimeout(() => {
      setIsVerifying(false);
      setFlowStep('success');
    }, 750);
  };

  // Configuration for 3 verification channels
  const maskedEmail = emailInput && emailInput.includes('@')
    ? emailInput.replace(/(^.{2})(.*)(?=@)/, (_, a, b) => a + '*'.repeat(Math.max(b.length, 3)))
    : (authRole === 'officer' ? 'cmd.gogoi@neris.gov.in' : 'c***@neris.gov.in');

  const verificationMethods = {
    email: {
      id: 'email',
      label: 'Email OTP',
      icon: Mail,
      target: maskedEmail,
      badge: 'Official Secure Channel',
      color: '#38BDF8',
      desc: 'Receive your 4-digit security code via registered government email.'
    },
    sms: {
      id: 'sms',
      label: 'SMS OTP',
      icon: Smartphone,
      target: '+91 98*** **210',
      badge: 'Carrier Network',
      color: '#F59E0B',
      desc: 'Receive your 4-digit code directly via encrypted cellular text message.'
    },
    whatsapp: {
      id: 'whatsapp',
      label: 'WhatsApp OTP',
      icon: Phone,
      target: 'WhatsApp (+91 98*** **210)',
      badge: 'Instant Delivery',
      color: '#22C55E',
      desc: 'Receive your 4-digit authorization code on verified WhatsApp Business.'
    }
  };

  return (
    <div
      className="neris-login-screen"
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        minHeight: '100vh',
        background: `linear-gradient(rgba(10, 26, 20, 0.22), rgba(10, 26, 20, 0.32)), url('/images/neris-bg-clean.jpg') center top / cover no-repeat fixed`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 20px 20px',
        boxSizing: 'border-box',
        overflowY: 'auto',
        color: '#FFFFFF',
        fontFamily: 'var(--font-sans)'
      }}
    >
      {/* Top Bar: Language Selector */}
      <div
        style={{
          width: '100%',
          maxWidth: '1100px',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(14, 38, 32, 0.7)',
            backdropFilter: 'blur(10px)',
            padding: '4px 12px',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          }}
        >
          <Globe size={13} color="#75E5D2" />
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#FFFFFF',
              fontSize: '0.74rem',
              fontWeight: 700,
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            <option value="en" style={{ background: '#0D2818', color: '#FFF' }}>English (EN)</option>
            <option value="as" style={{ background: '#0D2818', color: '#FFF' }}>অসমীয়া (AS)</option>
            <option value="bn" style={{ background: '#0D2818', color: '#FFF' }}>বাংলা (BN)</option>
            <option value="hi" style={{ background: '#0D2818', color: '#FFF' }}>हिन्दी (HI)</option>
            <option value="mn" style={{ background: '#0D2818', color: '#FFF' }}>ꯃꯩꯇꯩꯂꯣᓐ (MN)</option>
          </select>
        </div>
      </div>

      {/* Top Logo & Branding */}
      <div style={{ textAlign: 'center', margin: '4px 0 0' }}>
        <div style={{ display: 'inline-flex', justifyContent: 'center', marginBottom: '6px' }}>
          <svg width="58" height="32" viewBox="0 0 68 38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="12,36 24,14 36,36" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
            <polygon points="24,14 20,22 28,22" fill="#75E5D2" />
            <polygon points="22,36 38,4 54,36" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinejoin="round" />
            <polygon points="38,4 32,16 44,16" fill="#75E5D2" />
            <polygon points="40,36 52,18 64,36" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
            <polygon points="52,18 48,24 56,24" fill="#75E5D2" />
          </svg>
        </div>

        <h1
          style={{
            fontSize: 'clamp(1.8rem, 3.8vw, 2.4rem)',
            fontWeight: 900,
            letterSpacing: '0.12em',
            margin: '0',
            color: '#FFFFFF',
            lineHeight: 1.1,
            textShadow: '0 4px 20px rgba(0,0,0,0.6)'
          }}
        >
          NERIS
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '4px' }}>
          <span style={{ width: '36px', height: '2px', background: '#22C55E' }} />
          <p
            style={{
              fontSize: 'clamp(0.74rem, 1.8vw, 0.9rem)',
              fontWeight: 600,
              letterSpacing: '0.04em',
              margin: '0',
              color: 'rgba(255, 255, 255, 0.95)',
              textShadow: '0 2px 10px rgba(0,0,0,0.5)'
            }}
          >
            Northeast Emergency Response &amp; Intelligence System
          </p>
          <span style={{ width: '36px', height: '2px', background: '#22C55E' }} />
        </div>
      </div>

      {/* Main Glass Card (Step Switched) */}
      <div
        className="neris-glass-card"
        style={{
          width: '100%',
          maxWidth: flowStep === 'method_select' ? '440px' : '410px',
          background: 'rgba(10, 32, 28, 0.62)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.1)',
          padding: flowStep === 'method_select' ? '18px 22px 18px' : '24px 26px 20px',
          margin: '10px 0',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.25s ease'
        }}
      >
        {/* ============================================================== */}
        {/* STEP 1: EXISTING LOGIN FORM                                    */}
        {/* ============================================================== */}
        {flowStep === 'login' && (
          <div>
            {/* Card Header: User Icon + Login */}
            <div style={{ textAlign: 'center', marginBottom: '18px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#FFFFFF' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.12)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <User size={18} color="#FFFFFF" />
                </div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0, letterSpacing: '0.02em', color: '#FFFFFF' }}>
                  Login
                </h2>
              </div>
              <p style={{ fontSize: '0.76rem', color: 'rgba(255, 255, 255, 0.72)', margin: '6px 0 0' }}>
                Access the NERIS Disaster Intelligence Platform
              </p>
            </div>

            {/* 2 Options Pill: Citizen & Officer */}
            <div
              style={{
                display: 'flex',
                background: 'rgba(0, 0, 0, 0.2)',
                borderRadius: '12px',
                padding: '3px',
                marginBottom: '16px',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <button
                type="button"
                onClick={() => { setAuthRole('citizen'); setErrorMessage(null); }}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  borderRadius: '9px',
                  border: 'none',
                  background: authRole === 'citizen' ? '#22C55E' : 'transparent',
                  color: authRole === 'citizen' ? '#FFFFFF' : 'rgba(255, 255, 255, 0.75)',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: authRole === 'citizen' ? '0 4px 12px rgba(34, 197, 94, 0.35)' : 'none'
                }}
              >
                <User size={14} /> Citizen
              </button>

              <button
                type="button"
                onClick={() => { setAuthRole('officer'); setErrorMessage(null); }}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  borderRadius: '9px',
                  border: 'none',
                  background: authRole === 'officer' ? '#22C55E' : 'transparent',
                  color: authRole === 'officer' ? '#FFFFFF' : 'rgba(255, 255, 255, 0.75)',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: authRole === 'officer' ? '0 4px 12px rgba(34, 197, 94, 0.35)' : 'none'
                }}
              >
                <Shield size={14} /> Officer
              </button>
            </div>

            {errorMessage && (
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.2)',
                  border: '1px solid #EF4444',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  marginBottom: '14px',
                  fontSize: '0.74rem',
                  color: '#FCA5A5',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <AlertTriangle size={14} /> {errorMessage}
              </div>
            )}

            {/* Input Form with "Continue" button */}
            <form onSubmit={handleLoginContinue} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Field 1: Email / ID */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255, 255, 255, 0.07)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  borderRadius: '10px',
                  padding: '11px 14px',
                  gap: '12px'
                }}
              >
                <Mail size={17} color="rgba(255, 255, 255, 0.6)" />
                <input
                  type="text"
                  placeholder={authRole === 'officer' ? "Email or Officer ID" : "Email"}
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#FFFFFF',
                    fontSize: '0.86rem',
                    width: '100%',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Field 2: Password */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255, 255, 255, 0.07)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  borderRadius: '10px',
                  padding: '11px 14px',
                  gap: '12px',
                  position: 'relative'
                }}
              >
                <Lock size={17} color="rgba(255, 255, 255, 0.6)" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#FFFFFF',
                    fontSize: '0.86rem',
                    width: '100%',
                    outline: 'none',
                    paddingRight: '30px'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'rgba(255, 255, 255, 0.6)',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {/* Forgot Password Link */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-4px' }}>
                <span
                  onClick={handleQuickFill}
                  title="Click to autofill demo credentials"
                  style={{
                    fontSize: '0.78rem',
                    color: '#22C55E',
                    cursor: 'pointer',
                    fontWeight: 600
                  }}
                >
                  Forgot Password? (Autofill)
                </span>
              </div>

              {/* Primary "Continue" Button: Advances to OTP Flow */}
              <button
                type="submit"
                data-testid="login-continue-btn"
                style={{
                  width: '100%',
                  height: '44px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#22C55E',
                  color: '#FFFFFF',
                  fontSize: '0.94rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 16px rgba(34, 197, 94, 0.45)',
                  transition: 'all 0.2s ease',
                  marginTop: '4px'
                }}
              >
                <span>Continue</span>
                <ArrowRight size={18} />
              </button>

              {/* Direct Authentication Option (Preserves Active Access) */}
              <button
                type="button"
                onClick={handleDirectOperationalLogin}
                disabled={isSubmitting}
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: '1px dashed rgba(255, 255, 255, 0.25)',
                  borderRadius: '10px',
                  padding: '7px 10px',
                  color: 'rgba(255, 255, 255, 0.72)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  transition: 'all 0.18s ease'
                }}
              >
                {isSubmitting ? 'Authenticating...' : '⚡ Direct Operational Access (Bypass 2FA)'}
              </button>
            </form>
          </div>
        )}

        {/* ============================================================== */}
        {/* STEP 3 & 4: VERIFICATION METHOD SELECTION                      */}
        {/* ============================================================== */}
        {flowStep === 'method_select' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Top Bar: Back Button */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <button
                type="button"
                onClick={() => setFlowStep('login')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(255, 255, 255, 0.75)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                <ArrowLeft size={15} />
                <span>Back to Login</span>
              </button>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, padding: '2px 8px', borderRadius: '10px', background: 'rgba(34, 197, 94, 0.2)', color: '#22C55E', border: '1px solid rgba(34, 197, 94, 0.4)' }}>
                STEP 1 OF 3
              </span>
            </div>

            {/* Header */}
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(34, 197, 94, 0.15)',
                  border: '1.5px solid #22C55E',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#22C55E',
                  marginBottom: '6px',
                  boxShadow: '0 0 14px rgba(34, 197, 94, 0.35)'
                }}
              >
                <ShieldCheck size={20} />
              </div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 900, margin: 0, color: '#FFFFFF' }}>
                Verification Method
              </h2>
              <p style={{ fontSize: '0.72rem', color: 'rgba(255, 255, 255, 0.72)', margin: '3px 0 0' }}>
                Select where you would like to receive your 4-digit code:
              </p>
            </div>

            {/* 3 Selectable Channel Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {Object.values(verificationMethods).map((method) => {
                const isSelected = selectedMethod === method.id;
                const Icon = method.icon;

                return (
                  <div
                    key={method.id}
                    data-testid={`method-card-${method.id}`}
                    onClick={() => setSelectedMethod(method.id)}
                    style={{
                      background: isSelected ? 'rgba(34, 197, 94, 0.2)' : 'rgba(0, 0, 0, 0.3)',
                      border: `1.5px solid ${isSelected ? '#22C55E' : 'rgba(255, 255, 255, 0.12)'}`,
                      borderRadius: '12px',
                      padding: '10px 14px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      transition: 'all 0.18s ease',
                      boxShadow: isSelected ? '0 4px 18px rgba(34, 197, 94, 0.28)' : 'none'
                    }}
                  >
                    {/* Channel Icon Badge */}
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '9px',
                        background: `${method.color}22`,
                        border: `1px solid ${method.color}55`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: method.color,
                        flexShrink: 0
                      }}
                    >
                      <Icon size={18} />
                    </div>

                    {/* Channel Details */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#FFFFFF' }}>
                          {method.label}
                        </span>
                        <span style={{ fontSize: '0.62rem', fontWeight: 700, padding: '1px 6px', borderRadius: '6px', background: `${method.color}22`, color: method.color }}>
                          {method.badge}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: isSelected ? '#75E5D2' : 'rgba(255, 255, 255, 0.65)', fontWeight: 600, marginTop: '2px' }}>
                        {method.target}
                      </div>
                    </div>

                    {/* Radio Indicator */}
                    <div
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        border: `2px solid ${isSelected ? '#22C55E' : 'rgba(255, 255, 255, 0.3)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      {isSelected && (
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22C55E' }} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clearly Visible Continue Button (Disabled until method is selected) */}
            <button
              type="button"
              data-testid="method-continue-btn"
              onClick={handleMethodContinue}
              disabled={!selectedMethod}
              style={{
                width: '100%',
                height: '46px',
                borderRadius: '12px',
                border: selectedMethod ? 'none' : '1px solid rgba(255, 255, 255, 0.16)',
                background: selectedMethod
                  ? 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)'
                  : 'rgba(255, 255, 255, 0.08)',
                color: selectedMethod ? '#FFFFFF' : 'rgba(255, 255, 255, 0.45)',
                fontSize: '0.92rem',
                fontWeight: 800,
                cursor: selectedMethod ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: selectedMethod
                  ? '0 4px 20px rgba(34, 197, 94, 0.55), 0 0 12px rgba(34, 197, 94, 0.3)'
                  : 'none',
                transition: 'all 0.22s ease',
                marginTop: '4px'
              }}
            >
              <span>
                {selectedMethod ? `Continue with ${verificationMethods[selectedMethod].label}` : 'Select a Verification Method'}
              </span>
              <ArrowRight size={17} style={{ opacity: selectedMethod ? 1 : 0.4 }} />
            </button>
          </div>
        )}

        {/* ============================================================== */}
        {/* STEP 5 & 6: ANIMATED LOADING / VERIFICATION TRANSITION SCREEN  */}
        {/* ============================================================== */}
        {flowStep === 'loading' && (
          <div
            style={{
              padding: '30px 10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '18px'
            }}
          >
            {/* Animated Pulsing Radar Spinner */}
            <div style={{ position: 'relative', width: '84px', height: '84px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  border: '2px solid #22C55E',
                  opacity: 0.35,
                  animation: 'pulse 1.4s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: '8px',
                  borderRadius: '50%',
                  border: '2px solid #75E5D2',
                  borderTopColor: 'transparent',
                  animation: 'spin 1.0s linear infinite'
                }}
              />
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: 'rgba(34, 197, 94, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#22C55E'
                }}
              >
                <Shield size={22} />
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFFFFF', margin: '0 0 6px' }}>
                Securing Gateway
              </h3>
              <p style={{ fontSize: '0.74rem', color: 'rgba(255, 255, 255, 0.75)', margin: 0 }}>
                Dispatching encrypted verification code to:
              </p>
              <div style={{ fontSize: '0.80rem', fontWeight: 700, color: '#75E5D2', marginTop: '4px' }}>
                {selectedMethod ? verificationMethods[selectedMethod]?.target : ''}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.5)' }}>
              <Sparkles size={13} color="#22C55E" />
              <span>256-bit Encrypted OTP Tunnel</span>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* STEP 7: 4-BOX OTP VERIFICATION SCREEN                          */}
        {/* ============================================================== */}
        {flowStep === 'otp' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Top Bar: Back Button returning to Method Selection */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <button
                type="button"
                data-testid="otp-back-to-method-btn"
                onClick={() => setFlowStep('method_select')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(255, 255, 255, 0.75)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                <ArrowLeft size={15} />
                <span>Back to Method Selection</span>
              </button>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, padding: '2px 8px', borderRadius: '10px', background: 'rgba(34, 197, 94, 0.2)', color: '#22C55E', border: '1px solid rgba(34, 197, 94, 0.4)' }}>
                STEP 2 OF 3
              </span>
            </div>

            {/* Header: Displays selected verification method prominently */}
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: 'rgba(34, 197, 94, 0.15)',
                  border: '1.5px solid #22C55E',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#22C55E',
                  marginBottom: '8px',
                  boxShadow: '0 0 16px rgba(34, 197, 94, 0.35)'
                }}
              >
                <Lock size={20} />
              </div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 900, margin: 0, color: '#FFFFFF' }}>
                Enter Verification Code
              </h2>
              <p style={{ fontSize: '0.74rem', color: 'rgba(255, 255, 255, 0.72)', margin: '4px 0 0' }}>
                We sent a 4-digit code to your {selectedMethod ? verificationMethods[selectedMethod]?.label : 'device'}:
              </p>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(0, 0, 0, 0.3)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  marginTop: '6px',
                  fontSize: '0.74rem',
                  color: '#75E5D2',
                  fontWeight: 700
                }}
              >
                {selectedMethod && React.createElement(verificationMethods[selectedMethod].icon, { size: 14, color: verificationMethods[selectedMethod].color })}
                <span>{selectedMethod ? `${verificationMethods[selectedMethod]?.label}: ${verificationMethods[selectedMethod]?.target}` : ''}</span>
              </div>
            </div>

            {/* Notification Banner when OTP is resent */}
            {resendNotification && (
              <div
                style={{
                  background: 'rgba(34, 197, 94, 0.2)',
                  border: '1px solid #22C55E',
                  borderRadius: '8px',
                  padding: '6px 10px',
                  fontSize: '0.72rem',
                  color: '#75E5D2',
                  textAlign: 'center'
                }}
              >
                {resendNotification}
              </div>
            )}

            {/* Error Message */}
            {otpError && (
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.2)',
                  border: '1px solid #EF4444',
                  borderRadius: '8px',
                  padding: '6px 10px',
                  fontSize: '0.72rem',
                  color: '#FCA5A5',
                  textAlign: 'center'
                }}
              >
                {otpError}
              </div>
            )}

            {/* 4 Individual OTP Input Boxes */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '12px',
                margin: '8px 0'
              }}
              onPaste={handleDigitPaste}
            >
              {[0, 1, 2, 3].map((index) => {
                const isFilled = Boolean(otpDigits[index]);
                return (
                  <input
                    key={index}
                    data-testid={`otp-input-${index}`}
                    ref={digitInputRefs[index]}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={otpDigits[index]}
                    onChange={(e) => handleDigitChange(index, e.target.value)}
                    onKeyDown={(e) => handleDigitKeyDown(index, e)}
                    style={{
                      width: '54px',
                      height: '60px',
                      borderRadius: '14px',
                      background: 'rgba(0, 0, 0, 0.35)',
                      border: `2px solid ${isFilled ? '#22C55E' : (otpError ? '#EF4444' : 'rgba(255, 255, 255, 0.2)')}`,
                      color: '#FFFFFF',
                      fontSize: '1.6rem',
                      fontWeight: 900,
                      textAlign: 'center',
                      fontFamily: "'JetBrains Mono', monospace",
                      outline: 'none',
                      boxShadow: isFilled ? '0 0 14px rgba(34, 197, 94, 0.4)' : 'none',
                      transition: 'all 0.18s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#22C55E';
                      e.target.style.boxShadow = '0 0 14px rgba(34, 197, 94, 0.4)';
                    }}
                    onBlur={(e) => {
                      if (!otpDigits[index]) {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                        e.target.style.boxShadow = 'none';
                      }
                    }}
                  />
                );
              })}
            </div>

            {/* Countdown Timer & Resend Button */}
            <div style={{ textAlign: 'center', fontSize: '0.76rem' }}>
              {countdown > 0 ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: 'rgba(255, 255, 255, 0.65)' }}>
                  <Clock size={13} />
                  <span>Resend code in</span>
                  <span style={{ color: '#22C55E', fontWeight: 800, fontFamily: 'monospace' }}>
                    00:{countdown < 10 ? `0${countdown}` : countdown}
                  </span>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Didn't receive the code?</span>
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#22C55E',
                      fontWeight: 800,
                      cursor: 'pointer',
                      padding: 0,
                      textDecoration: 'underline'
                    }}
                  >
                    Resend OTP
                  </button>
                </div>
              )}
            </div>

            {/* Verify Code Button */}
            <button
              type="button"
              data-testid="verify-otp-btn"
              onClick={handleVerifyOtp}
              disabled={isVerifying}
              style={{
                width: '100%',
                height: '44px',
                borderRadius: '12px',
                border: 'none',
                background: '#22C55E',
                color: '#FFFFFF',
                fontSize: '0.92rem',
                fontWeight: 700,
                cursor: isVerifying ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 16px rgba(34, 197, 94, 0.45)',
                transition: 'all 0.2s ease',
                marginTop: '4px'
              }}
            >
              {isVerifying ? (
                <>
                  <RefreshCw size={16} className="spin-animation" />
                  <span>Verifying Code...</span>
                </>
              ) : (
                <>
                  <span>Verify Code</span>
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </div>
        )}

        {/* ============================================================== */}
        {/* STEP 8: VERIFICATION SUCCESS PREVIEW SCREEN                    */}
        {/* ============================================================== */}
        {flowStep === 'success' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
            {/* Success Icon */}
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'rgba(34, 197, 94, 0.2)',
                border: '2px solid #22C55E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#22C55E',
                boxShadow: '0 0 24px rgba(34, 197, 94, 0.5)',
                marginTop: '4px'
              }}
            >
              <CheckCircle2 size={32} />
            </div>

            <div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 900, margin: '0 0 4px', color: '#FFFFFF' }}>
                Verification Successful
              </h2>
              <p style={{ fontSize: '0.76rem', color: 'rgba(255, 255, 255, 0.75)', margin: 0 }}>
                Identity authenticated via {selectedMethod ? verificationMethods[selectedMethod]?.label : 'Verification Channel'}
              </p>
            </div>

            {/* Verified Details Card */}
            <div
              style={{
                width: '100%',
                background: 'rgba(0, 0, 0, 0.3)',
                padding: '12px 14px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '0.74rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Delivery Channel:</span>
                <span style={{ color: '#75E5D2', fontWeight: 800 }}>{selectedMethod ? verificationMethods[selectedMethod]?.label : 'Verified Channel'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Verified Destination:</span>
                <span style={{ color: '#FFFFFF', fontWeight: 700 }}>{selectedMethod ? verificationMethods[selectedMethod]?.target : ''}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Assigned Role:</span>
                <span style={{ color: '#22C55E', fontWeight: 800 }}>
                  {authRole === 'officer' ? 'DISASTER LOGISTICS COMMANDER' : 'CITIZEN / TRAVELER'}
                </span>
              </div>
            </div>

            {/* Future-Ready Prototype Notice (As per project rules) */}
            <div
              style={{
                background: 'rgba(34, 197, 94, 0.12)',
                border: '1px solid rgba(34, 197, 94, 0.35)',
                borderRadius: '10px',
                padding: '8px 12px',
                fontSize: '0.68rem',
                color: 'rgba(255, 255, 255, 0.85)',
                lineHeight: 1.45
              }}
            >
              <div style={{ fontWeight: 800, color: '#22C55E', marginBottom: '2px' }}>
                🔒 FUTURE-READY PROTOTYPE PREVIEW
              </div>
              <span>
                This verification interface models the future 2FA security gateway for NERIS. Production credentials and access permissions remain safely preserved.
              </span>
            </div>

            {/* Actions */}
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
              <button
                type="button"
                data-testid="proceed-to-ops-btn"
                onClick={handleDirectOperationalLogin}
                disabled={isSubmitting}
                style={{
                  width: '100%',
                  height: '42px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#22C55E',
                  color: '#FFFFFF',
                  fontSize: '0.86rem',
                  fontWeight: 800,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  boxShadow: '0 4px 16px rgba(34, 197, 94, 0.45)'
                }}
              >
                <span>{isSubmitting ? 'Entering Operations...' : 'Proceed to Operations Hub'}</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                data-testid="return-to-login-btn"
                onClick={() => {
                  setFlowStep('login');
                  setOtpDigits(['', '', '', '']);
                }}
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '10px',
                  padding: '8px',
                  color: 'rgba(255, 255, 255, 0.75)',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Return to Login Screen
              </button>
            </div>
          </div>
        )}

        {/* Mountain Ridge SVG Outline at Bottom of Card (hidden on method_select to ensure Continue button is immediately visible without scrolling) */}
        {flowStep !== 'method_select' && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '16px' }}>
            <svg width="220" height="28" viewBox="0 0 240 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M10 28 L45 16 L80 23 L120 7 L155 20 L185 12 L215 24 L235 15"
                stroke="#22C55E"
                strokeWidth="1.5"
                strokeOpacity="0.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M20 29 L55 21 L95 25 L125 15 L145 22 L175 14 L205 23 L225 19"
                stroke="#20C9BD"
                strokeWidth="1"
                strokeOpacity="0.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Bottom 4 Pillars: Predict • Monitor • Respond • Recover */}
      <div
        className="neris-login-pillars"
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(14px, 4vw, 36px)',
          width: '100%',
          maxWidth: '560px',
          padding: '8px 12px 6px',
          marginTop: 'auto'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <div style={{ color: '#22C55E' }}>
            <AlertTriangle size={18} />
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#FFFFFF', letterSpacing: '0.04em' }}>
            Predict
          </span>
        </div>

        <div style={{ width: '1px', height: '20px', background: 'rgba(255, 255, 255, 0.25)' }} />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <div style={{ color: '#22C55E' }}>
            <BarChart2 size={18} />
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#FFFFFF', letterSpacing: '0.04em' }}>
            Monitor
          </span>
        </div>

        <div style={{ width: '1px', height: '20px', background: 'rgba(255, 255, 255, 0.25)' }} />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <div style={{ color: '#22C55E' }}>
            <Users size={18} />
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#FFFFFF', letterSpacing: '0.04em' }}>
            Respond
          </span>
        </div>

        <div style={{ width: '1px', height: '20px', background: 'rgba(255, 255, 255, 0.25)' }} />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <div style={{ color: '#22C55E' }}>
            <RotateCw size={18} />
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#FFFFFF', letterSpacing: '0.04em' }}>
            Recover
          </span>
        </div>
      </div>
    </div>
  );
};
