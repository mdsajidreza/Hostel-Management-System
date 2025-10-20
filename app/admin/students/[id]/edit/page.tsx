"use client";
import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { 
  UserIcon, 
  EnvelopeIcon, 
  PhoneIcon, 
  AcademicCapIcon, 
  HomeIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ArrowLeftIcon
} from "@heroicons/react/24/outline";

interface Student {
  id: string;
  regNo: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  branch: string;
  year: string;
  roomNo?: string;
  fatherName: string;
  motherName: string;
  address: string;
  guardianPhone: string;
  bloodGroup: string;
  medicalInfo?: string;
  isActive: boolean;
  admissionDate: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function EditStudentPage() {
  const router = useRouter();
  const params = useParams();
  const studentId = params.id as string;
  
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isDirty, setIsDirty] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");
  
  const formRef = useRef<HTMLFormElement>(null);
  const initialDataRef = useRef<Student | null>(null);

  // Load student data on mount
  useEffect(() => {
    fetchStudentData();
  }, [studentId]);

  // Check for unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const fetchStudentData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/students/${studentId}`);
      const data = await response.json();
      
      if (response.ok) {
        setStudent(data.data);
        initialDataRef.current = data.data;
      } else {
        setErrorMessage(data.message || "Failed to load student data");
      }
    } catch (error) {
      setErrorMessage("Error loading student data");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Enhanced form validation with real-time feedback
  const validateField = useCallback((name: string, value: string): string => {
    switch (name) {
      case 'name':
        if (!value || value.trim().length < 2) return "Name must be at least 2 characters";
        if (!/^[a-zA-Z\s]+$/.test(value.trim())) return "Name can only contain letters and spaces";
        return "";
      case 'email':
        if (!value) return "Email is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address";
        return "";
      case 'phone':
        if (!value) return "Phone number is required";
        if (!/^[0-9]{10}$/.test(value.replace(/\D/g, ''))) return "Phone number must be 10 digits";
        return "";
      case 'regNo':
        if (!value) return "Registration number is required";
        return "";
      case 'course':
        if (!value) return "Course is required";
        return "";
      case 'year':
        if (!value) return "Year is required";
        return "";
      case 'fatherName':
        if (!value || value.trim().length < 2) return "Father's name is required";
        if (!/^[a-zA-Z\s]+$/.test(value.trim())) return "Name can only contain letters and spaces";
        return "";
      case 'address':
        if (!value || value.trim().length < 10) return "Address must be at least 10 characters";
        return "";
      default:
        return "";
    }
  }, []);

  const validateForm = (formData: FormData): boolean => {
    const newErrors: FormErrors = {};
    
    // Validate all required fields
    const fieldsToValidate = ['name', 'email', 'phone', 'regNo', 'course', 'year', 'fatherName', 'address'];
    
    fieldsToValidate.forEach(field => {
      const value = formData.get(field) as string;
      const error = validateField(field, value);
      if (error) newErrors[field] = error;
    });

    // Validate guardian phone if provided
    const guardianPhone = formData.get("guardianPhone") as string;
    if (guardianPhone && !/^[0-9]{10}$/.test(guardianPhone.replace(/\D/g, ''))) {
      newErrors.guardianPhone = "Guardian phone must be 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle real-time field validation
  const handleFieldChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Clear previous error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
    
    // Real-time validation
    const error = validateField(name, value);
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    }
    
    // Mark form as dirty
    if (!isDirty) setIsDirty(true);
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    
    const formData = new FormData(e.currentTarget);
    
    if (!validateForm(formData)) {
      setErrorMessage("Please fix the errors below and try again");
      return;
    }

    setSaving(true);
    
    try {
      const updatedStudent = {
        id: studentId,
        regNo: formData.get("regNo") as string,
        name: (formData.get("name") as string).trim(),
        email: (formData.get("email") as string).toLowerCase().trim(),
        phone: (formData.get("phone") as string).replace(/\D/g, ''),
        course: formData.get("course") as string,
        branch: (formData.get("branch") as string).trim(),
        year: formData.get("year") as string,
        roomNo: (formData.get("roomNo") as string).trim() || null,
        fatherName: (formData.get("fatherName") as string).trim(),
        motherName: (formData.get("motherName") as string).trim(),
        address: (formData.get("address") as string).trim(),
        guardianPhone: (formData.get("guardianPhone") as string).replace(/\D/g, ''),
        bloodGroup: formData.get("bloodGroup") as string,
        medicalInfo: (formData.get("medicalInfo") as string).trim() || null,
        isActive: formData.get("isActive") === "on",
      };

      const response = await fetch(`/api/admin/students/${studentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedStudent),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage("Student updated successfully!");
        setIsDirty(false);
        setTimeout(() => {
          router.push("/admin/students");
        }, 2000);
      } else {
        setErrorMessage(data.message || "Failed to update student");
      }
    } catch (error) {
      setErrorMessage("An error occurred while updating the student");
      console.error("Error:", error);
    } finally {
      setSaving(false);
    }
  };

  // Reset form to initial state
  const handleReset = () => {
    if (formRef.current && initialDataRef.current) {
      formRef.current.reset();
      setErrors({});
      setIsDirty(false);
      setSuccessMessage("");
      setErrorMessage("");
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600 mx-auto"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <UserIcon className="w-8 h-8 text-blue-600 animate-pulse" />
            </div>
          </div>
          <h3 className="mt-4 text-lg font-semibold text-gray-900">Loading Student Data</h3>
          <p className="text-gray-600">Please wait while we fetch the information...</p>
        </div>
      </div>
    );
  }

  // Student not found state
  if (!student) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center max-w-md">
          <ExclamationCircleIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Student Not Found</h1>
          <p className="text-gray-600 mb-6">The requested student could not be found or may have been deleted.</p>
          <Link 
            href="/admin/students" 
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2" />
            Back to Students
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Header */}
        <div className="mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <UserIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Edit Student</h1>
                  <p className="text-gray-600 mt-1">Update student information for {student.name}</p>
                  <div className="flex items-center mt-2 space-x-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {student.regNo}
                    </span>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      student.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {student.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>
              
              <Link
                href="/admin/students"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                <ArrowLeftIcon className="w-4 h-4 mr-2" />
                Back to Students
              </Link>
            </div>
          </div>
        </div>

        {/* Status Messages */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-center">
              <CheckCircleIcon className="w-5 h-5 text-green-600 mr-2" />
              <div className="text-green-800 font-medium">{successMessage}</div>
            </div>
          </div>
        )}

        {errorMessage && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-center">
              <ExclamationCircleIcon className="w-5 h-5 text-red-600 mr-2" />
              <div className="text-red-800 font-medium">{errorMessage}</div>
            </div>
          </div>
        )}

        {/* Tabbed Form Layout */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {[
                { id: 'personal', name: 'Personal Information', icon: UserIcon },
                { id: 'academic', name: 'Academic Details', icon: AcademicCapIcon },
                { id: 'contact', name: 'Contact & Family', icon: PhoneIcon },
                { id: 'accommodation', name: 'Accommodation', icon: HomeIcon },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Form Content */}
          <form ref={formRef} onSubmit={handleSubmit} className="p-6">
            {/* Personal Information Tab */}
            {activeTab === 'personal' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Registration Number */}
                  <div>
                    <label htmlFor="regNo" className="block text-sm font-semibold text-gray-700 mb-2">
                      Registration Number *
                    </label>
                    <input
                      type="text"
                      id="regNo"
                      name="regNo"
                      defaultValue={student.regNo}
                      onChange={handleFieldChange}
                      className={`w-full px-4 py-3 border rounded-xl shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.regNo ? "border-red-300 bg-red-50" : "border-gray-300 focus:border-blue-500"
                      }`}
                      placeholder="Enter registration number"
                    />
                    {errors.regNo && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                        {errors.regNo}
                      </p>
                    )}
                  </div>

                  {/* Full Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      defaultValue={student.name}
                      onChange={handleFieldChange}
                      className={`w-full px-4 py-3 border rounded-xl shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.name ? "border-red-300 bg-red-50" : "border-gray-300 focus:border-blue-500"
                      }`}
                      placeholder="Enter full name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        defaultValue={student.email}
                        onChange={handleFieldChange}
                        className={`w-full px-4 py-3 pl-10 border rounded-xl shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                          errors.email ? "border-red-300 bg-red-50" : "border-gray-300 focus:border-blue-500"
                        }`}
                        placeholder="Enter email address"
                      />
                      <EnvelopeIcon className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
                    </div>
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        defaultValue={student.phone}
                        onChange={handleFieldChange}
                        className={`w-full px-4 py-3 pl-10 border rounded-xl shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                          errors.phone ? "border-red-300 bg-red-50" : "border-gray-300 focus:border-blue-500"
                        }`}
                        placeholder="Enter 10-digit phone number"
                      />
                      <PhoneIcon className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
                    </div>
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Blood Group */}
                  <div>
                    <label htmlFor="bloodGroup" className="block text-sm font-semibold text-gray-700 mb-2">
                      Blood Group
                    </label>
                    <select
                      id="bloodGroup"
                      name="bloodGroup"
                      defaultValue={student.bloodGroup}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Blood Group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>

                  {/* Active Status */}
                  <div className="flex items-center">
                    <div className="flex items-center h-5">
                      <input
                        type="checkbox"
                        id="isActive"
                        name="isActive"
                        defaultChecked={student.isActive}
                        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                    </div>
                    <div className="ml-3">
                      <label htmlFor="isActive" className="text-sm font-semibold text-gray-700">
                        Student Status
                      </label>
                      <p className="text-sm text-gray-500">Check if the student is currently active</p>
                    </div>
                  </div>
                </div>

                {/* Medical Information */}
                <div>
                  <label htmlFor="medicalInfo" className="block text-sm font-semibold text-gray-700 mb-2">
                    Medical Information
                  </label>
                  <textarea
                    id="medicalInfo"
                    name="medicalInfo"
                    rows={4}
                    defaultValue={student.medicalInfo || ""}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Any medical conditions, allergies, or special requirements..."
                  />
                </div>
              </div>
            )}

            {/* Academic Details Tab */}
            {activeTab === 'academic' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Course */}
                  <div>
                    <label htmlFor="course" className="block text-sm font-semibold text-gray-700 mb-2">
                      Course *
                    </label>
                    <select
                      id="course"
                      name="course"
                      defaultValue={student.course}
                      onChange={handleFieldChange}
                      className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.course ? "border-red-300 bg-red-50" : "border-gray-300 focus:border-blue-500"
                      }`}
                    >
                      <option value="">Select Course</option>
                      <option value="B.Tech">B.Tech</option>
                      <option value="B.Sc">B.Sc</option>
                      <option value="B.Com">B.Com</option>
                      <option value="BA">BA</option>
                      <option value="M.Tech">M.Tech</option>
                      <option value="M.Sc">M.Sc</option>
                      <option value="MBA">MBA</option>
                      <option value="MCA">MCA</option>
                    </select>
                    {errors.course && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                        {errors.course}
                      </p>
                    )}
                  </div>

                  {/* Branch */}
                  <div>
                    <label htmlFor="branch" className="block text-sm font-semibold text-gray-700 mb-2">
                      Branch/Stream
                    </label>
                    <input
                      type="text"
                      id="branch"
                      name="branch"
                      defaultValue={student.branch}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="e.g., Computer Science, Commerce"
                    />
                  </div>

                  {/* Year */}
                  <div>
                    <label htmlFor="year" className="block text-sm font-semibold text-gray-700 mb-2">
                      Academic Year *
                    </label>
                    <select
                      id="year"
                      name="year"
                      defaultValue={student.year}
                      onChange={handleFieldChange}
                      className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.year ? "border-red-300 bg-red-50" : "border-gray-300 focus:border-blue-500"
                      }`}
                    >
                      <option value="">Select Year</option>
                      <option value="1">1st Year</option>
                      <option value="2">2nd Year</option>
                      <option value="3">3rd Year</option>
                      <option value="4">4th Year</option>
                    </select>
                    {errors.year && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                        {errors.year}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Contact & Family Tab */}
            {activeTab === 'contact' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Father's Name */}
                  <div>
                    <label htmlFor="fatherName" className="block text-sm font-semibold text-gray-700 mb-2">
                      Father's Name *
                    </label>
                    <input
                      type="text"
                      id="fatherName"
                      name="fatherName"
                      defaultValue={student.fatherName}
                      onChange={handleFieldChange}
                      className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.fatherName ? "border-red-300 bg-red-50" : "border-gray-300 focus:border-blue-500"
                      }`}
                      placeholder="Enter father's full name"
                    />
                    {errors.fatherName && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                        {errors.fatherName}
                      </p>
                    )}
                  </div>

                  {/* Mother's Name */}
                  <div>
                    <label htmlFor="motherName" className="block text-sm font-semibold text-gray-700 mb-2">
                      Mother's Name
                    </label>
                    <input
                      type="text"
                      id="motherName"
                      name="motherName"
                      defaultValue={student.motherName}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter mother's full name"
                    />
                  </div>

                  {/* Guardian Phone */}
                  <div>
                    <label htmlFor="guardianPhone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Guardian Phone Number
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        id="guardianPhone"
                        name="guardianPhone"
                        defaultValue={student.guardianPhone}
                        onChange={handleFieldChange}
                        className={`w-full px-4 py-3 pl-10 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                          errors.guardianPhone ? "border-red-300 bg-red-50" : "border-gray-300 focus:border-blue-500"
                        }`}
                        placeholder="Enter 10-digit phone number"
                      />
                      <PhoneIcon className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
                    </div>
                    {errors.guardianPhone && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                        {errors.guardianPhone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label htmlFor="address" className="block text-sm font-semibold text-gray-700 mb-2">
                    Permanent Address *
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    rows={4}
                    defaultValue={student.address}
                    onChange={handleFieldChange}
                    className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.address ? "border-red-300 bg-red-50" : "border-gray-300 focus:border-blue-500"
                    }`}
                    placeholder="Enter complete permanent address"
                  />
                  {errors.address && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                      {errors.address}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Accommodation Tab */}
            {activeTab === 'accommodation' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Room Number */}
                  <div>
                    <label htmlFor="roomNo" className="block text-sm font-semibold text-gray-700 mb-2">
                      Room Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="roomNo"
                        name="roomNo"
                        defaultValue={student.roomNo || ""}
                        className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="e.g., A-201, B-105"
                      />
                      <HomeIcon className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
                    </div>
                  </div>
                </div>

                {student.roomNo && (
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <div className="flex">
                      <HomeIcon className="w-5 h-5 text-blue-600 mt-0.5 mr-3" />
                      <div>
                        <h4 className="text-sm font-semibold text-blue-900">Current Accommodation</h4>
                        <p className="text-sm text-blue-700 mt-1">
                          Student is currently assigned to room <strong>{student.roomNo}</strong>
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Form Actions */}
            <div className="flex items-center justify-between pt-8 border-t border-gray-200 mt-8">
              <div className="flex items-center space-x-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Reset Changes
                </button>
                {isDirty && (
                  <span className="text-sm text-amber-600 flex items-center">
                    <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                    You have unsaved changes
                  </span>
                )}
              </div>
              
              <div className="flex items-center space-x-4">
                <Link
                  href="/admin/students"
                  className="px-6 py-3 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
                >
                  {saving ? (
                    <>
                      <div className="animate-spin inline-block w-4 h-4 border-2 border-white border-r-transparent rounded-full mr-2"></div>
                      Updating...
                    </>
                  ) : (
                    <>
                      <CheckCircleIcon className="w-4 h-4 inline mr-2" />
                      Update Student
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
