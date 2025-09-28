import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* App Bar / Navigation */}
      <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-800">GEC Vaishali Hostel</h1>
            </div>
            <div className="flex space-x-6">
              <a href="#home" className="text-black-700 hover:text-blue-800">Home</a>
              <a href="#features" className="text-black-700 hover:text-blue-800">Features</a>
              <a href="#about" className="text-black-700 hover:text-blue-800">About</a>
              <a href="#notices" className="text-black-700 hover:text-blue-800">Notices</a>
              <a href="#contact" className="text-black-700 hover:text-blue-800">Contact</a>
              <Link href="/auth" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div 
        id="home"
        className="relative min-h-screen bg-cover bg-center bg-no-repeat flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/college-image.jpg')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 m-6">
            GEC Vaishali
          </h1>
          <h2 className="text-2xl md:text-4xl font-semibold mb-8">
            Hostel Management System
          </h2>
          <p className="text-xl md:text-2xl mb-6 max-w-4xl mx-auto leading-relaxed">
            A Centre of Innovation, Excellence & Academic Pursuit - Nestled on the historic lands 
            of Mahavir and Buddha, Government Engineering College, Vaishali stands as a beacon of 
            engineering education with profound social impact.
          </p>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            Experience modern hostel facilities with comfortable accommodation for 300+ students, 
            quality mess services, and comprehensive amenities designed for academic excellence.
          </p>
          <div className="space-x-4">
            <Link href="/auth" className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700 inline-block">
              Get Started
            </Link>
            <a href="#about" className="border-2 border-white text-white px-8 py-3 rounded-lg text-lg hover:bg-white hover:text-gray-900 inline-block">
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Features Section */}
<div id="features" className="py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
  <div className="container mx-auto px-4 max-w-7xl">
    {/* Section Header */}
    <div className="text-center mb-20">
      <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-700 font-medium text-sm mb-6">
        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
        Premium Hostel Facilities
      </div>
      <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
        Modern Hostel
        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Management</span>
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
        Experience world-class hostel facilities with comprehensive amenities designed for student comfort and academic excellence.
      </p>
    </div>

    {/* Features Grid */}
    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
      {/* Room Allocation Card */}
      <div className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 hover:border-blue-200">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center group-hover:from-blue-200 group-hover:to-blue-300 transition-all duration-300">
              <span className="text-3xl">🏠</span>
            </div>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full group-hover:bg-blue-100">
              300+ Capacity
            </span>
          </div>
          
          <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-blue-700 transition-colors duration-300">
            Smart Room Allocation
          </h3>
          <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
            Advanced room allocation system with single, double, and triple sharing options. 
            Capacity for 300+ students across separate boys' and girls' hostels with intelligent space management.
          </p>
          
          <div className="mt-6 flex items-center text-blue-600 font-medium group-hover:text-blue-700">
            <span className="text-sm">Learn More</span>
            <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>

      {/* Mess Management Card */}
      <div className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 hover:border-green-200">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center group-hover:from-green-200 group-hover:to-green-300 transition-all duration-300">
              <span className="text-3xl">🍽️</span>
            </div>
            <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full group-hover:bg-green-100">
              ₹57,250/year
            </span>
          </div>
          
          <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-green-700 transition-colors duration-300">
            Premium Mess Services
          </h3>
          <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
            Quality meal services with breakfast, lunch, snacks, and dinner. 
            Affordable hostel fees at ₹57,250 per year including all amenities and nutritious meals.
          </p>
          
          <div className="mt-6 flex items-center text-green-600 font-medium group-hover:text-green-700">
            <span className="text-sm">View Menu</span>
            <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>

      {/* Digital Services Card */}
      <div className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 hover:border-purple-200">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center group-hover:from-purple-200 group-hover:to-purple-300 transition-all duration-300">
              <span className="text-3xl">📱</span>
            </div>
            <span className="text-xs font-bold text-purple-600 bg-purple-50 px-3 py-1 rounded-full group-hover:bg-purple-100">
              24/7 Access
            </span>
          </div>
          
          <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-purple-700 transition-colors duration-300">
            Digital Solutions
          </h3>
          <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
            Online room booking, mess fee payment, complaint registration, 
            and digital notice board for seamless hostel experience with 24/7 accessibility.
          </p>
          
          <div className="mt-6 flex items-center text-purple-600 font-medium group-hover:text-purple-700">
            <span className="text-sm">Explore Features</span>
            <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>

      {/* Medical Facility Card */}
      <div className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 hover:border-red-200">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-200 rounded-2xl flex items-center justify-center group-hover:from-red-200 group-hover:to-red-300 transition-all duration-300">
              <span className="text-3xl">🏥</span>
            </div>
            <span className="text-xs font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full group-hover:bg-red-100">
              Emergency Care
            </span>
          </div>
          
          <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-red-700 transition-colors duration-300">
            Medical Support
          </h3>
          <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
            On-campus medical facilities with qualified doctors available 
            for consultation and emergency healthcare services ensuring student wellbeing.
          </p>
          
          <div className="mt-6 flex items-center text-red-600 font-medium group-hover:text-red-700">
            <span className="text-sm">Health Services</span>
            <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>

      {/* Sports & Recreation Card */}
      <div className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 hover:border-orange-200">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center group-hover:from-orange-200 group-hover:to-orange-300 transition-all duration-300">
              <span className="text-3xl">🏃‍♂️</span>
            </div>
            <span className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full group-hover:bg-orange-100">
              Multi Sports
            </span>
          </div>
          
          <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-orange-700 transition-colors duration-300">
            Sports & Recreation
          </h3>
          <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
            Large sports ground with cricket, badminton, volleyball, kabaddi facilities. 
            Indoor games like chess and carrom also available for holistic development.
          </p>
          
          <div className="mt-6 flex items-center text-orange-600 font-medium group-hover:text-orange-700">
            <span className="text-sm">Sports Facilities</span>
            <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>

      {/* Wi-Fi & Connectivity Card */}
      <div className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 hover:border-teal-200">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-teal-200 rounded-2xl flex items-center justify-center group-hover:from-teal-200 group-hover:to-teal-300 transition-all duration-300">
              <span className="text-3xl">🌐</span>
            </div>
            <span className="text-xs font-bold text-teal-600 bg-teal-50 px-3 py-1 rounded-full group-hover:bg-teal-100">
              High Speed
            </span>
          </div>
          
          <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-teal-700 transition-colors duration-300">
            Wi-Fi & Connectivity
          </h3>
          <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
            Campus-wide Wi-Fi connectivity for academic needs and 
            digital learning with decent speed and reliable connection for seamless online experience.
          </p>
          
          <div className="mt-6 flex items-center text-teal-600 font-medium group-hover:text-teal-700">
            <span className="text-sm">Network Details</span>
            <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Stats Section */}
    <div className="mt-20 bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
      <div className="grid md:grid-cols-4 gap-8 text-center">
        <div className="space-y-2">
          <div className="text-4xl font-bold text-blue-600">300+</div>
          <div className="text-gray-600 font-medium">Student Capacity</div>
        </div>
        <div className="space-y-2">
          <div className="text-4xl font-bold text-green-600">₹57K</div>
          <div className="text-gray-600 font-medium">Annual Fees</div>
        </div>
        <div className="space-y-2">
          <div className="text-4xl font-bold text-purple-600">24/7</div>
          <div className="text-gray-600 font-medium">Digital Access</div>
        </div>
        <div className="space-y-2">
          <div className="text-4xl font-bold text-orange-600">100%</div>
          <div className="text-gray-600 font-medium">WiFi Coverage</div>
        </div>
      </div>
    </div>
  </div>
</div>

{/* About College Section */}
<div id="about" className="py-24 bg-gradient-to-br from-white via-blue-50 to-indigo-50 relative overflow-hidden">
  {/* Background Pattern */}
  <div className="absolute inset-0 opacity-5">
    <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600 rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-3xl"></div>
  </div>
  
  <div className="container mx-auto px-4 max-w-7xl relative z-10">
    {/* Section Header */}
    <div className="text-center mb-20">
      <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-700 font-medium text-sm mb-6">
        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
        Our Institution
      </div>
      <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
        About
        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> GEC Vaishali</span>
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
        A legacy of excellence in engineering education, shaping tomorrow's innovators and leaders
      </p>
    </div>

    <div className="grid lg:grid-cols-2 gap-16 items-center">
      {/* Left Content */}
      <div className="space-y-8">
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mr-4">
              <span className="text-2xl">🎓</span>
            </div>
            <h3 className="text-2xl font-bold text-blue-800">
              Excellence in Engineering Education
            </h3>
          </div>
          
          <div className="space-y-6">
            <p className="text-gray-600 leading-relaxed">
              Government Engineering College (GEC), Vaishali was established in 2018 by the 
              Government of Bihar under the Department of Science, Technology and Technical Education. 
              Located in proximity to Patna, our college has rapidly gained recognition as an 
              outstanding educational institution.
            </p>
            <p className="text-gray-600 leading-relaxed">
              From humble beginnings with 240 students across four undergraduate branches, 
              we have expanded to offer seven B.Tech programs with 420 students and 
              five M.Tech programs with 102 students under Principal Prof. Anant Kumar's leadership.
            </p>
          </div>
        </div>

        {/* Achievement Stats */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-8 text-white">
          <h4 className="text-2xl font-bold mb-8 text-center">Our Achievements</h4>
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center bg-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
              <div className="text-4xl font-bold mb-2">420</div>
              <div className="text-blue-100 font-medium">B.Tech Students</div>
            </div>
            <div className="text-center bg-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
              <div className="text-4xl font-bold mb-2">102</div>
              <div className="text-blue-100 font-medium">M.Tech Students</div>
            </div>
            <div className="text-center bg-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
              <div className="text-4xl font-bold mb-2">15 LPA</div>
              <div className="text-blue-100 font-medium">Highest Package</div>
            </div>
            <div className="text-center bg-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
              <div className="text-4xl font-bold mb-2">60%</div>
              <div className="text-blue-100 font-medium">Placement Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Content */}
      <div className="space-y-8">
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center mr-4">
              <span className="text-2xl">📚</span>
            </div>
            <h3 className="text-2xl font-bold text-blue-800">
              Departments & Programs
            </h3>
          </div>
          
          <div className="space-y-6">
            {/* B.Tech Programs */}
            <div className="group relative bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl hover:from-blue-100 hover:to-indigo-100 transition-all duration-300 border border-blue-100">
              <div className="flex items-start justify-between mb-4">
                <h4 className="font-bold text-gray-800 text-lg group-hover:text-blue-700 transition-colors">
                  B.Tech Programs
                </h4>
                <span className="text-xs font-bold text-blue-600 bg-blue-100 px-3 py-1 rounded-full group-hover:bg-blue-200">
                  7 Branches
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Civil Engineering, Mechanical Engineering, Electrical Engineering, 
                Electronics & Communication, Computer Science & Engineering, IoT, and more specialized branches
              </p>
            </div>

            {/* M.Tech Programs */}
            <div className="group relative bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl hover:from-green-100 hover:to-emerald-100 transition-all duration-300 border border-green-100">
              <div className="flex items-start justify-between mb-4">
                <h4 className="font-bold text-gray-800 text-lg group-hover:text-green-700 transition-colors">
                  M.Tech Programs
                </h4>
                <span className="text-xs font-bold text-green-600 bg-green-100 px-3 py-1 rounded-full group-hover:bg-green-200">
                  5 Specializations
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Five specialized postgraduate programs across different engineering disciplines 
                with research-oriented curriculum and industry collaboration
              </p>
            </div>

            {/* Training & Placement */}
            <div className="group relative bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl hover:from-purple-100 hover:to-pink-100 transition-all duration-300 border border-purple-100">
              <div className="flex items-start justify-between mb-4">
                <h4 className="font-bold text-gray-800 text-lg group-hover:text-purple-700 transition-colors">
                  Training & Placement
                </h4>
                <span className="text-xs font-bold text-purple-600 bg-purple-100 px-3 py-1 rounded-full group-hover:bg-purple-200">
                  Active T&P Cell
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Active T&P cell with industry connections, mock interviews, resume building workshops, 
                and career guidance for comprehensive student development
              </p>
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 text-white">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mr-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h4 className="text-2xl font-bold">Our Vision</h4>
          </div>
          <p className="text-gray-300 leading-relaxed">
            To emerge as a center of excellence in technical education, fostering innovation, 
            research, and holistic development of students while contributing to the technological
            advancement of society.
          </p>
        </div>
      </div>
    </div>

    {/* Bottom Timeline */}
    <div className="mt-20 bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
      <h4 className="text-2xl font-bold text-center mb-12 text-gray-800">Our Journey</h4>
      <div className="grid md:grid-cols-4 gap-8">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto">
            <span className="text-2xl">🏗️</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">2018</div>
          <div className="text-gray-600 font-medium">College Established</div>
        </div>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto">
            <span className="text-2xl">📈</span>
          </div>
          <div className="text-2xl font-bold text-green-600">2020</div>
          <div className="text-gray-600 font-medium">Program Expansion</div>
        </div>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center mx-auto">
            <span className="text-2xl">🏆</span>
          </div>
          <div className="text-2xl font-bold text-purple-600">2022</div>
          <div className="text-gray-600 font-medium">Recognition & Awards</div>
        </div>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full flex items-center justify-center mx-auto">
            <span className="text-2xl">🚀</span>
          </div>
          <div className="text-2xl font-bold text-orange-600">2025</div>
          <div className="text-gray-600 font-medium">Future Ready</div>
        </div>
      </div>
    </div>
  </div>
</div>

    {/* Notice Board Section */}
<div id="notices" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
  {/* Background Pattern */}
  <div className="absolute inset-0 opacity-5">
    <div className="absolute top-20 left-10 w-64 h-64 bg-blue-600 rounded-full blur-3xl"></div>
    <div className="absolute bottom-20 right-10 w-80 h-80 bg-indigo-600 rounded-full blur-3xl"></div>
  </div>

  <div className="container mx-auto px-4 max-w-6xl relative z-10">
    {/* Section Header */}
    <div className="text-center mb-20">
      <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-700 font-medium text-sm mb-6">
        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
        Official Announcements
      </div>
      <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
        Latest
        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Notices</span>
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
        Stay updated with the latest announcements, deadlines, and important information from the hostel administration
      </p>
    </div>

    <div className="grid lg:grid-cols-3 gap-8 mb-16">
      {/* Main Notice Board */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
            <div className="relative flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mr-4">
                  <span className="text-2xl">📢</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Hostel Notice Board</h3>
                  <p className="text-blue-100 text-sm">Official announcements and updates</p>
                </div>
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                <span className="text-sm font-medium">Live Updates</span>
              </div>
            </div>
          </div>

          {/* Notices */}
          <div className="p-8">
            <div className="space-y-8">
              {/* Room Allocation Notice */}
              <div className="group relative bg-gradient-to-r from-blue-50 to-blue-100/50 rounded-2xl p-6 border border-blue-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-3 animate-pulse"></div>
                      <span className="text-xs font-bold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                        URGENT
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-700 transition-colors">
                      Room Allocation for New Session 2025-26
                    </h4>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      Room allocation process begins from October 1st. Students are required to submit 
                      their preference forms online through the hostel management portal. Early submission recommended.
                    </p>
                    <div className="flex items-center text-blue-600 font-medium text-sm">
                      <span className="mr-2">📅</span>
                      <span>Deadline: October 1st, 2025</span>
                    </div>
                  </div>
                  <div className="ml-6 text-right">
                    <div className="text-sm text-gray-500 font-medium">Sept 25, 2025</div>
                    <div className="text-xs text-blue-600 mt-1">2 days ago</div>
                  </div>
                </div>
              </div>

              {/* Fee Payment Notice */}
              <div className="group relative bg-gradient-to-r from-green-50 to-green-100/50 rounded-2xl p-6 border border-green-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-xs font-bold text-green-600 bg-green-100 px-3 py-1 rounded-full">
                        PAYMENT
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-green-700 transition-colors">
                      Hostel Fee Payment Deadline
                    </h4>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      Annual hostel fees (₹57,250) must be paid by October 15th. Late fee charges 
                      will apply after the deadline. Payment can be made online or at the accounts office.
                    </p>
                    <div className="flex items-center text-green-600 font-medium text-sm">
                      <span className="mr-2">💰</span>
                      <span>Amount: ₹57,250</span>
                    </div>
                  </div>
                  <div className="ml-6 text-right">
                    <div className="text-sm text-gray-500 font-medium">Sept 20, 2025</div>
                    <div className="text-xs text-green-600 mt-1">7 days ago</div>
                  </div>
                </div>
              </div>

              {/* Mess Menu Update */}
              <div className="group relative bg-gradient-to-r from-orange-50 to-orange-100/50 rounded-2xl p-6 border border-orange-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
                      <span className="text-xs font-bold text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
                        UPDATE
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-orange-700 transition-colors">
                      Mess Menu Update
                    </h4>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      New mess menu implemented from October 1st with improved variety of meals 
                      including regional cuisines. Feedback forms available at mess counters.
                    </p>
                    <div className="flex items-center text-orange-600 font-medium text-sm">
                      <span className="mr-2">🍽️</span>
                      <span>Effective: October 1st</span>
                    </div>
                  </div>
                  <div className="ml-6 text-right">
                    <div className="text-sm text-gray-500 font-medium">Sept 18, 2025</div>
                    <div className="text-xs text-orange-600 mt-1">9 days ago</div>
                  </div>
                </div>
              </div>

              {/* Maintenance Schedule */}
              <div className="group relative bg-gradient-to-r from-red-50 to-red-100/50 rounded-2xl p-6 border border-red-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                      <span className="text-xs font-bold text-red-600 bg-red-100 px-3 py-1 rounded-full">
                        MAINTENANCE
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-red-700 transition-colors">
                      Scheduled Maintenance Work
                    </h4>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      Routine maintenance work in hostels from September 30th to October 2nd. 
                      Water and electricity may be interrupted during specified hours (2 AM - 6 AM).
                    </p>
                    <div className="flex items-center text-red-600 font-medium text-sm">
                      <span className="mr-2">🔧</span>
                      <span>Duration: Sept 30 - Oct 2</span>
                    </div>
                  </div>
                  <div className="ml-6 text-right">
                    <div className="text-sm text-gray-500 font-medium">Sept 15, 2025</div>
                    <div className="text-xs text-red-600 mt-1">12 days ago</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-2xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                View All Notices
              </button>
              <button className="border-2 border-blue-200 text-blue-600 px-8 py-3 rounded-2xl font-semibold hover:bg-blue-50 hover:border-blue-300 transition-all duration-300">
                Subscribe to Updates
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-8">
        {/* Quick Actions */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
          <h4 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
              <span className="text-purple-600">⚡</span>
            </span>
            Quick Actions
          </h4>
          <div className="space-y-4">
            <button className="w-full bg-gradient-to-r from-purple-50 to-purple-100 text-purple-700 p-4 rounded-xl hover:from-purple-100 hover:to-purple-200 transition-all duration-300 text-left">
              <div className="font-semibold">Room Booking</div>
              <div className="text-sm text-purple-600">Book your hostel room</div>
            </button>
            <button className="w-full bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700 p-4 rounded-xl hover:from-teal-100 hover:to-teal-200 transition-all duration-300 text-left">
              <div className="font-semibold">Fee Payment</div>
              <div className="text-sm text-teal-600">Pay hostel fees online</div>
            </button>
            <button className="w-full bg-gradient-to-r from-orange-50 to-orange-100 text-orange-700 p-4 rounded-xl hover:from-orange-100 hover:to-orange-200 transition-all duration-300 text-left">
              <div className="font-semibold">Complaints</div>
              <div className="text-sm text-orange-600">Register complaints</div>
            </button>
          </div>
        </div>

        {/* Important Links */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 text-white">
          <h4 className="text-xl font-bold mb-6 flex items-center">
            <span className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center mr-3">
              <span className="text-gray-800">🔗</span>
            </span>
            Important Links
          </h4>
          <div className="space-y-3">
            <a href="#" className="block text-gray-300 hover:text-white transition-colors">
              → Hostel Rules & Regulations
            </a>
            <a href="#" className="block text-gray-300 hover:text-white transition-colors">
              → Emergency Contact Numbers
            </a>
            <a href="#" className="block text-gray-300 hover:text-white transition-colors">
              → Mess Menu & Timings
            </a>
            <a href="#" className="block text-gray-300 hover:text-white transition-colors">
              → Student Portal Login
            </a>
          </div>
        </div>

        {/* Emergency Notice */}
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-3xl p-6 text-white">
          <div className="flex items-center mb-4">
            <span className="text-2xl mr-3">🚨</span>
            <h5 className="font-bold">Emergency</h5>
          </div>
          <p className="text-red-100 text-sm mb-4">
            For any emergency, contact the hostel warden immediately.
          </p>
          <div className="text-sm font-medium">
            📞 Emergency: 9934940716
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Stats */}
    <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
      <div className="grid md:grid-cols-4 gap-8 text-center">
        <div className="space-y-2">
          <div className="text-4xl font-bold text-blue-600">24/7</div>
          <div className="text-gray-600 font-medium">Notice Updates</div>
        </div>
        <div className="space-y-2">
          <div className="text-4xl font-bold text-green-600">100%</div>
          <div className="text-gray-600 font-medium">Digital Access</div>
        </div>
        <div className="space-y-2">
          <div className="text-4xl font-bold text-purple-600">4+</div>
          <div className="text-gray-600 font-medium">Active Notices</div>
        </div>
        <div className="space-y-2">
          <div className="text-4xl font-bold text-orange-600">300+</div>
          <div className="text-gray-600 font-medium">Students Informed</div>
        </div>
      </div>
    </div>
  </div>
</div>


     {/* Contact Section */}
<div id="contact" className="py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 relative overflow-hidden">
  {/* Background Elements */}
  <div className="absolute inset-0 opacity-5">
    <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-600 rounded-full blur-3xl"></div>
  </div>

  <div className="container mx-auto px-4 max-w-7xl relative z-10">
    {/* Section Header */}
    <div className="text-center mb-20">
      <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-700 font-medium text-sm mb-6">
        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
        Get In Touch
      </div>
      <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
        Contact
        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Us</span>
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
        We're here to help with all your hostel-related queries and concerns. Reach out to us anytime!
      </p>
    </div>

    <div className="grid lg:grid-cols-3 gap-12 mb-16">
      {/* Contact Information Cards */}
      <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
        {/* Address Card */}
        <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center group-hover:from-blue-200 group-hover:to-blue-300 transition-all duration-300">
              <span className="text-3xl">📍</span>
            </div>
            <div className="ml-4">
              <h4 className="text-xl font-bold text-gray-800 group-hover:text-blue-700 transition-colors">
                Our Location
              </h4>
              <span className="text-sm text-blue-600 font-medium">Visit us anytime</span>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-gray-600 leading-relaxed">
              Government Engineering College, Vaishali<br/>
              Shyampur, Mansurpur, Bidupur<br/>
              Vaishali - 844115, Bihar
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-100">
            <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center transition-colors">
              <span className="mr-2">🗺️</span>
              View on Maps
            </button>
          </div>
        </div>

        {/* Phone Numbers Card */}
        <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-green-200 transform hover:-translate-y-2">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center group-hover:from-green-200 group-hover:to-green-300 transition-all duration-300">
              <span className="text-3xl">📞</span>
            </div>
            <div className="ml-4">
              <h4 className="text-xl font-bold text-gray-800 group-hover:text-green-700 transition-colors">
                Phone Support
              </h4>
              <span className="text-sm text-green-600 font-medium">24/7 Available</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-gray-50 p-3 rounded-xl">
              <div className="text-sm font-semibold text-gray-700">Administrative</div>
              <div className="text-gray-600">06229-297002</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-xl">
              <div className="text-sm font-semibold text-gray-700">Admission Desk</div>
              <div className="text-gray-600">7677159801, 8404910378</div>
            </div>
            <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
              <div className="text-sm font-semibold text-blue-700">Hostel Emergency</div>
              <div className="text-blue-600 font-medium">7033690577, 9934940716</div>
            </div>
          </div>
        </div>

        {/* Email Card */}
        <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-purple-200 transform hover:-translate-y-2">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center group-hover:from-purple-200 group-hover:to-purple-300 transition-all duration-300">
              <span className="text-3xl">📧</span>
            </div>
            <div className="ml-4">
              <h4 className="text-xl font-bold text-gray-800 group-hover:text-purple-700 transition-colors">
                Email Us
              </h4>
              <span className="text-sm text-purple-600 font-medium">Quick responses</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-gray-50 p-3 rounded-xl">
              <div className="text-sm font-semibold text-gray-700">Principal's Office</div>
              <div className="text-gray-600 break-all">principalgecvaishali@gmail.com</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-xl">
              <div className="text-sm font-semibold text-gray-700">General Inquiries</div>
              <div className="text-gray-600 break-all">gec-vaishali-bih@gov.in</div>
            </div>
          </div>
        </div>

        {/* Office Hours Card */}
        <div className="group bg-gradient-to-br from-orange-400 to-orange-500 rounded-3xl p-8 text-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <span className="text-3xl">🕒</span>
            </div>
            <div className="ml-4">
              <h4 className="text-xl font-bold">
                Office Hours
              </h4>
              <span className="text-orange-100 text-sm font-medium">Working Schedule</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm">
              <div className="text-sm font-semibold text-orange-100">Monday - Friday</div>
              <div className="font-medium">9:00 AM - 5:00 PM</div>
            </div>
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm">
              <div className="text-sm font-semibold text-orange-100">Saturday</div>
              <div className="font-medium">9:00 AM - 2:00 PM</div>
            </div>
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm">
              <div className="text-sm font-semibold text-orange-100">Emergency</div>
              <div className="font-medium">24/7 Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
        <div className="flex items-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-2xl flex items-center justify-center mr-4">
            <span className="text-2xl">✉️</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-blue-800">Quick Contact</h3>
            <p className="text-gray-600 text-sm">Send us a message directly</p>
          </div>
        </div>

        <form className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Your Full Name" 
                className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
              <span className="absolute left-4 top-4 text-gray-400">👤</span>
            </div>
            
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
              <span className="absolute left-4 top-4 text-gray-400">📧</span>
            </div>
            
            <div className="relative">
              <input 
                type="tel" 
                placeholder="Your Phone Number" 
                className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
              <span className="absolute left-4 top-4 text-gray-400">📱</span>
            </div>
            
            <div className="relative">
              <select className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 appearance-none">
                <option>Select Query Type</option>
                <option>Hostel Admission</option>
                <option>Room Allocation</option>
                <option>Fee Payment</option>
                <option>Mess Services</option>
                <option>Maintenance Issue</option>
                <option>Other</option>
              </select>
              <span className="absolute left-4 top-4 text-gray-400">📋</span>
            </div>
            
            <div className="relative">
              <textarea 
                placeholder="Your Message or Query..." 
                rows={4}
                className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
              ></textarea>
              <span className="absolute left-4 top-4 text-gray-400">💬</span>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-2xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
          >
            <span className="mr-2">🚀</span>
            Send Message
          </button>
          
          <div className="text-center">
            <p className="text-gray-500 text-sm">
              We typically respond within 24 hours
            </p>
          </div>
        </form>
      </div>
    </div>

    {/* Bottom Contact Stats */}
    <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
      <div className="text-center mb-8">
        <h4 className="text-2xl font-bold text-gray-800 mb-2">We're Always Here to Help</h4>
        <p className="text-gray-600">Our commitment to student support and service excellence</p>
      </div>
      
      <div className="grid md:grid-cols-4 gap-8 text-center">
        <div className="space-y-3">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto">
            <span className="text-2xl">⚡</span>
          </div>
          <div className="text-3xl font-bold text-blue-600">24/7</div>
          <div className="text-gray-600 font-medium">Emergency Support</div>
        </div>
        <div className="space-y-3">
          <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center mx-auto">
            <span className="text-2xl">📞</span>
          </div>
          <div className="text-3xl font-bold text-green-600">5+</div>
          <div className="text-gray-600 font-medium">Contact Numbers</div>
        </div>
        <div className="space-y-3">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto">
            <span className="text-2xl">💬</span>
          </div>
          <div className="text-3xl font-bold text-purple-600">&lt;24hrs</div>
          <div className="text-gray-600 font-medium">Response Time</div>
        </div>
        <div className="space-y-3">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center mx-auto">
            <span className="text-2xl">🎯</span>
          </div>
          <div className="text-3xl font-bold text-orange-600">100%</div>
          <div className="text-gray-600 font-medium">Query Resolution</div>
        </div>
      </div>
    </div>
  </div>
</div>
<div className="min-h-screen flex flex-col"></div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-4">© 2025 GEC Vaishali Hostel Management System. All rights reserved.</p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="hover:text-blue-400">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400">Terms of Service</a>
            <a href="#" className="hover:text-blue-400">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
