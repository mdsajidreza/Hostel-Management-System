"use client"
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface AdminStats {
  totalStudents: number;
  activeStudents: number;
  totalRooms: number;
  occupiedRooms: number;
  pendingComplaints: number;
  recentRegistrations: number;
}

// Animation utility function
const useCountUp = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [end, duration]);
  
  return count;
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats>({
    totalStudents: 0,
    activeStudents: 0,
    totalRooms: 150,
    occupiedRooms: 125,
    pendingComplaints: 8,
    recentRegistrations: 5
  });
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  // Animated counters
  const animatedTotalStudents = useCountUp(stats.totalStudents, 2000);
  const animatedActiveStudents = useCountUp(stats.activeStudents, 2500);
  const animatedOccupiedRooms = useCountUp(stats.occupiedRooms, 2200);
  const animatedComplaints = useCountUp(stats.pendingComplaints, 1500);

  useEffect(() => {
    fetchStats();
    setIsVisible(true);
  }, []);

  const fetchStats = async () => {
    try {
      // Simulate API delay for better loading animation
      setTimeout(async () => {
        const response = await fetch('/api/admin/students');
        const data = await response.json();
        
        if (response.ok) {
          setStats(prev => ({
            ...prev,
            totalStudents: data.pagination.total || 247,
            activeStudents: data.data?.filter((student: any) => student.isActive).length || 231
          }));
        } else {
          // Fallback data for demo
          setStats(prev => ({
            ...prev,
            totalStudents: 247,
            activeStudents: 231
          }));
        }
      }, 1500);
    } catch (error) {
      console.error('Error fetching stats:', error);
      // Set demo data
      setStats(prev => ({
        ...prev,
        totalStudents: 247,
        activeStudents: 231
      }));
    } finally {
      setTimeout(() => setLoading(false), 1800);
    }
  };

  const statsCards = [
    {
      title: 'Total Students',
      value: animatedTotalStudents,
      actualValue: stats.totalStudents,
      change: `+${stats.recentRegistrations} this month`,
      changeType: 'increase' as const,
      icon: '👨‍🎓',
      bgGradient: 'from-blue-500 via-blue-600 to-indigo-600',
      lightBg: 'bg-blue-50',
      textColor: 'text-blue-600',
      description: 'Active enrollments across all branches',
      percentage: 85
    },
    {
      title: 'Active Students',
      value: animatedActiveStudents,
      actualValue: stats.activeStudents,
      change: `${((stats.activeStudents / stats.totalStudents) * 100).toFixed(1)}% of total`,
      changeType: 'increase' as const,
      icon: '✅',
      bgGradient: 'from-emerald-500 via-green-500 to-teal-600',
      lightBg: 'bg-emerald-50',
      textColor: 'text-emerald-600',
      description: 'Currently residing in hostel',
      percentage: 92
    },
    {
      title: 'Room Occupancy',
      value: `${animatedOccupiedRooms}/${stats.totalRooms}`,
      actualValue: stats.occupiedRooms,
      change: `${((stats.occupiedRooms / stats.totalRooms) * 100).toFixed(1)}% occupied`,
      changeType: 'increase' as const,
      icon: '🏠',
      bgGradient: 'from-purple-500 via-indigo-500 to-blue-600',
      lightBg: 'bg-purple-50',
      textColor: 'text-purple-600',
      description: 'Room allocation status',
      percentage: 78
    },
    {
      title: 'Pending Issues',
      value: animatedComplaints,
      actualValue: stats.pendingComplaints,
      change: '-3 from last week',
      changeType: 'decrease' as const,
      icon: '⚠️',
      bgGradient: 'from-orange-500 via-red-500 to-pink-600',
      lightBg: 'bg-orange-50',
      textColor: 'text-orange-600',
      description: 'Requires immediate attention',
      percentage: 15
    }
  ];

  const quickActions = [
    { 
      title: 'Student Management', 
      href: '/admin/students', 
      icon: '👥', 
      gradient: 'from-blue-500 via-cyan-500 to-teal-600', 
      description: 'View & manage students',
      particles: '✨'
    },
    { 
      title: 'Add New Student', 
      href: '/admin/students/create', 
      icon: '➕', 
      gradient: 'from-emerald-500 via-green-500 to-teal-600', 
      description: 'Register new admission',
      particles: '🌟'
    },
    { 
      title: 'Room Management', 
      href: '/admin/rooms', 
      icon: '🏠', 
      gradient: 'from-purple-500 via-indigo-500 to-blue-600', 
      description: 'Allocate & monitor rooms',
      particles: '💫'
    },
    { 
      title: 'Analytics & Reports', 
      href: '/admin/reports', 
      icon: '📊', 
      gradient: 'from-orange-500 via-pink-500 to-red-600', 
      description: 'Generate detailed reports',
      particles: '⭐'
    }
  ];

  const recentActivities = [
    {
      title: 'New student registration: Rahul Kumar (CSE)',
      time: '2 minutes ago',
      type: 'registration',
      color: 'bg-gradient-to-r from-emerald-500 to-green-600',
      icon: '👨‍🎓',
      priority: 'high'
    },
    {
      title: 'Room A-201 assigned to REG2025001',
      time: '15 minutes ago',
      type: 'allocation',
      color: 'bg-gradient-to-r from-blue-500 to-cyan-600',
      icon: '🏠',
      priority: 'medium'
    },
    {
      title: 'Maintenance complaint resolved: Block B plumbing',
      time: '1 hour ago',
      type: 'resolved',
      color: 'bg-gradient-to-r from-orange-500 to-red-600',
      icon: '🔧',
      priority: 'low'
    },
    {
      title: 'Monthly occupancy report generated',
      time: '3 hours ago',
      type: 'report',
      color: 'bg-gradient-to-r from-purple-500 to-indigo-600',
      icon: '📈',
      priority: 'medium'
    },
    {
      title: 'Fee payment received: REG2025045',
      time: '5 hours ago',
      type: 'payment',
      color: 'bg-gradient-to-r from-teal-500 to-emerald-600',
      icon: '💰',
      priority: 'high'
    }
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>
        
        {/* Loading Animation */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative">
            {/* Outer Ring */}
            <div className="w-32 h-32 border-4 border-transparent bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-spin"></div>
            {/* Inner Ring */}
            <div className="absolute top-4 left-4 w-24 h-24 border-4 border-transparent bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full animate-spin reverse"></div>
            {/* Center Dot */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full animate-pulse"></div>
          </div>
          
          <div className="mt-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-2">Loading Dashboard</h3>
            <p className="text-gray-300 animate-pulse">Fetching latest hostel data...</p>
            
            {/* Progress Bar */}
            <div className="mt-6 w-64 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600 animate-pulse"></div>
            </div>
          </div>
        </div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 bg-white/20 rounded-full animate-float`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 p-8 space-y-8">
        {/* Enhanced Animated Header */}
        <div className={`transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50 relative overflow-hidden">
            {/* Header Background Animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-emerald-500/5 animate-gradient-x"></div>
            
            <div className="relative flex items-center justify-between">
              <div className="space-y-2">
                <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-800 via-blue-600 to-purple-600 bg-clip-text text-transparent animate-gradient-x">
                  Admin Dashboard
                </h1>
                <p className="text-xl text-gray-600 animate-fade-in-up delay-500">
                  Welcome back! Here's your hostel management overview
                </p>
                <div className="flex items-center space-x-4 mt-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-500 font-medium">System Online</span>
                  </div>
                  <div className="w-px h-4 bg-gray-300"></div>
                  <div className="text-sm text-gray-500">
                    Last sync: {new Date().toLocaleTimeString()}
                  </div>
                </div>
              </div>
              
              <div className="hidden lg:flex items-center space-x-6">
                <div className="text-right space-y-1">
                  <p className="text-sm text-gray-500">Current Time</p>
                  <p className="font-bold text-gray-700 text-lg">{new Date().toLocaleTimeString()}</p>
                </div>
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 via-purple-500 to-emerald-500 rounded-3xl flex items-center justify-center shadow-lg transform animate-bounce-slow">
                  <span className="text-white text-3xl animate-pulse">🏛️</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Animated Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => (
            <div
              key={index}
              className={`transform transition-all duration-1000 delay-${300 + index * 100} ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            >
              <div className="group bg-white/90 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-3 hover:rotate-1 relative overflow-hidden">
                {/* Card Background Animation */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-10 transition-all duration-500`}></div>
                
                {/* Progress Circle Animation */}
                <div className="absolute top-4 right-4">
                  <div className="relative w-12 h-12">
                    <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-gray-200"
                        stroke="currentColor"
                        strokeWidth="3"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className={`${stat.textColor} transition-all duration-1000`}
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        fill="none"
                        strokeDasharray={`${stat.percentage}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg animate-pulse">{stat.icon}</span>
                    </div>
                  </div>
                </div>
                
                <div className="relative space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">{stat.title}</h3>
                    <div className="flex items-baseline space-x-2">
                      <p className="text-4xl font-black text-gray-800 animate-count-up">
                        {stat.value}
                      </p>
                      {stat.title === 'Total Students' && (
                        <span className="text-lg text-gray-500 animate-fade-in">students</span>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 leading-relaxed">{stat.description}</p>
                  
                  <div className="flex items-center justify-between pt-2">
                    <span className={`inline-flex items-center text-sm font-semibold ${
                      stat.changeType === 'increase' ? 'text-emerald-600' : 'text-orange-600'
                    }`}>
                      <span className="animate-bounce mr-1">
                        {stat.changeType === 'increase' ? '↗️' : '↘️'}
                      </span>
                      {stat.change}
                    </span>
                  </div>
                  
                  {/* Animated Progress Bar */}
                  <div className="pt-4">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${stat.bgGradient} rounded-full transition-all duration-2000 ease-out`}
                        style={{ width: `${stat.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Quick Actions with Advanced Animations */}
        <div className={`transform transition-all duration-1000 delay-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
            <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 px-8 py-8 relative overflow-hidden">
              {/* Header Background Animation */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
              
              <div className="relative flex items-center justify-between">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold text-white">Quick Actions</h2>
                  <p className="text-blue-200">Streamline your administrative workflow</p>
                </div>
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-3xl flex items-center justify-center shadow-lg transform animate-float">
                  <span className="text-white text-3xl animate-spin-slow">⚡</span>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    href={action.href}
                    className="group block transform transition-all duration-500 hover:scale-105"
                  >
                    <div className={`relative bg-gradient-to-br ${action.gradient} p-8 rounded-3xl text-white shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden`}>
                      {/* Particle Animation */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                        {[...Array(8)].map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-1 h-1 bg-white rounded-full animate-float"
                            style={{
                              left: `${Math.random() * 100}%`,
                              top: `${Math.random() * 100}%`,
                              animationDelay: `${Math.random() * 2}s`
                            }}
                          ></div>
                        ))}
                      </div>
                      
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                          <div className="text-5xl group-hover:scale-125 transition-transform duration-500 animate-bounce-subtle">
                            {action.icon}
                          </div>
                          <div className="text-2xl opacity-50 group-hover:opacity-100 group-hover:animate-spin-slow transition-all duration-500">
                            {action.particles}
                          </div>
                        </div>
                        
                        <h3 className="font-bold text-xl mb-3 group-hover:text-yellow-200 transition-colors duration-300">
                          {action.title}
                        </h3>
                        <p className="text-white/80 text-sm group-hover:text-white transition-colors duration-300">
                          {action.description}
                        </p>
                        
                        <div className="mt-6 flex items-center justify-between">
                          <div className="w-8 h-1 bg-white/30 rounded-full group-hover:bg-white/60 transition-all duration-300"></div>
                          <div className="transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300">
                            <span className="text-2xl">→</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Recent Activity with Advanced Animations */}
        <div className={`transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50">
            <div className="px-8 py-6 border-b border-gray-100/50">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h2 className="text-3xl font-bold text-gray-800">Recent Activity</h2>
                  <p className="text-gray-600">Live updates from your hostel management system</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-500 font-semibold">Live Feed</span>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center animate-float">
                    <span className="text-white text-lg">📡</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className={`group flex items-center space-x-4 p-6 rounded-2xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 transition-all duration-500 transform hover:scale-[1.02] opacity-0 animate-slide-in-up`}
                    style={{ animationDelay: `${index * 200}ms`, animationFillMode: 'forwards' }}
                  >
                    <div className="relative">
                      <div className={`${activity.color} p-4 rounded-2xl flex-shrink-0 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                        <span className="text-white text-xl group-hover:animate-bounce">{activity.icon}</span>
                      </div>
                      
                      {/* Priority Indicator */}
                      <div className={`absolute -top-2 -right-2 w-4 h-4 rounded-full ${
                        activity.priority === 'high' ? 'bg-red-500 animate-pulse' :
                        activity.priority === 'medium' ? 'bg-yellow-500' : 'bg-gray-400'
                      } border-2 border-white`}></div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-800 font-semibold group-hover:text-blue-600 transition-colors duration-300">
                        {activity.title}
                      </p>
                      <div className="flex items-center mt-2 space-x-4">
                        <span className="text-sm text-gray-500 flex items-center">
                          <span className="w-2 h-2 bg-gray-400 rounded-full mr-2 group-hover:animate-pulse"></span>
                          {activity.time}
                        </span>
                        <span className={`px-3 py-1 text-xs font-bold rounded-full transition-all duration-300 ${
                          activity.type === 'registration' ? 'bg-emerald-100 text-emerald-700 group-hover:bg-emerald-200' :
                          activity.type === 'allocation' ? 'bg-blue-100 text-blue-700 group-hover:bg-blue-200' :
                          activity.type === 'resolved' ? 'bg-orange-100 text-orange-700 group-hover:bg-orange-200' :
                          activity.type === 'report' ? 'bg-purple-100 text-purple-700 group-hover:bg-purple-200' :
                          'bg-teal-100 text-teal-700 group-hover:bg-teal-200'
                        }`}>
                          {activity.type.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                      <button className="p-3 text-gray-400 hover:text-blue-600 rounded-2xl hover:bg-blue-50 transition-all duration-300">
                        <span className="text-xl">→</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 text-center">
                <button className="group bg-gradient-to-r from-gray-100 via-blue-50 to-purple-50 hover:from-blue-100 hover:via-purple-100 hover:to-pink-100 text-gray-700 hover:text-blue-700 px-8 py-4 rounded-2xl font-bold transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  <span className="flex items-center space-x-2">
                    <span>View All Activities</span>
                    <span className="transform transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for Additional Animations */}
      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-2px) scale(1.05); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes slide-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes count-up {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-gradient-x { animation: gradient-x 15s ease infinite; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
        .animate-bounce-subtle { animation: bounce-subtle 2s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 3s linear infinite; }
        .animate-slide-in-up { animation: slide-in-up 0.6s ease-out; }
        .animate-count-up { animation: count-up 0.8s ease-out; }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out; }
        .reverse { animation-direction: reverse; }
      `}</style>
    </div>
  );
}
