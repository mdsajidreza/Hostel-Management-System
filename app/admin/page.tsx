"use client";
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
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    fetchStats();
    setIsLoaded(true);
    
    // Update time every second
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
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
      gradient: 'from-blue-500 to-cyan-400',
      chartColor: '#3B82F6'
    },
    {
      title: 'Active Students',
      value: animatedActiveStudents,
      actualValue: stats.activeStudents,
      change: `${((stats.activeStudents / stats.totalStudents) * 100).toFixed(1)}% of total`,
      changeType: 'increase' as const,
      icon: '✅',
      gradient: 'from-green-500 to-emerald-400',
      chartColor: '#10B981'
    },
    {
      title: 'Room Occupancy',
      value: `${animatedOccupiedRooms}/${stats.totalRooms}`,
      actualValue: stats.occupiedRooms,
      change: `${((stats.occupiedRooms / stats.totalRooms) * 100).toFixed(1)}% occupied`,
      changeType: 'increase' as const,
      icon: '🏠',
      gradient: 'from-purple-500 to-indigo-400',
      chartColor: '#8B5CF6'
    },
    {
      title: 'Pending Issues',
      value: animatedComplaints,
      actualValue: stats.pendingComplaints,
      change: '-3 from last week',
      changeType: 'decrease' as const,
      icon: '⚠️',
      gradient: 'from-orange-500 to-amber-400',
      chartColor: '#F59E0B'
    }
  ];

  const quickActions = [
    { title: 'View All Students', href: '/admin/students', icon: '👥', gradient: 'from-blue-500 to-cyan-400' },
    { title: 'Add New Student', href: '/admin/students/create', icon: '➕', gradient: 'from-green-500 to-emerald-400' },
    { title: 'Manage Rooms', href: '/admin/rooms', icon: '🏠', gradient: 'from-purple-500 to-indigo-400' },
    { title: 'Generate Report', href: '/admin/reports', icon: '📊', gradient: 'from-orange-500 to-amber-400' }
  ];

  const recentActivities = [
    { 
      action: 'New student registration: Md Sajid Reza (CSE)', 
      time: '2 minutes ago', 
      type: 'success',
      icon: '📝',
      priority: 'high'
    },
    { 
      action: 'Room A-201 assigned to student ID: 22105135017', 
      time: '15 minutes ago', 
      type: 'info',
      icon: '🏠',
      priority: 'medium'
    },
    { 
      action: 'Complaint resolved: Broken tap in Block B', 
      time: '1 hour ago', 
      type: 'success',
      icon: '🔧',
      priority: 'low'
    },
    { 
      action: 'Monthly hostel report generated', 
      time: '3 hours ago', 
      type: 'info',
      icon: '📊',
      priority: 'medium'
    },
    { 
      action: 'System backup completed successfully', 
      time: '5 hours ago', 
      type: 'success',
      icon: '💾',
      priority: 'low'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 rounded-3xl">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-amber-300 border-t-amber-600 rounded-full animate-spin mx-auto mb-6"></div>
            <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-orange-400 rounded-full animate-spin mx-auto" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Loading Analytics</h3>
          <p className="text-amber-200">Fetching real-time hostel data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
      {/* Premium Header */}
      <div className="mb-12 text-center animate-fade-in-up">
        <div className="inline-flex items-center bg-gradient-to-r from-amber-400/20 to-orange-300/20 backdrop-blur-xl border border-amber-400/30 rounded-full px-6 py-2 mb-6">
          <span className="text-amber-300 font-medium tracking-wider text-sm uppercase">⚡ Real-time Analytics</span>
        </div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-amber-200 to-white bg-clip-text text-transparent mb-4">
          Admin Dashboard
        </h1>
        <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
          Manage your hostel operations with advanced analytics and real-time insights
        </p>
        <div className="mt-6 text-amber-200 font-mono text-lg">
          {currentTime.toLocaleString()}
        </div>
      </div>

      {/* Premium Stats Cards with Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {statsCards.map((stat, index) => (
          <div 
            key={index} 
            className="group relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-700 hover:scale-105 hover:shadow-2xl animate-fade-in-up overflow-hidden"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Animated Background */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700">
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} rounded-3xl`}></div>
            </div>

            {/* Floating Particles */}
            <div className="absolute top-4 right-4 w-2 h-2 bg-white/30 rounded-full animate-float-particle"></div>
            <div className="absolute bottom-6 left-6 w-1 h-1 bg-white/20 rounded-full animate-float-particle" style={{ animationDelay: '1s' }}></div>
            
            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className={`text-4xl p-4 bg-gradient-to-r ${stat.gradient} rounded-2xl shadow-2xl group-hover:scale-110 transition-all duration-500`}>
                  <span className="drop-shadow-lg">{stat.icon}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-white/70 uppercase tracking-wider">{stat.title}</p>
                  <p className="text-4xl font-black text-white mt-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.value}
                  </p>
                </div>
              </div>
              
              {/* Mini Chart Visualization */}
              <div className="mb-4 h-12 flex items-end space-x-1">
                {[...Array(12)].map((_, i) => (
                  <div 
                    key={i}
                    className={`flex-1 bg-gradient-to-t ${stat.gradient} rounded-t opacity-60 group-hover:opacity-100 transition-all duration-500 animate-chart-bar`}
                    style={{ 
                      height: `${Math.random() * 100}%`,
                      animationDelay: `${i * 100}ms`
                    }}
                  ></div>
                ))}
              </div>
              
              {/* Change Indicator */}
              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center text-sm font-bold px-3 py-1 rounded-full ${
                  stat.changeType === 'increase' 
                    ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                }`}>
                  {stat.changeType === 'increase' ? '📈' : '📊'} {stat.change}
                </span>
                <div className="text-xs text-white/50 font-medium">LIVE</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Premium Quick Actions */}
        <div className="lg:col-span-2">
          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <div className="px-8 py-6 border-b border-white/20">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <span className="mr-3">⚡</span>
                Quick Actions
                <div className="ml-auto w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </h2>
            </div>
            
            <div className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    href={action.href}
                    className={`group relative overflow-hidden bg-gradient-to-r ${action.gradient} p-8 rounded-3xl text-white font-bold text-center transition-all duration-500 hover:scale-110 hover:shadow-2xl block animate-fade-in-up`}
                    style={{ animationDelay: `${700 + index * 100}ms` }}
                  >
                    <div className="relative z-10">
                      <div className="text-4xl mb-4 group-hover:scale-125 transition-all duration-500">{action.icon}</div>
                      <div className="text-sm leading-tight font-semibold">{action.title}</div>
                    </div>
                    
                    {/* Hover Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                    
                    {/* Corner Glow */}
                    <div className="absolute -top-2 -right-2 w-4 h-4 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Premium Performance Chart */}
          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl mt-8 animate-fade-in-up" style={{ animationDelay: '800ms' }}>
            <div className="px-8 py-6 border-b border-white/20">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <span className="mr-3">📊</span>
                Performance Analytics
                <div className="ml-auto flex space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>
              </h2>
            </div>
            
            <div className="p-8">
              <div className="grid grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">98.5%</div>
                  <div className="text-sm text-white/70">System Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">4.8s</div>
                  <div className="text-sm text-white/70">Avg Response</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">1.2k</div>
                  <div className="text-sm text-white/70">Daily Actions</div>
                </div>
              </div>
              
              {/* Advanced Chart Placeholder */}
              <div className="h-32 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl flex items-end justify-center space-x-2 p-4">
                {[...Array(20)].map((_, i) => (
                  <div 
                    key={i}
                    className="flex-1 bg-gradient-to-t from-blue-400 to-purple-400 rounded-t animate-chart-wave"
                    style={{ 
                      height: `${20 + Math.sin(i * 0.3) * 40}%`,
                      animationDelay: `${i * 50}ms`
                    }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Premium Activity Feed */}
        <div className="lg:col-span-1">
          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl animate-fade-in-up" style={{ animationDelay: '1000ms' }}>
            <div className="px-6 py-4 border-b border-white/20">
              <h2 className="text-xl font-bold text-white flex items-center">
                <span className="mr-3">📈</span>
                Live Activity Feed
                <div className="ml-auto">
                  <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                </div>
              </h2>
            </div>
            
            <div className="p-6">
              <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
                {recentActivities.map((activity, index) => (
                  <div 
                    key={index} 
                    className="group relative p-4 bg-white/5 backdrop-blur-sm rounded-2xl hover:bg-white/10 transition-all duration-500 border border-white/10 hover:border-white/20 animate-slide-in-right"
                    style={{ animationDelay: `${1100 + index * 100}ms` }}
                  >
                    {/* Priority Indicator */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl ${
                      activity.priority === 'high' ? 'bg-red-500' :
                      activity.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="text-2xl group-hover:scale-125 transition-transform duration-300">
                        {activity.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white font-medium leading-relaxed group-hover:text-amber-200 transition-colors duration-300">
                          {activity.action}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-xs text-white/60">{activity.time}</p>
                          <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                            activity.type === 'success' ? 'bg-green-500/20 text-green-300' :
                            activity.type === 'info' ? 'bg-blue-500/20 text-blue-300' : 'bg-gray-500/20 text-gray-300'
                          }`}>
                            {activity.type.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-6 text-sm text-amber-300 hover:text-amber-200 font-semibold transition-all duration-300 group py-3 bg-white/5 rounded-xl hover:bg-white/10">
                <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block">
                  View all activities →
                </span>
              </button>
            </div>
          </div>

          {/* System Status Widget */}
          <div className="bg-gradient-to-br from-green-500/90 to-emerald-600/90 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl text-white mt-8 animate-fade-in-up" style={{ animationDelay: '1200ms' }}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold">System Status</h3>
                  <p className="text-green-100 text-sm">All systems operational</p>
                </div>
                <div className="text-3xl animate-bounce-slow">💚</div>
              </div>
              
              <div className="space-y-3">
                {[
                  { name: 'Database', status: 'Healthy', percentage: 99 },
                  { name: 'API Services', status: 'Online', percentage: 100 },
                  { name: 'Storage', status: 'Available', percentage: 87 }
                ].map((service, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{service.name}</span>
                      <span>{service.status}</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div 
                        className="bg-white h-2 rounded-full transition-all duration-1000 animate-progress-bar"
                        style={{ 
                          width: `${service.percentage}%`,
                          animationDelay: `${index * 200}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Premium CSS Animations */}
      <style jsx>{`
        @keyframes float-particle {
          0%, 100% { transform: translateY(0px) opacity(0.3); }
          50% { transform: translateY(-10px) opacity(1); }
        }
        
        @keyframes chart-bar {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        
        @keyframes chart-wave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.2); }
        }
        
        @keyframes progress-bar {
          from { width: 0%; }
          to { width: var(--target-width); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .animate-float-particle { animation: float-particle 3s ease-in-out infinite; }
        .animate-chart-bar { animation: chart-bar 1s ease-out forwards; }
        .animate-chart-wave { animation: chart-wave 2s ease-in-out infinite; }
        .animate-progress-bar { animation: progress-bar 2s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-slide-in-right { animation: slide-in-right 0.6s ease-out forwards; }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 2px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(251, 191, 36, 0.5);
          border-radius: 2px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(251, 191, 36, 0.8);
        }
      `}</style>
    </div>
  );
}
