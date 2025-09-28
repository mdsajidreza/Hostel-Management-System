"use client"
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  userType: string;
  registrationNumber?: string;
  employeeId?: string;
  branch?: string;
  yearOfStudy?: number;
  department?: string;
  phone?: string;
  roomPreference?: string;
  isActive?: boolean;
}

interface StatsCard {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
      } else {
        router.push('/auth');
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      router.push('/auth');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  // Mock data - you can replace this with real API calls
  const getStatsData = (): StatsCard[] => {
    if (user?.userType === 'student') {
      return [
        {
          title: 'Room Status',
          value: 'Allocated',
          change: 'Block A-201',
          changeType: 'increase',
          icon: '🏠'
        },
        {
          title: 'Mess Fees',
          value: '₹2,500',
          change: 'Due: 15 Oct',
          changeType: 'decrease',
          icon: '🍽️'
        },
        {
          title: 'Complaints',
          value: '2',
          change: '1 Resolved',
          changeType: 'increase',
          icon: '⚠️'
        },
        {
          title: 'Attendance',
          value: '95%',
          change: 'This Month',
          changeType: 'increase',
          icon: '📊'
        }
      ];
    } else if (user?.userType === 'admin') {
      return [
        {
          title: 'Total Students',
          value: '420',
          change: '+12 this month',
          changeType: 'increase',
          icon: '👥'
        },
        {
          title: 'Available Rooms',
          value: '25',
          change: 'Out of 150',
          changeType: 'decrease',
          icon: '🏠'
        },
        {
          title: 'Pending Complaints',
          value: '8',
          change: '-3 from last week',
          changeType: 'increase',
          icon: '⚠️'
        },
        {
          title: 'Revenue',
          value: '₹2.4L',
          change: '+8.5% from last month',
          changeType: 'increase',
          icon: '💰'
        }
      ];
    } else {
      return [
        {
          title: 'My Duties',
          value: '5',
          change: 'Today',
          changeType: 'increase',
          icon: '📋'
        },
        {
          title: 'Notifications',
          value: '12',
          change: '3 urgent',
          changeType: 'decrease',
          icon: '🔔'
        },
        {
          title: 'Reports',
          value: '3',
          change: 'Pending',
          changeType: 'increase',
          icon: '📄'
        },
        {
          title: 'Students',
          value: '85',
          change: 'Under supervision',
          changeType: 'increase',
          icon: '👨‍🎓'
        }
      ];
    }
  };

  const getQuickActions = () => {
    if (user?.userType === 'student') {
      return [
        { title: 'Pay Mess Fees', icon: '💳', color: 'bg-blue-500' },
        { title: 'Raise Complaint', icon: '🔧', color: 'bg-orange-500' },
        { title: 'Book Visitor', icon: '👥', color: 'bg-green-500' },
        { title: 'View Notices', icon: '📢', color: 'bg-purple-500' }
      ];
    } else if (user?.userType === 'admin') {
      return [
        { title: 'Add New Student', icon: '➕', color: 'bg-blue-500' },
        { title: 'Room Management', icon: '🏠', color: 'bg-green-500' },
        { title: 'Generate Reports', icon: '📊', color: 'bg-purple-500' },
        { title: 'Send Notifications', icon: '📢', color: 'bg-orange-500' }
      ];
    } else {
      return [
        { title: 'Daily Rounds', icon: '🚶', color: 'bg-blue-500' },
        { title: 'Check Complaints', icon: '🔧', color: 'bg-orange-500' },
        { title: 'Update Status', icon: '📝', color: 'bg-green-500' },
        { title: 'Emergency Alert', icon: '🚨', color: 'bg-red-500' }
      ];
    }
  };

  const getRecentActivities = () => {
    if (user?.userType === 'student') {
      return [
        { action: 'Mess fees payment successful', time: '2 hours ago', type: 'success' },
        { action: 'Complaint #12345 resolved', time: '1 day ago', type: 'info' },
        { action: 'Visitor request approved', time: '2 days ago', type: 'success' },
        { action: 'Room cleaning scheduled', time: '3 days ago', type: 'warning' }
      ];
    } else {
      return [
        { action: 'New student registration', time: '30 mins ago', type: 'success' },
        { action: 'Complaint assigned to maintenance', time: '1 hour ago', type: 'info' },
        { action: 'Monthly report generated', time: '3 hours ago', type: 'success' },
        { action: 'System backup completed', time: '1 day ago', type: 'info' }
      ];
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const statsData = getStatsData();
  const quickActions = getQuickActions();
  const recentActivities = getRecentActivities();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <nav className="bg-white shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  GEC Vaishali
                </h1>
              </div>
              <div className="hidden md:block">
                <span className="text-gray-500">|</span>
                <span className="ml-3 text-lg font-medium text-gray-700">
                  {user?.userType === 'student' ? 'Student Portal' : 
                   user?.userType === 'admin' ? 'Admin Dashboard' :
                   user?.userType === 'warden' ? 'Warden Panel' : 'Mess Manager'}
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Notification Bell */}
              <button className="relative p-2 text-gray-400 hover:text-gray-500">
                <span className="text-xl">🔔</span>
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">3</span>
              </button>
              
              {/* User Menu */}
              <div className="flex items-center space-x-3">
                <div className="flex flex-col text-right">
                  <span className="text-sm font-medium text-gray-900">
                    {user?.firstName} {user?.lastName}
                  </span>
                  <span className="text-xs text-gray-500 capitalize">{user?.userType}</span>
                </div>
                <div className=" h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-black px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Welcome back, {user?.firstName}! 👋
            </h2>
            <p className="mt-1 text-gray-600">
              Here's what's happening with your hostel activities today.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((stat, index) => (
              <div key={index} className="bg-white overflow-hidden shadow-sm rounded-xl border border-gray-100 hover:shadow-md transition-shadow duration-200">
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    </div>
                    <div className="text-3xl">{stat.icon}</div>
                  </div>
                  <div className="mt-4">
                    <span className={`inline-flex items-center text-sm ${
                      stat.changeType === 'increase' ? 'text-green-600' : 'text-orange-600'
                    }`}>
                      {stat.changeType === 'increase' ? '↗️' : '📅'} {stat.change}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* User Information Card */}
            <div className="lg:col-span-2">
              <div className="bg-white shadow-sm rounded-xl border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900">Profile Information</h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Personal Details</h4>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm text-gray-600">Full Name</label>
                          <p className="text-gray-900 font-medium">{user?.firstName} {user?.lastName}</p>
                        </div>
                        <div>
                          <label className="text-sm text-gray-600">Email Address</label>
                          <p className="text-gray-900 font-medium">{user?.email}</p>
                        </div>
                        <div>
                          <label className="text-sm text-gray-600">Phone Number</label>
                          <p className="text-gray-900 font-medium">{user?.phone || 'Not provided'}</p>
                        </div>
                        <div>
                          <label className="text-sm text-gray-600">User Type</label>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                            user?.userType === 'student' ? 'bg-blue-100 text-blue-800' :
                            user?.userType === 'admin' ? 'bg-purple-100 text-purple-800' :
                            user?.userType === 'warden' ? 'bg-green-100 text-green-800' :
                            'bg-orange-100 text-orange-800'
                          }`}>
                            {user?.userType}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                        {user?.userType === 'student' ? 'Academic Details' : 'Professional Details'}
                      </h4>
                      <div className="space-y-3">
                        {user?.userType === 'student' ? (
                          <>
                            <div>
                              <label className="text-sm text-gray-600">Registration Number</label>
                              <p className="text-gray-900 font-medium">{user?.registrationNumber}</p>
                            </div>
                            <div>
                              <label className="text-sm text-gray-600">Branch</label>
                              <p className="text-gray-900 font-medium capitalize">{user?.branch}</p>
                            </div>
                            <div>
                              <label className="text-sm text-gray-600">Year of Study</label>
                              <p className="text-gray-900 font-medium">{user?.yearOfStudy}</p>
                            </div>
                            <div>
                              <label className="text-sm text-gray-600">Room Preference</label>
                              <p className="text-gray-900 font-medium capitalize">{user?.roomPreference}</p>
                            </div>
                          </>
                        ) : (
                          <>
                            <div>
                              <label className="text-sm text-gray-600">Employee ID</label>
                              <p className="text-gray-900 font-medium">{user?.employeeId}</p>
                            </div>
                            <div>
                              <label className="text-sm text-gray-600">Department</label>
                              <p className="text-gray-900 font-medium">{user?.department}</p>
                            </div>
                            <div>
                              <label className="text-sm text-gray-600">Status</label>
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                user?.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }`}>
                                {user?.isActive ? 'Active' : 'Inactive'}
                              </span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className=" shadow-sm rounded-xl border border-gray-100 mt-6">
                <div className="px-6 py-4 border-b border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {quickActions.map((action, index) => (
                      <button
                        key={index}
                        className={`${action.color} hover:opacity-90 text-white p-4 rounded-lg text-center transition-all duration-200 transform hover:scale-105`}
                      >
                        <div className="text-2xl mb-2">{action.icon}</div>
                        <div className="text-sm font-medium">{action.title}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="lg:col-span-1">
              <div className="bg-white shadow-sm rounded-xl border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          activity.type === 'success' ? 'bg-green-500' :
                          activity.type === 'warning' ? 'bg-yellow-500' :
                          activity.type === 'info' ? 'bg-blue-500' : 'bg-gray-500'
                        }`}></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-900">{activity.action}</p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                    View all activities →
                  </button>
                </div>
              </div>

              {/* Weather Widget */}
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-sm rounded-xl mt-6">
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">Weather</h3>
                      <p className="text-blue-100 text-sm">Vaishali, Bihar</p>
                    </div>
                    <div className="text-3xl">☀️</div>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-bold">28°C</p>
                    <p className="text-blue-100 text-sm">Sunny, Clear Sky</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
