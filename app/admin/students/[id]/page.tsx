"use client"
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Student {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  registrationNumber: string;
  phone: string;
  branch: string;
  yearOfStudy: number;
  roomPreference: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function StudentDetailPage({ params }: { params: { id: string } }) {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchStudent();
  }, [params.id]);

  const fetchStudent = async () => {
    try {
      const response = await fetch(`/api/admin/students/${params.id}`);
      const data = await response.json();

      if (response.ok) {
        setStudent(data.data);
      } else {
        alert('Student not found');
        router.push('/admin/students');
      }
    } catch (error) {
      console.error('Error fetching student:', error);
      alert('Error loading student details');
      router.push('/admin/students');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!student) return;
    
    if (!confirm(`Are you sure you want to delete ${student.firstName} ${student.lastName}? This action cannot be undone.`)) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/students/${params.id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        alert('Student deleted successfully');
        router.push('/admin/students');
      } else {
        alert('Error deleting student');
      }
    } catch (error) {
      console.error('Error deleting student:', error);
      alert('Error deleting student');
    }
  };

  const getBranchName = (branch: string) => {
    const branches = {
      'cse': 'Computer Science & Engineering',
      'ece': 'Electronics & Communication',  
      'ee': 'Electrical Engineering',
      'me': 'Mechanical Engineering',
      'ce': 'Civil Engineering',
      'iot': 'Internet of Things'
    };
    return branches[branch as keyof typeof branches] || branch;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Student not found</p>
        <Link href="/admin/students" className="text-blue-600 hover:underline mt-4 inline-block">
          ← Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex justify-between items-start">
        <div>
          <div className="flex items-center space-x-4 mb-2">
            <Link 
              href="/admin/students"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              ← Back to Students
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            {student.firstName} {student.lastName}
          </h1>
          <p className="mt-1 text-gray-600">Student ID: {student.registrationNumber}</p>
        </div>
        <div className="flex space-x-3">
          <Link
            href={`/admin/students/${student._id}/edit`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center"
          >
            <span className="mr-2">✏️</span>
            Edit Student
          </Link>
          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center"
          >
            <span className="mr-2">🗑️</span>
            Delete Student
          </button>
        </div>
      </div>

      {/* Student Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white shadow-sm rounded-xl border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-500">First Name</label>
                  <p className="text-gray-900 font-medium mt-1">{student.firstName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Last Name</label>
                  <p className="text-gray-900 font-medium mt-1">{student.lastName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Email Address</label>
                  <p className="text-gray-900 font-medium mt-1">{student.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Phone Number</label>
                  <p className="text-gray-900 font-medium mt-1">{student.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div className="bg-white shadow-sm rounded-xl border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Academic Information</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-500">Registration Number</label>
                  <p className="text-gray-900 font-medium mt-1">{student.registrationNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Branch</label>
                  <p className="text-gray-900 font-medium mt-1">{getBranchName(student.branch)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Year of Study</label>
                  <p className="text-gray-900 font-medium mt-1">Year {student.yearOfStudy}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Room Preference</label>
                  <p className="text-gray-900 font-medium mt-1 capitalize">{student.roomPreference} Room</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity (Mock Data) */}
          <div className="bg-white shadow-sm rounded-xl border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">Profile updated successfully</p>
                    <p className="text-xs text-gray-500">2 days ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">Mess fees payment completed</p>
                    <p className="text-xs text-gray-500">1 week ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">Complaint raised for room maintenance</p>
                    <p className="text-xs text-gray-500">2 weeks ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status Card */}
          <div className="bg-white shadow-sm rounded-xl border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Status</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Account Status</label>
                  <div className="mt-1">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      student.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {student.isActive ? '✅ Active' : '❌ Inactive'}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Registration Date</label>
                  <p className="text-gray-900 mt-1">{new Date(student.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Last Updated</label>
                  <p className="text-gray-900 mt-1">{new Date(student.updatedAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white shadow-sm rounded-xl border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <Link
                  href={`/admin/students/${student._id}/edit`}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-center block transition-colors"
                >
                  Edit Student
                </Link>
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-colors">
                  Send Message
                </button>
                <button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-lg transition-colors">
                  View Complaints
                </button>
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition-colors">
                  Generate Report
                </button>
              </div>
            </div>
          </div>

          {/* Statistics (Mock Data) */}
          <div className="bg-white shadow-sm rounded-xl border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Statistics</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Complaints Raised</span>
                  <span className="text-sm font-medium text-gray-900">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Complaints Resolved</span>
                  <span className="text-sm font-medium text-gray-900">2</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Mess Payment Status</span>
                  <span className="text-sm font-medium text-green-600">Paid</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Room Status</span>
                  <span className="text-sm font-medium text-blue-600">Allocated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
