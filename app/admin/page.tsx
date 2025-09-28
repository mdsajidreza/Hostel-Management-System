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

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/students');
      const data = await response.json();
      
      if (response.ok) {
        setStats(prev => ({
          ...prev,
          totalStudents: data.pagination.total,
          activeStudents: data.data.filter((student: any) => student.isActive).length
        }));
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statsCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      change: `+${stats.recentRegistrations} this month`,
      changeType: 'increase' as const,
      icon: '👨‍🎓',
      color: 'bg-blue-500'
    },
    {
      title: 'Active Students',
      value: stats.activeStudents,
      change: `${((stats.activeStudents / stats.totalStudents) * 100).toFixed(1)}% of total`,
      changeType: 'increase' as const,
      icon: '✅',
      color: 'bg-green-500'
    },
    {
      title: 'Room Occupancy',
      value: `${stats.occupiedRooms}/${stats.totalRooms}`,
      change: `${((stats.occupiedRooms / stats.totalRooms) * 100).toFixed(1)}% occupied`,
      changeType: 'increase' as const,
      icon: '🏠',
      color: 'bg-purple-500'
    },
    {
      title: 'Pending Complaints',
      value: stats.pendingComplaints,
      change: '-3 from last week',
      changeType: 'decrease' as const,
      icon: '⚠️',
      color: 'bg-orange-500'
    }
  ];

  const quickActions = [
    { title: 'View All Students', href: '/admin/students', icon: '👥', color: 'bg-blue-500' },
    { title: 'Add New Student', href: '/admin/students/create', icon: '➕', color: 'bg-green-500' },
    { title: 'Manage Rooms', href: '/admin/rooms', icon: '🏠', color: 'bg-purple-500' },
    { title: 'Generate Report', href: '/admin/reports', icon: '📊', color: 'bg-orange-500' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-1 text-gray-600">Manage your hostel operations efficiently</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((stat, index) => (
          <div key={index} className="bg-white overflow-hidden shadow-sm rounded-xl border border-gray-100 hover:shadow-md transition-shadow duration-200">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <span className="text-white text-2xl">{stat.icon}</span>
                </div>
              </div>
              <div className="mt-4">
                <span className={`inline-flex items-center text-sm ${
                  stat.changeType === 'increase' ? 'text-green-600' : 'text-orange-600'
                }`}>
                  {stat.changeType === 'increase' ? '↗️' : '↘️'} {stat.change}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    
      {/* Quick Actions */}
      <div className="bg-white shadow-sm rounded-xl border border-gray-100 mb-8">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                href={action.href}
                className={`${action.color} hover:opacity-90 text-white p-6 rounded-lg text-center transition-all duration-200 transform hover:scale-105 block`}
              >
                <div className="text-3xl mb-3">{action.icon}</div>
                <div className="text-sm font-medium">{action.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow-sm rounded-xl border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">New student registration: John Doe (CSE)</p>
                <p className="text-xs text-gray-500">2 minutes ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">Room A-201 assigned to student ID: REG2025001</p>
                <p className="text-xs text-gray-500">15 minutes ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">Complaint resolved: Broken tap in Block B</p>
                <p className="text-xs text-gray-500">1 hour ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">Monthly hostel report generated</p>
                <p className="text-xs text-gray-500">3 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
