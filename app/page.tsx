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
              <a href="#home" className="text-gray-700 hover:text-blue-800">Home</a>
              <a href="#features" className="text-gray-700 hover:text-blue-800">Features</a>
              <a href="#about" className="text-gray-700 hover:text-blue-800">About</a>
              <a href="#notices" className="text-gray-700 hover:text-blue-800">Notices</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-800">Contact</a>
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
      <div id="features" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            Hostel Management Features
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-blue-600 text-5xl mb-4">🏠</div>
              <h3 className="text-xl font-semibold mb-4">Room Allocation</h3>
              <p className="text-gray-600">
                Smart room allocation system with single, double, and triple sharing options. 
                Capacity for 300 students across separate boys' and girls' hostels.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-blue-600 text-5xl mb-4">🍽️</div>
              <h3 className="text-xl font-semibold mb-4">Mess Management</h3>
              <p className="text-gray-600">
                Quality meal services with breakfast, lunch, snacks, and dinner. 
                Affordable hostel fees at ₹57,250 per year including all amenities.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-blue-600 text-5xl mb-4">📱</div>
              <h3 className="text-xl font-semibent mb-4">Digital Services</h3>
              <p className="text-gray-600">
                Online room booking, mess fee payment, complaint registration, 
                and digital notice board for seamless hostel experience.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-blue-600 text-5xl mb-4">🏥</div>
              <h3 className="text-xl font-semibold mb-4">Medical Facility</h3>
              <p className="text-gray-600">
                On-campus medical facilities with qualified doctors available 
                for consultation and emergency healthcare services.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-blue-600 text-5xl mb-4">🏃‍♂️</div>
              <h3 className="text-xl font-semibold mb-4">Sports & Recreation</h3>
              <p className="text-gray-600">
                Large sports ground with cricket, badminton, volleyball, kabaddi facilities. 
                Indoor games like chess and carrom also available.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-blue-600 text-5xl mb-4">🌐</div>
              <h3 className="text-xl font-semibold mb-4">Wi-Fi & Connectivity</h3>
              <p className="text-gray-600">
                Campus-wide Wi-Fi connectivity for academic needs and 
                digital learning with decent speed and reliable connection.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* About College Section */}
      <div id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            About GEC Vaishali
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-blue-800">
                Excellence in Engineering Education
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Government Engineering College (GEC), Vaishali was established in 2018 by the 
                Government of Bihar under the Department of Science, Technology and Technical Education. 
                Located in proximity to Patna, our college has rapidly gained recognition as an 
                outstanding educational institution.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                From humble beginnings with 240 students across four undergraduate branches, 
                we have expanded to offer seven B.Tech programs with 420 students and 
                five M.Tech programs with 102 students under Principal Prof. Anant Kumar's leadership.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">420</div>
                  <div className="text-gray-600">B.Tech Students</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">102</div>
                  <div className="text-gray-600">M.Tech Students</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">15 LPA</div>
                  <div className="text-gray-600">Highest Package</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">60%</div>
                  <div className="text-gray-600">Placement Rate</div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-blue-800">
                Departments & Programs
              </h3>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800">B.Tech Programs</h4>
                  <p className="text-gray-600 text-sm">
                    Civil Engineering, Mechanical Engineering, Electrical Engineering, 
                    Electronics & Communication, Computer Science & Engineering, IoT
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800">M.Tech Programs</h4>
                  <p className="text-gray-600 text-sm">
                    Five specialized postgraduate programs across different engineering disciplines
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800">Training & Placement</h4>
                  <p className="text-gray-600 text-sm">
                    Active T&P cell with industry connections, mock interviews, resume building workshops
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notice Board Section */}
      <div id="notices" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            Latest Notices
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-blue-600 text-white p-4">
                <h3 className="text-xl font-semibold">Hostel Notice Board</h3>
              </div>
              <div className="p-6">
                <div className="space-y-6">
                  <div className="border-l-4 border-blue-600 pl-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-gray-800">Room Allocation for New Session 2025-26</h4>
                        <p className="text-gray-600 mt-2">
                          Room allocation process begins from October 1st. Students are required to submit 
                          their preference forms online through the hostel management portal.
                        </p>
                      </div>
                      <span className="text-sm text-gray-500">Sept 25, 2025</span>
                    </div>
                  </div>
                  <div className="border-l-4 border-green-600 pl-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-gray-800">Hostel Fee Payment Deadline</h4>
                        <p className="text-gray-600 mt-2">
                          Annual hostel fees (₹57,250) must be paid by October 15th. Late fee charges 
                          will apply after the deadline. Payment can be made online or at the accounts office.
                        </p>
                      </div>
                      <span className="text-sm text-gray-500">Sept 20, 2025</span>
                    </div>
                  </div>
                  <div className="border-l-4 border-orange-600 pl-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-gray-800">Mess Menu Update</h4>
                        <p className="text-gray-600 mt-2">
                          New mess menu implemented from October 1st with improved variety of meals 
                          including regional cuisines. Feedback forms available at mess counters.
                        </p>
                      </div>
                      <span className="text-sm text-gray-500">Sept 18, 2025</span>
                    </div>
                  </div>
                  <div className="border-l-4 border-red-600 pl-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-gray-800">Maintenance Schedule</h4>
                        <p className="text-gray-600 mt-2">
                          Routine maintenance work in hostels from September 30th to October 2nd. 
                          Water and electricity may be interrupted during specified hours.
                        </p>
                      </div>
                      <span className="text-sm text-gray-500">Sept 15, 2025</span>
                    </div>
                  </div>
                </div>
                <div className="mt-8 text-center">
                  <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                    View All Notices
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            Contact Us
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-blue-800">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="text-blue-600 text-xl mr-4">📍</div>
                  <div>
                    <h4 className="font-semibold">Address</h4>
                    <p className="text-gray-600">
                      Government Engineering College, Vaishali<br/>
                      Shyampur, Mansurpur, Bidupur, Vaishali - 844115
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="text-blue-600 text-xl mr-4">📞</div>
                  <div>
                    <h4 className="font-semibold">Phone Numbers</h4>
                    <p className="text-gray-600">
                      Administrative: 06229-297002<br/>
                      Admission: 7677159801, 8404910378<br/>
                      Hostel: 7033690577, 9934940716
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="text-blue-600 text-xl mr-4">📧</div>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <p className="text-gray-600">
                      principalgecvaishali@gmail.com<br/>
                      gec-vaishali-bih@gov.in
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-blue-800">Quick Contact</h3>
              <form className="space-y-4">
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <input 
                    type="tel" 
                    placeholder="Your Phone" 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="Your Message" 
                    rows={5}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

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
