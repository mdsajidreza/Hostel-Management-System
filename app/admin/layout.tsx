"use client"
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface AdminUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  userType: string;
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();

      if (response.ok && data.user.userType === 'admin') {
        setUser(data.user);
      } else {
        router.push('/dashboard');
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-600">
      {/* Admin Header */}
      <nav className="bg-gray-600 shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <h1 className="text-red-100 text-2xl font-bold ">
                  🛡️ Admin Portal
                </h1>
              </div>
              <div className="hidden md:block">
                <span className="text-red-200">|</span>
                <span className="ml-3 text-lg font-medium text-red-100">
                  GEC Vaishali Management
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="flex flex-col text-right">
                  <span className="text-sm font-medium ">
                    {user?.firstName} {user?.lastName}
                  </span>
                  <span className="text-xs text-red-200">Administrator</span>
                </div>
                <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-red-600 font-bold">
                  {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                </div>
                <button
                  onClick={handleLogout}
                  className=" hover:bg-red-800  px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Admin Sidebar */}
      <div className="flex">
        <div className="w-64  min-h-screen">
          <div className="p-4">
            <nav className="space-y-2">
              <Link
                href="/admin"
                className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover: rounded-lg transition-colors"
              >
                <span className="mr-3">📊</span>
                Dashboard
              </Link>
              <Link
                href="/admin/students"
                className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover: rounded-lg transition-colors"
              >
                <span className="mr-3">👨‍🎓</span>
                Students
              </Link>
              <Link
                href="/admin/rooms"
                className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover: rounded-lg transition-colors"
              >
                <span className="mr-3">🏠</span>
                Rooms
              </Link>
              <Link
                href="/admin/complaints"
                className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover: rounded-lg transition-colors"
              >
                <span className="mr-3">⚠️</span>
                Complaints
              </Link>
              <Link
                href="/admin/reports"
                className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover: rounded-lg transition-colors"
              >
                <span className="mr-3">📄</span>
                Reports
              </Link>
              <Link
                href="/dashboard"
                className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover: rounded-lg transition-colors"
              >
                <span className="mr-3">🔙</span>
                Back to User Dashboard
              </Link>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
