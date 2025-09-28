"use client"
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
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const router = useRouter();

  // Form data state - only for student registration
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
    roomPreference: 'triple'
  });

  // Login form data
  const [loginData, setLoginData] = useState({
    identifier: '',
    password: '',
    userType: 'student'
  });

  useEffect(() => {
    setIsMounted(true);
    setIsVisible(true);
    
    // Update time
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString());
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    
    return () => clearInterval(timer);
  }, []);

  // Password strength checker
  const checkPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (isLogin) {
      setLoginData(prev => ({ ...prev, [name]: value }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value, userType: 'student' }));
      
      // Check password strength for registration
      if (name === 'password') {
        setPasswordStrength(checkPasswordStrength(value));
      }
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      console.log('🔐 Attempting login...');

      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...loginData, userType }),
        credentials: 'include',
      });

      const data = await response.json();

      if (response.ok) {
        console.log('✅ Login API success');
        setSuccess('Login successful! Redirecting...');

        setTimeout(() => {
          console.log('🔄 Redirecting to dashboard...');
          window.location.href = '/dashboard';
        }, 1500);
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (error) {
      console.error('❌ Login error:', error);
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

    // Client-side validation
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
      console.log('📝 Attempting registration...');

      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        credentials: 'include',
      });

      const data = await response.json();

      if (response.ok) {
        console.log('✅ Registration API success');
        setSuccess('Registration successful! Redirecting...');

        setTimeout(() => {
          console.log('🔄 Redirecting to dashboard...');
          window.location.href = '/dashboard';
        }, 1500);
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (error) {
      console.error('❌ Registration error:', error);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-800 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-transparent bg-gradient-to-r from-white to-blue-200 rounded-full animate-spin"></div>
      </div>
    );
  }

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 25) return 'bg-red-500';
    if (passwordStrength < 50) return 'bg-orange-500';
    if (passwordStrength < 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength < 25) return 'Weak';
    if (passwordStrength < 50) return 'Fair';
    if (passwordStrength < 75) return 'Good';
    return 'Strong';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-emerald-400/15 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Fixed Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {BACKGROUND_PARTICLES.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`
            }}
          />
        ))}
      </div>

      <div className={`bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl w-full transition-all duration-1000 border border-white/50 relative z-10 ${
        isLogin ? 'max-w-lg' : 'max-w-6xl'
      } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* Enhanced Header */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white p-8 rounded-t-3xl text-center relative overflow-hidden">
          {/* Header Background Animation */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-600/20 animate-pulse"></div>
          
          <div className="relative flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30 animate-float">
                <span className="text-white text-2xl font-bold">G</span>
              </div>
              <div className="text-left">
                <h1 className="text-3xl font-bold">GEC Vaishali</h1>
                <p className="text-blue-100 text-lg">Hostel Management System</p>
              </div>
            </div>
            
            <div className="hidden md:flex flex-col text-right">
              <span className="text-blue-100 text-sm">Current Time</span>
              <span className="text-white font-bold">{currentTime}</span>
            </div>
          </div>
          
          <div className="mt-6 flex items-center justify-center space-x-4">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-blue-100 text-sm font-medium">System Online • Secure Connection</span>
          </div>
        </div>

        {/* Enhanced Auth Form */}
        <div className="p-8 lg:p-12">
          {/* Animated Error and Success Messages */}
          {error && (
            <div className={`mb-6 p-4 bg-red-50 border-l-4 border-red-400 text-red-700 rounded-r-2xl transform transition-all duration-500 ${
              error ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
            }`}>
              <div className="flex items-center">
                <span className="text-red-500 mr-3 text-xl animate-bounce">❌</span>
                <div>
                  <p className="font-semibold">Error</p>
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            </div>
          )}
          
          {success && (
            <div className={`mb-6 p-4 bg-green-50 border-l-4 border-green-400 text-green-700 rounded-r-2xl transform transition-all duration-500 ${
              success ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
            }`}>
              <div className="flex items-center">
                <span className="text-green-500 mr-3 text-xl animate-bounce">✅</span>
                <div>
                  <p className="font-semibold">Success</p>
                  <p className="text-sm">{success}</p>
                </div>
              </div>
            </div>
          )}

          {/* Enhanced Toggle Buttons */}
          <div className="flex mb-8 bg-gray-100 rounded-2xl p-2 max-w-md mx-auto shadow-inner">
            <button
              onClick={() => {
                setIsLogin(true);
                setError('');
                setSuccess('');
              }}
              className={`flex-1 py-3 px-6 rounded-xl text-sm font-bold transition-all duration-300 ${
                isLogin
                  ? 'bg-white text-blue-600 shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-white/50'
              }`}
            >
              <span className="flex items-center justify-center space-x-2">
                <span>🔐</span>
                <span>Login</span>
              </span>
            </button>
            <button
              onClick={() => {
                setIsLogin(false);
                setError('');
                setSuccess('');
              }}
              className={`flex-1 py-3 px-6 rounded-xl text-sm font-bold transition-all duration-300 ${
                !isLogin
                  ? 'bg-white text-blue-600 shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-white/50'
              }`}
            >
              <span className="flex items-center justify-center space-x-2">
                <span>📝</span>
                <span>Register</span>
              </span>
            </button>
          </div>

          {/* User Type Selection - Only for Login */}
          {isLogin && (
            <div className="mb-8 max-w-md mx-auto">
              <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                <span className="mr-2">👤</span>
                User Type
              </label>
              <div className="relative">
                <select
                  name="userType"
                  value={userType}
                  onChange={(e) => {
                    setUserType(e.target.value);
                    handleInputChange(e);
                  }}
                  className="w-full p-4 pl-12 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 appearance-none cursor-pointer hover:border-blue-300"
                >
                  <option value="student">🎓 Student</option>
                  <option value="admin">⚡ Administrator</option>
                  <option value="warden">🛡️ Hostel Warden</option>
                </select>
                <div className="absolute left-4 top-4 text-gray-400 pointer-events-none">
                  {userType === 'student' ? '🎓' : userType === 'admin' ? '⚡' : '🛡️'}
                </div>
                <div className="absolute right-4 top-4 text-gray-400 pointer-events-none">
                  <span>▼</span>
                </div>
              </div>
            </div>
          )}

          {/* Registration Notice for Non-Students */}
          {!isLogin && (
            <div className="mb-8 max-w-2xl mx-auto">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-3xl p-6 shadow-lg">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center mr-4 animate-bounce-slow">
                    <span className="text-white text-xl">ℹ️</span>
                  </div>
                  <div>
                    <h4 className="text-blue-800 font-bold text-lg">Student Registration Only</h4>
                    <p className="text-blue-700 text-sm mt-1 leading-relaxed">
                      Only students can register through this portal. Admin and Warden accounts are created by administrators for security purposes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Enhanced Login Form */}
          {isLogin ? (
            <div className="max-w-md mx-auto">
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-6">
                  <div className="relative">
                    <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                      <span className="mr-2">📧</span>
                      {userType === 'student' ? 'Registration Number / Email' : 'Employee ID / Email'}
                    </label>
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
                      className="w-full p-4 pl-12 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                      required
                    />
                    <div className="absolute left-4 top-12 text-gray-400 pointer-events-none">
                      {userType === 'student' ? '🎓' : '🆔'}
                    </div>
                  </div>
                  
                  <div className="relative">
                    <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                      <span className="mr-2">🔒</span>
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={loginData.password}
                      onChange={handleInputChange}
                      placeholder="Enter your password"
                      className="w-full p-4 pl-12 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                      required
                    />
                    <div className="absolute left-4 top-12 text-gray-400 pointer-events-none">🔒</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <label className="flex items-center cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="sr-only"
                    />
                    <div className="w-5 h-5 bg-white border-2 border-gray-300 rounded-md group-hover:border-blue-400 transition-colors duration-300 flex items-center justify-center">
                      <span className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">✓</span>
                    </div>
                    <span className="ml-3 text-sm text-gray-600 group-hover:text-blue-600 transition-colors duration-300">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-blue-600 hover:text-blue-800 font-semibold hover:underline transition-colors duration-300">
                    Forgot password?
                  </a>
                </div>
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 rounded-2xl transition-all duration-300 font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  {loading ? (
                    <span className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Logging in...</span>
                    </span>
                  ) : (
                    <span className="flex items-center justify-center space-x-2">
                      <span>🚀</span>
                      <span>Login</span>
                    </span>
                  )}
                </button>
              </form>

              {/* Enhanced Admin/Warden Contact Info */}
              {(userType === 'admin' || userType === 'warden') && (
                <div className="mt-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-3xl shadow-lg">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-yellow-500 rounded-2xl flex items-center justify-center mr-4 animate-bounce-slow flex-shrink-0">
                      <span className="text-white text-xl">⚠️</span>
                    </div>
                    <div>
                      <h4 className="text-yellow-800 font-bold text-lg">Need Account Access?</h4>
                      <p className="text-yellow-700 text-sm mt-2 leading-relaxed">
                        {userType === 'admin' 
                          ? 'Contact the system administrator to get your admin credentials.'
                          : 'Contact the administrator to get your warden credentials.'
                        }
                      </p>
                      <div className="mt-4 space-y-2">
                        <div className="flex items-center text-yellow-700 text-sm">
                          <span className="mr-2">📞</span>
                          <span className="font-semibold">Phone: 06229-297002</span>
                        </div>
                        <div className="flex items-center text-yellow-700 text-sm">
                          <span className="mr-2">📧</span>
                          <span className="font-semibold">Email: principalgecvaishali@gmail.com</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Enhanced Register Form - Only for Students */
            <form onSubmit={handleRegister} className="space-y-8">
              {/* Personal Information Section */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 border border-blue-200">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center">
                  <span className="mr-3">👤</span>
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="relative">
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Enter first name"
                      className="w-full p-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                      required
                    />
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Enter last name"
                      className="w-full p-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                      required
                    />
                  </div>
                  <div className="relative md:col-span-2 lg:col-span-1">
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter phone number"
                      className="w-full p-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Academic Information */}
              <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-3xl p-8 border border-emerald-200">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center">
                  <span className="mr-3">🎓</span>
                  Academic Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="relative md:col-span-2 lg:col-span-1">
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      className="w-full p-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 hover:border-emerald-300"
                      required
                    />
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Registration Number *
                    </label>
                    <input
                      type="text"
                      name="registrationNumber"
                      value={formData.registrationNumber}
                      onChange={handleInputChange}
                      placeholder="Enter registration number"
                      className="w-full p-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 hover:border-emerald-300"
                      required
                    />
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Branch *
                    </label>
                    <select
                      name="branch"
                      value={formData.branch}
                      onChange={handleInputChange}
                      className="w-full p-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 hover:border-emerald-300 appearance-none cursor-pointer"
                      required
                    >
                      <option value="">Select Branch</option>
                      <option value="cse">Computer Science & Engineering</option>
                      <option value="ece">Electronics & Communication</option>
                      <option value="ee">Electrical Engineering</option>
                      <option value="me">Mechanical Engineering</option>
                      <option value="ce">Civil Engineering</option>
                      <option value="iot">Internet of Things</option>
                    </select>
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Year of Study *
                    </label>
                    <select
                      name="yearOfStudy"
                      value={formData.yearOfStudy}
                      onChange={handleInputChange}
                      className="w-full p-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 hover:border-emerald-300 appearance-none cursor-pointer"
                      required
                    >
                      <option value="">Select Year</option>
                      <option value="1">First Year</option>
                      <option value="2">Second Year</option>
                      <option value="3">Third Year</option>
                      <option value="4">Fourth Year</option>
                    </select>
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Room Preference
                    </label>
                    <select
                      name="roomPreference"
                      value={formData.roomPreference}
                      onChange={handleInputChange}
                      className="w-full p-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 hover:border-emerald-300 appearance-none cursor-pointer"
                    >
                      <option value="single">Single Room</option>
                      <option value="triple">Triple Room</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Security Information */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-3xl p-8 border border-purple-200">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center">
                  <span className="mr-3">🔒</span>
                  Security Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="relative">
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Password *
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Create password"
                      className="w-full p-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 hover:border-purple-300"
                      required
                    />
                    {/* Password Strength Indicator */}
                    {formData.password && (
                      <div className="mt-2">
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full transition-all duration-500 ${getPasswordStrengthColor()}`}
                              style={{ width: `${passwordStrength}%` }}
                            ></div>
                          </div>
                          <span className={`text-xs font-bold ${
                            passwordStrength < 25 ? 'text-red-500' :
                            passwordStrength < 50 ? 'text-orange-500' :
                            passwordStrength < 75 ? 'text-yellow-500' : 'text-green-500'
                          }`}>
                            {getPasswordStrengthText()}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Confirm Password *
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Confirm password"
                      className={`w-full p-4 bg-white border-2 rounded-2xl focus:outline-none transition-all duration-300 ${
                        formData.confirmPassword && formData.password !== formData.confirmPassword
                          ? 'border-red-500 focus:ring-4 focus:ring-red-500/20'
                          : 'border-gray-200 focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 hover:border-purple-300'
                      }`}
                      required
                    />
                    {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                      <p className="mt-2 text-xs text-red-600 flex items-center">
                        <span className="mr-1">❌</span>
                        Passwords don't match
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-2 lg:col-span-1 flex items-end">
                    <div className="w-full">
                      <div className="flex items-center h-12">
                        <input
                          type="checkbox"
                          className="w-5 h-5 text-purple-600 bg-white border-2 border-gray-300 rounded focus:ring-purple-500 focus:ring-4 focus:ring-purple-500/20"
                          required
                        />
                        <span className="ml-3 text-sm text-gray-600">
                          I agree to the <a href="#" className="text-purple-600 hover:underline font-semibold">Terms and Conditions</a>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Submit Button */}
              <div className="flex justify-center pt-6">
                <button
                  type="submit"
                  disabled={loading || passwordStrength < 75 || formData.password !== formData.confirmPassword}
                  className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white py-4 px-12 rounded-3xl transition-all duration-300 font-bold text-xl min-w-64 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 shadow-2xl hover:shadow-3xl"
                >
                  {loading ? (
                    <span className="flex items-center justify-center space-x-3">
                      <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Creating Account...</span>
                    </span>
                  ) : (
                    <span className="flex items-center justify-center space-x-3">
                      <span>🚀</span>
                      <span>Create Account</span>
                    </span>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Enhanced Back to Home */}
          <div className="mt-12 text-center">
            <Link href="/" className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-semibold text-lg transition-colors duration-300 hover:underline">
              <span>←</span>
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Custom CSS for Advanced Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-5px) scale(1.05); }
        }
        
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
