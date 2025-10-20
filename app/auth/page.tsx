"use client";
import { useState, FormEvent, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  registrationNumber: string;
  phone: string;
  password: string;
  confirmPassword: string;
  userType: string;
  branch: string;
  yearOfStudy: string;
  roomPreference: string;
  roomNumber: string;
}

// Fixed particle positions to avoid hydration mismatch
const BACKGROUND_PARTICLES = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  left: (i * 43) % 100,
  top: (i * 31) % 100,
  delay: (i * 0.4) % 5,
  duration: 4 + (i % 3)
}));

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState('student');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // NEW: Forgot Password States
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  
  // Password visibility states
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const router = useRouter();

  // Form data state
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    registrationNumber: '',
    phone: '',
    password: '',
    confirmPassword: '',
    userType: 'student',
    branch: '',
    yearOfStudy: '',
    roomPreference: 'triple',
    roomNumber: ''
  });

  // Login form data
  const [loginData, setLoginData] = useState({
    identifier: '',
    password: '',
    userType: 'student'
  });

  useEffect(() => {
    setIsLoaded(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (isLogin) {
      setLoginData(prev => ({ ...prev, [name]: value }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value, userType: 'student' }));
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...loginData, userType }),
        credentials: 'include',
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Login successful! Redirecting...');
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 1500);
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (passwordStrength < 75) {
      setError('Please choose a stronger password');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        credentials: 'include',
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Registration successful! Redirecting...');
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 1500);
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // NEW: Forgot Password Handler
  const handleForgotPassword = async (e: FormEvent) => {
    e.preventDefault();
    setResetLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: forgotPasswordEmail,
          userType: userType 
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Password reset link sent to your email! Please check your inbox.');
        setShowForgotPassword(false);
        setForgotPasswordEmail('');
      } else {
        setError(data.error || 'Failed to send reset link');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setResetLoading(false);
    }
  };

  // Password Toggle Functions
  const toggleLoginPassword = () => setShowLoginPassword(prev => !prev);
  const toggleRegisterPassword = () => setShowRegisterPassword(prev => !prev);
  const toggleConfirmPassword = () => setShowConfirmPassword(prev => !prev);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ultra-Premium Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900">
        <div className="absolute inset-0 bg-black/20" />
        
        {/* Floating Orbs */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full animate-float-orb-enhanced opacity-30"
              style={{
                left: `${20 + i * 15}%`,
                top: `${20 + i * 12}%`,
                width: `${100 + i * 20}px`,
                height: `${100 + i * 20}px`,
                background: `linear-gradient(45deg, 
                  ${i % 3 === 0 ? 'rgba(251, 191, 36, 0.3)' : i % 3 === 1 ? 'rgba(139, 69, 19, 0.3)' : 'rgba(99, 102, 241, 0.3)'}, 
                  ${i % 3 === 0 ? 'rgba(245, 158, 11, 0.1)' : i % 3 === 1 ? 'rgba(180, 83, 9, 0.1)' : 'rgba(79, 70, 229, 0.1)'})`,
                animationDelay: `${i * 2}s`,
                animationDuration: `${8 + i * 2}s`
              }}
            />
          ))}
        </div>

        {/* Interactive Mouse Glow */}
        <div 
          className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-r from-amber-400/10 to-orange-300/10 blur-3xl transition-all duration-1000 pointer-events-none"
          style={{
            left: mousePosition.x - 250,
            top: mousePosition.y - 250,
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div 
          className={`
            relative bg-white/5 backdrop-blur-3xl border border-white/20 rounded-3xl shadow-2xl
            transition-all duration-1000 transform overflow-hidden
            ${isLoaded ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95'}
            ${showForgotPassword ? 'w-full max-w-lg' : isLogin ? 'w-full max-w-lg' : 'w-full max-w-7xl'}
          `}
        >
          {/* Premium Header */}
          <div className="relative overflow-hidden bg-gradient-to-r from-amber-500/90 via-orange-400/90 to-amber-500/90 backdrop-blur-xl p-10 text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-shine-continuous" />
            
            <div className="relative z-10">
              <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-6 animate-bounce-luxury shadow-2xl">
                <span className="text-white text-4xl font-bold drop-shadow-lg">🏛️</span>
              </div>
              <h1 className="text-4xl font-black text-white mb-3 animate-fade-in-up tracking-tight">
                GEC Vaishali
              </h1>
              <p className="text-amber-100 font-semibold tracking-[0.15em] animate-fade-in-up delay-200 text-lg">
                {showForgotPassword ? 'Password Recovery Portal' : 'Premium Authentication Portal'}
              </p>
              <div className="mt-6 flex justify-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>

          {/* Form Container */}
          <div className="p-10 lg:p-12">
            {/* Status Messages */}
            {error && (
              <div className="mb-8 p-5 bg-red-500/10 border border-red-500/30 rounded-2xl backdrop-blur-sm animate-shake-enhanced">
                <div className="flex items-center">
                  <div className="text-3xl mr-4 animate-pulse">⚠️</div>
                  <div>
                    <h4 className="text-red-300 font-bold mb-1">Error</h4>
                    <span className="text-red-200 font-medium">{error}</span>
                  </div>
                </div>
              </div>
            )}
            
            {success && (
              <div className="mb-8 p-5 bg-green-500/10 border border-green-500/30 rounded-2xl backdrop-blur-sm animate-pulse-success-enhanced">
                <div className="flex items-center">
                  <div className="text-3xl mr-4 animate-bounce">✅</div>
                  <div>
                    <h4 className="text-green-300 font-bold mb-1">Success!</h4>
                    <span className="text-green-200 font-medium">{success}</span>
                  </div>
                </div>
              </div>
            )}

            {/* FORGOT PASSWORD FORM */}
            {showForgotPassword ? (
              <div className="max-w-md mx-auto animate-fade-in-up">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20">
                    <span className="text-4xl">🔑</span>
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-3">Forgot Password?</h2>
                  <p className="text-white/70 leading-relaxed">
                    Enter your email address and we'll send you a link to reset your password.
                  </p>
                </div>

                <form onSubmit={handleForgotPassword} className="space-y-8">
                  <div className="group">
                    <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                      <span className="mr-2">📧</span>
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        value={forgotPasswordEmail}
                        onChange={(e) => setForgotPasswordEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 group-hover:bg-white/15 font-medium text-lg"
                        required
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <button
                      type="submit"
                      disabled={resetLoading}
                      className="group relative w-full bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 text-white py-5 rounded-2xl font-black text-xl transition-all duration-700 hover:shadow-2xl hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center justify-center">
                        {resetLoading ? (
                          <>
                            <div className="w-7 h-7 border-3 border-white/30 border-t-white rounded-full animate-spin mr-4" />
                            Sending Reset Link...
                          </>
                        ) : (
                          <>
                            Send Reset Link
                            <svg className="ml-3 w-6 h-6 transition-transform duration-500 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                          </>
                        )}
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1200" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowForgotPassword(false);
                        setForgotPasswordEmail('');
                        setError('');
                        setSuccess('');
                      }}
                      className="group relative w-full border-2 border-white/30 text-white py-4 rounded-2xl font-bold text-lg tracking-wide backdrop-blur-xl transition-all duration-500 hover:border-amber-400/60 hover:bg-white/10"
                    >
                      <span className="relative z-10 flex items-center justify-center">
                        <svg className="mr-3 w-5 h-5 transition-transform duration-500 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Login
                      </span>
                    </button>
                  </div>
                </form>

                <div className="mt-8 p-6 bg-blue-500/10 border border-blue-400/30 rounded-2xl backdrop-blur-xl">
                  <div className="flex items-start">
                    <div className="text-blue-400 mr-4 text-2xl">💡</div>
                    <div>
                      <h4 className="text-blue-300 font-bold mb-2">Reset Instructions</h4>
                      <ul className="text-blue-200 text-sm space-y-1 leading-relaxed">
                        <li>• Check your email for the reset link</li>
                        <li>• Link expires in 30 minutes</li>
                        <li>• Check spam folder if not found</li>
                        <li>• Contact admin if issues persist</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Toggle Buttons */}
                <div className="flex mb-10 bg-white/5 backdrop-blur-xl rounded-3xl p-2 max-w-md mx-auto border border-white/20 shadow-2xl">
                  <button
                    onClick={() => {
                      setIsLogin(true);
                      setError('');
                      setSuccess('');
                    }}
                    className={`
                      flex-1 py-4 px-8 rounded-2xl text-sm font-bold transition-all duration-500 relative overflow-hidden
                      ${isLogin
                        ? 'bg-white/20 text-white shadow-2xl backdrop-blur-sm border border-white/40'
                        : 'text-white/60 hover:text-white/80 hover:bg-white/5'
                      }
                    `}
                  >
                    <span className="relative z-10">Login</span>
                    {isLogin && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse" />}
                  </button>
                  <button
                    onClick={() => {
                      setIsLogin(false);
                      setError('');
                      setSuccess('');
                    }}
                    className={`
                      flex-1 py-4 px-8 rounded-2xl text-sm font-bold transition-all duration-500 relative overflow-hidden
                      ${!isLogin
                        ? 'bg-white/20 text-white shadow-2xl backdrop-blur-sm border border-white/40'
                        : 'text-white/60 hover:text-white/80 hover:bg-white/5'
                      }
                    `}
                  >
                    <span className="relative z-10">Register</span>
                    {!isLogin && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse" />}
                  </button>
                </div>

                {/* User Type Selection */}
                {isLogin && (
                  <div className="mb-10 max-w-md mx-auto animate-fade-in-up">
                    <label className="block text-sm font-bold text-white/90 mb-4 flex items-center">
                      <span className="mr-2">👤</span>
                      Select User Type
                    </label>
                    <div className="relative group">
                      <select
                        name="userType"
                        value={userType}
                        onChange={(e) => {
                          setUserType(e.target.value);
                          handleInputChange(e);
                        }}
                        className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 appearance-none group-hover:bg-white/15 font-medium"
                      >
                        <option value="student" className="bg-slate-800 text-white">🎓 Student</option>
                        <option value="admin" className="bg-slate-800 text-white">👨‍💼 Administrator</option>
                        <option value="warden" className="bg-slate-800 text-white">🏠 Hostel Warden</option>
                      </select>
                      <div className="absolute right-5 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        <svg className="w-6 h-6 text-white/60 group-hover:text-white/80 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                )}

                {/* Registration Notice */}
                {!isLogin && (
                  <div className="mb-10 max-w-2xl mx-auto animate-fade-in-up">
                    <div className="bg-blue-500/10 border border-blue-400/40 rounded-3xl p-8 backdrop-blur-xl">
                      <div className="flex items-start">
                        <div className="text-blue-400 mr-6 text-4xl animate-bounce-slow">ℹ️</div>
                        <div>
                          <h4 className="text-blue-300 font-bold text-xl mb-3">Student Registration Portal</h4>
                          <p className="text-blue-200 leading-relaxed text-lg">
                            This portal is exclusively designed for student registrations. Administrative and warden accounts 
                            are provisioned by system administrators through secure channels.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* LOGIN FORM */}
                {isLogin ? (
                  <div className="max-w-md mx-auto animate-fade-in-up">
                    <form onSubmit={handleLogin} className="space-y-8">
                      <div className="group">
                        <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                          <span className="mr-2">📧</span>
                          {userType === 'student' ? 'Registration Number / Email' : 'Employee ID / Email'}
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            name="identifier"
                            value={loginData.identifier}
                            onChange={handleInputChange}
                            placeholder={
                              userType === 'student' 
                                ? 'Enter registration number or email' 
                                : 'Enter employee ID or email'
                            }
                            className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 group-hover:bg-white/15 font-medium text-lg"
                            required
                          />
                        </div>
                      </div>
                      
                      {/* Login Password */}
                      <div className="group">
                        <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                          <span className="mr-2">🔒</span>
                          Password
                        </label>
                        <div className="relative">
                          <input
                            type={showLoginPassword ? "text" : "password"}
                            name="password"
                            value={loginData.password}
                            onChange={handleInputChange}
                            placeholder="Enter your secure password"
                            className="w-full p-5 pr-16 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 group-hover:bg-white/15 font-medium text-lg"
                            required
                          />
                          <button
                            type="button"
                            onClick={toggleLoginPassword}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-all duration-300 p-2 rounded-xl hover:bg-white/10"
                          >
                            {showLoginPassword ? (
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                              </svg>
                            ) : (
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                            )}
                          </button>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <label className="flex items-center group cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="w-5 h-5 rounded border-white/30 bg-white/10 text-amber-400 focus:ring-amber-400/50 focus:ring-offset-0 transition-all duration-300" 
                          />
                          <span className="ml-4 text-sm text-white/70 group-hover:text-white/90 transition-colors font-medium">Remember me</span>
                        </label>
                        
                        {/* ENHANCED FORGOT PASSWORD LINK */}
                        <button
                          type="button"
                          onClick={() => {
                            setShowForgotPassword(true);
                            setError('');
                            setSuccess('');
                          }}
                          className="group relative text-sm text-amber-300 hover:text-amber-200 transition-all duration-300 font-bold px-3 py-2 rounded-lg hover:bg-white/5"
                        >
                          <span className="flex items-center">
                            🔑 Forgot password?
                            <svg className="ml-1 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </span>
                        </button>
                      </div>
                      
                      <button
                        type="submit"
                        disabled={loading}
                        className="group relative w-full bg-gradient-to-r from-amber-500 via-orange-400 to-amber-500 text-black py-5 rounded-2xl font-black text-xl transition-all duration-700 hover:shadow-2xl hover:shadow-amber-500/30 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                      >
                        <span className="relative z-10 flex items-center justify-center">
                          {loading ? (
                            <>
                              <div className="w-7 h-7 border-3 border-black/30 border-t-black rounded-full animate-spin mr-4" />
                              Authenticating...
                            </>
                          ) : (
                            <>
                              Login Securely
                              <svg className="ml-3 w-6 h-6 transition-transform duration-500 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                              </svg>
                            </>
                          )}
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1200" />
                      </button>
                    </form>

                    {/* Admin/Warden Contact Info */}
                    {(userType === 'admin' || userType === 'warden') && (
                      <div className="mt-10 p-8 bg-yellow-500/10 border border-yellow-400/40 rounded-3xl backdrop-blur-xl animate-fade-in-up">
                        <div className="flex items-start">
                          <div className="text-yellow-400 mr-6 text-4xl animate-pulse">⚠️</div>
                          <div>
                            <h4 className="text-yellow-300 font-bold text-xl mb-3">Need Administrative Access?</h4>
                            <p className="text-yellow-200 leading-relaxed mb-4 text-lg">
                              {userType === 'admin' 
                                ? 'Contact the system administrator to obtain your administrative credentials.'
                                : 'Contact the administrator to receive your warden access credentials.'
                              }
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-yellow-200">
                              <div className="flex items-center bg-yellow-500/10 p-4 rounded-xl">
                                <span className="mr-3 text-2xl">📞</span>
                                <div>
                                  <div className="font-bold">Phone</div>
                                  <div className="text-sm">06229-297002</div>
                                </div>
                              </div>
                              <div className="flex items-center bg-yellow-500/10 p-4 rounded-xl">
                                <span className="mr-3 text-2xl">📧</span>
                                <div>
                                  <div className="font-bold">Email</div>
                                  <div className="text-sm">principalgecvaishali@gmail.com</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* COMPLETE REGISTRATION FORM */
                  <form onSubmit={handleRegister} className="space-y-10 animate-fade-in-up">
                    {/* Personal Information */}
                    <div className="space-y-8">
                      <div className="flex items-center mb-8">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                        <h3 className="px-8 text-2xl font-bold text-white flex items-center">
                          <span className="mr-3 text-3xl">👤</span>
                          Personal Information
                        </h3>
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                      </div>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {[
                          { name: 'firstName', label: 'First Name', type: 'text', placeholder: 'Enter your first name', required: true, icon: '👤' },
                          { name: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Enter your last name', required: true, icon: '👤' },
                          { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: 'Enter your phone number', required: true, icon: '📱' }
                        ].map((field) => (
                          <div key={field.name} className="group">
                            <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                              <span className="mr-2">{field.icon}</span>
                              {field.label} {field.required && <span className="text-amber-400 ml-1">*</span>}
                            </label>
                            <div className="relative">
                              <input
                                type={field.type}
                                name={field.name}
                                value={formData[field.name as keyof FormData]}
                                onChange={handleInputChange}
                                placeholder={field.placeholder}
                                className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 group-hover:bg-white/15 font-medium text-lg"
                                required={field.required}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Academic Information */}
                    <div className="space-y-8">
                      <div className="flex items-center mb-8">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                        <h3 className="px-8 text-2xl font-bold text-white flex items-center">
                          <span className="mr-3 text-3xl">🎓</span>
                          Academic Information
                        </h3>
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                      </div>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="group">
                          <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                            <span className="mr-2">📧</span>
                            Email Address <span className="text-amber-400 ml-1">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Enter your academic email"
                            className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 group-hover:bg-white/15 font-medium text-lg"
                            required
                          />
                        </div>
                        
                        <div className="group">
                          <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                            <span className="mr-2">🆔</span>
                            Registration Number <span className="text-amber-400 ml-1">*</span>
                          </label>
                          <input
                            type="text"
                            name="registrationNumber"
                            value={formData.registrationNumber}
                            onChange={handleInputChange}
                            placeholder="Enter your registration number"
                            className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 group-hover:bg-white/15 font-medium text-lg"
                            required
                          />
                        </div>

                        {/* Branch Dropdown */}
                        <div className="group">
                          <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                            <span className="mr-2">🏛️</span>
                            Branch <span className="text-amber-400 ml-1">*</span>
                          </label>
                          <div className="relative">
                            <select
                              name="branch"
                              value={formData.branch}
                              onChange={handleInputChange}
                              className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 group-hover:bg-white/15 appearance-none font-medium text-lg"
                              required
                            >
                              <option value="" className="bg-slate-800 text-white">Select Your Branch</option>
                              <option value="cse" className="bg-slate-800 text-white">Computer Science & Engineering</option>
                              <option value="ece" className="bg-slate-800 text-white">Electronics & Communication</option>
                              <option value="ee" className="bg-slate-800 text-white">Electrical Engineering</option>
                              <option value="me" className="bg-slate-800 text-white">Mechanical Engineering</option>
                              <option value="ce" className="bg-slate-800 text-white">Civil Engineering</option>
                              <option value="iot" className="bg-slate-800 text-white">Internet of Things</option>
                            </select>
                            <div className="absolute right-5 top-1/2 transform -translate-y-1/2 pointer-events-none">
                              <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </div>
                          </div>
                        </div>

                        {/* Year of Study */}
                        <div className="group">
                          <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                            <span className="mr-2">📚</span>
                            Year of Study <span className="text-amber-400 ml-1">*</span>
                          </label>
                          <div className="relative">
                            <select
                              name="yearOfStudy"
                              value={formData.yearOfStudy}
                              onChange={handleInputChange}
                              className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 group-hover:bg-white/15 appearance-none font-medium text-lg"
                              required
                            >
                              <option value="" className="bg-slate-800 text-white">Select Academic Year</option>
                              <option value="1" className="bg-slate-800 text-white">First Year</option>
                              <option value="2" className="bg-slate-800 text-white">Second Year</option>
                              <option value="3" className="bg-slate-800 text-white">Third Year</option>
                              <option value="4" className="bg-slate-800 text-white">Fourth Year</option>
                            </select>
                            <div className="absolute right-5 top-1/2 transform -translate-y-1/2 pointer-events-none">
                              <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </div>
                          </div>
                        </div>

                        {/* Room Preference */}
                        <div className="group">
                          <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                            <span className="mr-2">🏠</span>
                            Room Preference
                          </label>
                          <div className="relative">
                            <select
                              name="roomPreference"
                              value={formData.roomPreference}
                              onChange={handleInputChange}
                              className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 group-hover:bg-white/15 appearance-none font-medium text-lg"
                            >
                              <option value="single" className="bg-slate-800 text-white">Single Room (Premium)</option>
                              <option value="triple" className="bg-slate-800 text-white">Triple Room (Standard)</option>
                            </select>
                            <div className="absolute right-5 top-1/2 transform -translate-y-1/2 pointer-events-none">
                              <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Hostel Information Section */}
                    <div className="space-y-8">
                      <div className="flex items-center mb-8">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                        <h3 className="px-8 text-2xl font-bold text-white flex items-center">
                          <span className="mr-3 text-3xl">🏢</span>
                          Hostel Information
                        </h3>
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                      </div>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Room Number Field */}
                        <div className="group">
                          <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                            <span className="mr-2">🏠</span>
                            Room Number <span className="text-amber-400 ml-1">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              name="roomNumber"
                              value={formData.roomNumber}
                              onChange={handleInputChange}
                              placeholder="Enter your room number (e.g., A-201, B-105)"
                              className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 group-hover:bg-white/15 font-medium text-lg"
                              required
                            />
                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40">
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                              </svg>
                            </div>
                          </div>
                          <p className="text-xs text-white/60 mt-2 ml-1">
                            💡 Format: Block-Room (e.g., A-201, B-105, C-303)
                          </p>
                        </div>

                        {/* Room Status Display */}
                        <div className="group">
                          <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                            <span className="mr-2">📊</span>
                            Room Status
                          </label>
                          <div className="p-5 bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl text-white font-medium text-lg">
                            <div className="flex items-center justify-between">
                              <span>Room Availability</span>
                              <div className="flex items-center">
                                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-2"></div>
                                <span className="text-green-300 text-sm font-bold">Available</span>
                              </div>
                            </div>
                            <p className="text-xs text-white/60 mt-2">
                              Room will be verified during allocation process
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Security Information */}
                    <div className="space-y-8">
                      <div className="flex items-center mb-8">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                        <h3 className="px-8 text-2xl font-bold text-white flex items-center">
                          <span className="mr-3 text-3xl">🔐</span>
                          Security Information
                        </h3>
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                      </div>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Register Password */}
                        <div className="group">
                          <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                            <span className="mr-2">🔒</span>
                            Password <span className="text-amber-400 ml-1">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type={showRegisterPassword ? "text" : "password"}
                              name="password"
                              value={formData.password}
                              onChange={handleInputChange}
                              placeholder="Create a strong password"
                              className="w-full p-5 pr-16 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 group-hover:bg-white/15 font-medium text-lg"
                              required
                            />
                            <button
                              type="button"
                              onClick={toggleRegisterPassword}
                              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-all duration-300 p-2 rounded-xl hover:bg-white/10"
                            >
                              {showRegisterPassword ? (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                                </svg>
                              ) : (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                              )}
                            </button>
                          </div>
                        </div>
                        
                        {/* Confirm Password */}
                        <div className="group">
                          <label className="block text-sm font-bold text-white/90 mb-3 flex items-center">
                            <span className="mr-2">🔐</span>
                            Confirm Password <span className="text-amber-400 ml-1">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type={showConfirmPassword ? "text" : "password"}
                              name="confirmPassword"
                              value={formData.confirmPassword}
                              onChange={handleInputChange}
                              placeholder="Confirm your password"
                              className="w-full p-5 pr-16 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-500 group-hover:bg-white/15 font-medium text-lg"
                              required
                            />
                            <button
                              type="button"
                              onClick={toggleConfirmPassword}
                              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-all duration-300 p-2 rounded-xl hover:bg-white/10"
                            >
                              {showConfirmPassword ? (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                                </svg>
                              ) : (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4">
                        <input
                          type="checkbox"
                          className="w-6 h-6 rounded border-white/30 bg-white/10 text-amber-400 focus:ring-amber-400/50 focus:ring-offset-0 mt-1 transition-all duration-300"
                          required
                        />
                        <span className="text-sm text-white/70 leading-relaxed">
                          I agree to the{' '}
                          <a href="#" className="text-amber-300 hover:text-amber-200 transition-colors font-bold underline decoration-dotted">
                            Terms and Conditions
                          </a>
                          {' '}and{' '}
                          <a href="#" className="text-amber-300 hover:text-amber-200 transition-colors font-bold underline decoration-dotted">
                            Privacy Policy
                          </a>
                          {' '}of GEC Vaishali Hostel Management System. I confirm that the room number provided is accurate.
                        </span>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-center pt-10">
                      <button
                        type="submit"
                        disabled={loading}
                        className="group relative bg-gradient-to-r from-amber-500 via-orange-400 to-amber-500 text-black py-6 px-16 rounded-2xl font-black text-xl transition-all duration-700 hover:shadow-2xl hover:shadow-amber-500/30 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                      >
                        <span className="relative z-10 flex items-center">
                          {loading ? (
                            <>
                              <div className="w-7 h-7 border-3 border-black/30 border-t-black rounded-full animate-spin mr-4" />
                              Creating Account...
                            </>
                          ) : (
                            <>
                              Create My Account
                              <svg className="ml-4 w-7 h-7 transition-transform duration-500 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                              </svg>
                            </>
                          )}
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1200" />
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}

            {/* Back to Home */}
            <div className="mt-12 text-center animate-fade-in-up">
              <Link 
                href="/" 
                className="inline-flex items-center text-white/70 hover:text-white transition-all duration-500 font-bold group text-lg"
              >
                <svg className="mr-3 w-6 h-6 transition-transform duration-500 group-hover:-translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float-orb-enhanced {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
          25% { transform: translateY(-30px) rotate(90deg) scale(1.05); }
          50% { transform: translateY(-15px) rotate(180deg) scale(0.95); }
          75% { transform: translateY(-25px) rotate(270deg) scale(1.02); }
        }
        
        @keyframes shine-continuous {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
        
        @keyframes bounce-luxury {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-12px) scale(1.03); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        
        @keyframes shake-enhanced {
          0%, 100% { transform: translateX(0) scale(1); }
          25% { transform: translateX(-6px) scale(1.01); }
          75% { transform: translateX(6px) scale(1.01); }
        }
        
        @keyframes pulse-success-enhanced {
          0%, 100% { transform: scale(1); box-shadow: 0 0 25px rgba(34, 197, 94, 0.25); }
          50% { transform: scale(1.01); box-shadow: 0 0 40px rgba(34, 197, 94, 0.4); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-float-orb-enhanced { animation: float-orb-enhanced 10s ease-in-out infinite; }
        .animate-shine-continuous { animation: shine-continuous 3s ease-in-out infinite; }
        .animate-bounce-luxury { animation: bounce-luxury 2.5s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 3.5s ease-in-out infinite; }
        .animate-shake-enhanced { animation: shake-enhanced 0.5s ease-in-out; }
        .animate-pulse-success-enhanced { animation: pulse-success-enhanced 1.8s ease-in-out infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        
        .delay-200 { animation-delay: 200ms; }
        .border-3 { border-width: 3px; }
      `}</style>
    </div>
  );
}
