"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  // ✅ FIXED: Hydration-safe time state
  const [currentTime, setCurrentTime] = useState("");
  const [isClient, setIsClient] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  
  const particlesData = [
    { left: 20, top: 30, delay: 1, duration: 6 },
    { left: 70, top: 60, delay: 2, duration: 7 },
    { left: 40, top: 80, delay: 0.5, duration: 8 },
    { left: 90, top: 20, delay: 3, duration: 6.5 },
    { left: 15, top: 70, delay: 1.5, duration: 7.5 },
    { left: 60, top: 40, delay: 2.5, duration: 6.8 },
    { left: 85, top: 85, delay: 0.8, duration: 7.2 },
    { left: 35, top: 15, delay: 3.2, duration: 6.3 },
    { left: 75, top: 55, delay: 1.8, duration: 8.1 },
    { left: 25, top: 90, delay: 2.8, duration: 6.9 },
    { left: 65, top: 25, delay: 0.3, duration: 7.8 },
    { left: 10, top: 50, delay: 3.5, duration: 6.6 },
    { left: 80, top: 75, delay: 1.2, duration: 7.4 },
    { left: 45, top: 10, delay: 2.2, duration: 8.3 },
    { left: 95, top: 65, delay: 0.7, duration: 6.7 },
    { left: 30, top: 35, delay: 3.8, duration: 7.1 },
    { left: 55, top: 95, delay: 1.4, duration: 6.4 },
    { left: 5, top: 45, delay: 2.7, duration: 8.2 },
    { left: 85, top: 15, delay: 0.9, duration: 7.6 },
    { left: 50, top: 70, delay: 3.1, duration: 6.8 },
    { left: 75, top: 30, delay: 1.7, duration: 7.3 },
    { left: 20, top: 85, delay: 2.4, duration: 6.5 },
    { left: 90, top: 50, delay: 0.6, duration: 8.4 },
    { left: 40, top: 20, delay: 3.3, duration: 7.7 },
    { left: 70, top: 90, delay: 1.9, duration: 6.2 },
    { left: 15, top: 25, delay: 2.9, duration: 8.5 },
    { left: 60, top: 80, delay: 0.4, duration: 7.9 },
    { left: 95, top: 40, delay: 3.6, duration: 6.1 },
    { left: 35, top: 60, delay: 1.3, duration: 7.5 },
    { left: 25, top: 5, delay: 2.6, duration: 8.0 }
  ];

  useEffect(() => {
    setIsLoaded(true);
    setIsClient(true); // ✅ ADDED: Mark as client-rendered
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const scrolled = window.scrollY;
      const parallax = scrolled * 0.3;
      if (heroRef.current) {
        heroRef.current.style.transform = `translateY(${parallax}px)`;
      }
    };

   // ✅ FIXED: Consistent time format
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);

    window.addEventListener("scroll", handleScroll);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden relative">
      {/* Ultra-Premium Navigation */}
      <nav className="fixed w-full top-0 z-50 transition-all duration-500">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-2xl border-b border-white/10" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center group cursor-pointer">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-400 via-orange-300 to-yellow-400 rounded-xl flex items-center justify-center shadow-2xl group-hover:shadow-amber-500/25 transition-all duration-500 group-hover:scale-110">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                  <span className="text-black font-bold text-xl relative z-10">🏛️</span>
                </div>
                <div className="absolute -inset-2 bg-gradient-to-r from-amber-400/20 to-orange-300/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-all duration-500" />
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-amber-200 to-white bg-clip-text text-transparent">
                  GEC Vaishali
                </h1>
                <p className="text-xs text-gray-300 font-medium tracking-wider uppercase">Hostel Excellence</p>
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-8">
              {["Home", "Features", "About", "Notices", "Contact"].map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="relative text-white/90 hover:text-white font-medium tracking-wide group transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {item}
                  <span className="absolute inset-x-0 -bottom-2 h-0.5 bg-gradient-to-r from-amber-400 to-orange-300 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  <div className="absolute -inset-3 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10" />
                </a>
              ))}
              
              <Link 
                href="/auth" 
                className="relative group overflow-hidden bg-gradient-to-r from-amber-400 via-orange-300 to-amber-400 text-black px-8 py-3 rounded-full font-bold tracking-wide transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/25 hover:scale-105"
              >
                <span className="relative z-10">Login</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Award-Winning Hero Section */}
      <div 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('/college-image.jpg')`,
              filter: 'brightness(0.4) contrast(1.2)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-purple-900/30 to-black/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        {/* Fixed Luxury Particle System */}
        <div className="absolute inset-0">
          {particlesData.map((particle, i) => (
            <div
              key={i}
              className="absolute animate-float-luxury"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`
              }}
            >
              <div className="w-1 h-1 bg-gradient-to-r from-amber-400/30 to-orange-300/30 rounded-full blur-sm" />
            </div>
          ))}
        </div>

        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <div 
            className={`transition-all duration-1500 transform ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <div className="mb-8 animate-luxury-badge">
              <div className="inline-flex items-center bg-gradient-to-r from-amber-400/20 to-orange-300/20 backdrop-blur-xl border border-amber-400/30 rounded-full px-6 py-2">
                <div className="w-2 h-2 bg-gradient-to-r from-amber-400 to-orange-300 rounded-full mr-3 animate-pulse-gold" />
                <span className="text-amber-200 font-medium tracking-wider text-sm uppercase">Excellence Since 2018</span>
              </div>
            </div>

            <h1 className="text-7xl md:text-9xl font-black mb-6 leading-none">
              <span className="block bg-gradient-to-r from-white via-amber-200 via-white to-amber-100 bg-clip-text text-transparent animate-luxury-gradient">
                GEC
              </span>
              <span className="block bg-gradient-to-r from-amber-300 via-orange-200 to-amber-300 bg-clip-text text-transparent animate-luxury-gradient-delayed">
                Vaishali
              </span>
            </h1>

            <div className="mb-8 overflow-hidden">
              <h2 className="text-3xl md:text-5xl font-light text-white/90 animate-slide-in-up delay-500">
                <span className="bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
                  Hostel Management
                </span>
                <br />
                <span className="text-2xl md:text-4xl font-extralight text-amber-200">
                  System
                </span>
              </h2>
            </div>

            <div className="max-w-4xl mx-auto mb-12 animate-fade-in-up delay-700">
              <p className="text-xl md:text-2xl text-white/80 font-light leading-relaxed mb-6">
                A Centre of Innovation, Excellence & Academic Pursuit
              </p>
              <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed max-w-3xl mx-auto">
                Nestled on the historic lands of Mahavir and Buddha, Government Engineering College, 
                Vaishali stands as a beacon of engineering education with profound social impact.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up delay-1000">
              <Link 
                href="/auth" 
                className="group relative overflow-hidden bg-gradient-to-r from-amber-400 via-orange-300 to-amber-400 text-black px-12 py-4 rounded-full font-bold text-lg tracking-wide transition-all duration-700 hover:shadow-2xl hover:shadow-amber-500/30 hover:scale-110"
              >
                <span className="relative z-10 flex items-center">
                  Get Started
                  <svg className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000" />
              </Link>
              
              <a 
                href="#about" 
                className="group relative overflow-hidden border-2 border-white/30 text-white px-12 py-4 rounded-full font-semibold text-lg tracking-wide backdrop-blur-sm transition-all duration-500 hover:border-amber-400/50 hover:bg-white/10 hover:scale-105"
              >
                <span className="relative z-10 flex items-center">
                  Explore More
                  <svg className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </span>
              </a>
            </div>

            {/* ✅ FIXED: Stats section with hydration-safe time */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in-up delay-1200">
              {[
                { number: "300+", label: "Students" },
                { number: "₹57,250", label: "Annual Fee" },
                { number: "15 LPA", label: "Highest Package" },
                { number: isClient ? currentTime : "--:--:--", label: "Current Time" }
              ].map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-300 to-orange-200 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-sm text-white/60 font-light uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gradient-to-b from-amber-400 to-transparent rounded-full mt-2 animate-scroll-indicator" />
          </div>
        </div>
      </div>

      {/* Ultra-Premium Features Section */}
      <div id="features" className="relative py-32 bg-gradient-to-br from-slate-900 via-gray-900 to-black overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-luxury-pattern opacity-5" />
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-l from-amber-400/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-gradient-to-r from-orange-400/10 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center bg-gradient-to-r from-amber-400/10 to-orange-300/10 backdrop-blur-xl border border-amber-400/20 rounded-full px-6 py-2 mb-8">
              <span className="text-amber-300 font-medium tracking-wider text-sm uppercase">Premium Features</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-amber-200 to-white bg-clip-text text-transparent">
                Hostel Management
              </span>
              <br />
              <span className="bg-gradient-to-r from-amber-300 via-orange-200 to-amber-300 bg-clip-text text-transparent">
                Excellence
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-orange-300 mx-auto rounded-full" />
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { 
                icon: "🏠", 
                title: "Smart Room Allocation", 
                desc: "AI-powered room assignment system with personalized matching for optimal student comfort and compatibility.",
                gradient: "from-blue-600/20 to-cyan-600/20",
                border: "border-blue-400/30"
              },
              { 
                icon: "🍽️", 
                title: "Gourmet Mess Services", 
                desc: "Premium dining experience with curated menus, nutritional tracking, and dietary customization options.",
                gradient: "from-emerald-600/20 to-teal-600/20",
                border: "border-emerald-400/30"
              },
              { 
                icon: "📱", 
                title: "Digital Concierge", 
                desc: "24/7 digital assistant for seamless booking, payments, complaints, and personalized hostel services.",
                gradient: "from-purple-600/20 to-indigo-600/20",
                border: "border-purple-400/30"
              },
              { 
                icon: "🏥", 
                title: "Healthcare Hub", 
                desc: "Comprehensive medical facilities with telemedicine, health monitoring, and emergency response systems.",
                gradient: "from-red-600/20 to-pink-600/20",
                border: "border-red-400/30"
              },
              { 
                icon: "🏃‍♂️", 
                title: "Wellness Complex", 
                desc: "State-of-the-art sports facilities, fitness centers, meditation spaces, and recreational activities.",
                gradient: "from-orange-600/20 to-amber-600/20",
                border: "border-orange-400/30"
              },
              { 
                icon: "🌐", 
                title: "Smart Campus Network", 
                desc: "Ultra-fast Wi-Fi 6E, IoT integration, smart room controls, and seamless connectivity throughout campus.",
                gradient: "from-teal-600/20 to-green-600/20",
                border: "border-teal-400/30"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className={`group relative p-8 bg-gradient-to-br ${feature.gradient} backdrop-blur-xl border ${feature.border} rounded-3xl hover:scale-105 transition-all duration-700 hover:shadow-2xl animate-fade-in-up`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-400/20 to-orange-300/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700 blur" />
                
                <div className="relative z-10">
                  <div className="text-6xl mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                    {feature.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-200 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                    {feature.desc}
                  </p>
                  
                  <div className="mt-6 w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-amber-400 to-orange-300 transition-all duration-700" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Premium About Section */}
      <div id="about" className="relative py-32 bg-gradient-to-br from-white via-amber-50 to-orange-50 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-100/20 to-orange-100/20" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 animate-fade-in-up">
            <div className="inline-flex items-center bg-gradient-to-r from-amber-400/20 to-orange-300/20 backdrop-blur-xl border border-amber-400/30 rounded-full px-6 py-2 mb-8">
              <span className="text-amber-700 font-medium tracking-wider text-sm uppercase">About Excellence</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 via-amber-700 to-gray-900 bg-clip-text text-transparent">
                About GEC Vaishali
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-orange-300 mx-auto rounded-full" />
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-in-left">
              <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Excellence in Engineering Education
              </h3>
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p className="text-lg">
                  Government Engineering College (GEC), Vaishali was established in 2018 by the 
                  Government of Bihar under the Department of Science, Technology and Technical Education. 
                  Located in proximity to Patna, our college has rapidly gained recognition as an 
                  outstanding educational institution.
                </p>
                <p className="text-lg">
                  From humble beginnings with 240 students across four undergraduate branches, 
                  we have expanded to offer seven B.Tech programs with 420 students and 
                  five M.Tech programs with 102 students under Principal Prof. Anant Kumar's leadership.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mt-12">
                {[
                  { number: "420", label: "B.Tech Students", color: "from-blue-500 to-cyan-500" },
                  { number: "102", label: "M.Tech Students", color: "from-emerald-500 to-teal-500" },
                  { number: "15 LPA", label: "Highest Package", color: "from-amber-500 to-orange-500" },
                  { number: "60%", label: "Placement Rate", color: "from-purple-500 to-indigo-500" }
                ].map((stat, index) => (
                  <div 
                    key={index}
                    className="group text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-500 animate-counter-up border border-white/50"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className={`text-4xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300`}>
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600 font-medium uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="animate-slide-in-right">
              <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Departments & Programs
              </h3>
              <div className="space-y-6">
                {[
                  { 
                    title: "B.Tech Programs", 
                    desc: "Civil Engineering, Mechanical Engineering, Electrical Engineering, Electronics & Communication, Computer Science & Engineering, IoT",
                    icon: "🎓",
                    gradient: "from-blue-500/10 to-cyan-500/10",
                    border: "border-blue-400/30"
                  },
                  { 
                    title: "M.Tech Programs", 
                    desc: "Five specialized postgraduate programs across different engineering disciplines",
                    icon: "📚",
                    gradient: "from-emerald-500/10 to-teal-500/10",
                    border: "border-emerald-400/30"
                  },
                  { 
                    title: "Training & Placement", 
                    desc: "Active T&P cell with industry connections, mock interviews, resume building workshops",
                    icon: "💼",
                    gradient: "from-purple-500/10 to-indigo-500/10",
                    border: "border-purple-400/30"
                  }
                ].map((program, index) => (
                  <div 
                    key={index}
                    className={`group p-6 bg-gradient-to-r ${program.gradient} backdrop-blur-sm rounded-2xl border ${program.border} hover:shadow-xl transform hover:scale-102 transition-all duration-500 animate-fade-in-up`}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                        {program.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 mb-3 text-xl group-hover:text-amber-600 transition-colors duration-300">
                          {program.title}
                        </h4>
                        <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                          {program.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Notices Section */}
      <div id="notices" className="relative py-32 bg-gradient-to-br from-slate-900 via-gray-900 to-black overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-0 w-96 h-96 bg-gradient-to-r from-amber-400/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-gradient-to-l from-orange-400/10 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="text-center mb-20 animate-fade-in-up">
            <div className="inline-flex items-center bg-gradient-to-r from-amber-400/10 to-orange-300/10 backdrop-blur-xl border border-amber-400/20 rounded-full px-6 py-2 mb-8">
              <span className="text-amber-300 font-medium tracking-wider text-sm uppercase">Latest Updates</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-amber-200 to-white bg-clip-text text-transparent">
                Latest Notices
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-orange-300 mx-auto rounded-full" />
          </div>
          
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden border border-white/10 animate-slide-in-up">
            <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-white p-8">
              <h3 className="text-2xl font-bold flex items-center">
                <span className="animate-pulse mr-4 text-3xl">📢</span>
                Hostel Notice Board
                <div className="ml-auto w-3 h-3 bg-green-400 rounded-full animate-pulse" />
              </h3>
              <p className="text-amber-100 mt-2 font-light">Real-time updates and announcements</p>
            </div>
            
            <div className="p-8">
              <div className="space-y-8">
                {[
                  { 
                    title: "Room Allocation for New Session 2025-26", 
                    desc: "Room allocation process begins from October 1st. Students are required to submit their preference forms online through the hostel management portal.", 
                    date: "Sept 25, 2025", 
                    color: "blue",
                    icon: "🏠",
                    priority: "high"
                  },
                  { 
                    title: "Hostel Fee Payment Deadline", 
                    desc: "Annual hostel fees (₹57,250) must be paid by October 15th. Late fee charges will apply after the deadline. Payment can be made online or at the accounts office.", 
                    date: "Sept 20, 2025", 
                    color: "green",
                    icon: "💰",
                    priority: "urgent"
                  },
                  { 
                    title: "Mess Menu Update", 
                    desc: "New mess menu implemented from October 1st with improved variety of meals including regional cuisines. Feedback forms available at mess counters.", 
                    date: "Sept 18, 2025", 
                    color: "orange",
                    icon: "🍽️",
                    priority: "medium"
                  },
                  { 
                    title: "Maintenance Schedule", 
                    desc: "Routine maintenance work in hostels from September 30th to October 2nd. Water and electricity may be interrupted during specified hours.", 
                    date: "Sept 15, 2025", 
                    color: "red",
                    icon: "🔧",
                    priority: "high"
                  }
                ].map((notice, index) => (
                  <div 
                    key={index}
                    className={`group relative p-6 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-amber-400/30 hover:shadow-xl transition-all duration-500 animate-slide-in-right`}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                          {notice.icon}
                        </div>
                        <div className={`mt-2 px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                          notice.priority === 'urgent' ? 'bg-red-500 text-white animate-pulse' :
                          notice.priority === 'high' ? 'bg-amber-500 text-black' :
                          'bg-gray-500 text-white'
                        }`}>
                          {notice.priority}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-bold text-white text-lg group-hover:text-amber-200 transition-colors duration-300">
                            {notice.title}
                          </h4>
                          <span className="text-sm text-gray-400 ml-4 whitespace-nowrap font-medium">
                            {notice.date}
                          </span>
                        </div>
                        <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                          {notice.desc}
                        </p>
                      </div>
                    </div>
                    
                    <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-amber-400 to-orange-300 transition-all duration-700" />
                  </div>
                ))}
              </div>
              
              <div className="mt-12 text-center">
                <button className="group relative overflow-hidden bg-gradient-to-r from-amber-400 via-orange-300 to-amber-400 text-black px-10 py-4 rounded-full font-bold text-lg tracking-wide transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/25 hover:scale-105">
                  <span className="relative z-10 flex items-center">
                    View All Notices
                    <svg className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Contact Section */}
      <div id="contact" className="relative py-32 bg-gradient-to-br from-white via-amber-50 to-orange-50 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-100/20 to-orange-100/20" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 animate-fade-in-up">
            <div className="inline-flex items-center bg-gradient-to-r from-amber-400/20 to-orange-300/20 backdrop-blur-xl border border-amber-400/30 rounded-full px-6 py-2 mb-8">
              <span className="text-amber-700 font-medium tracking-wider text-sm uppercase">Get In Touch</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 via-amber-700 to-gray-900 bg-clip-text text-transparent">
                Contact Us
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-orange-300 mx-auto rounded-full" />
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="animate-slide-in-left">
              <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Get in Touch
              </h3>
              <div className="space-y-8">
                {[
                  { 
                    icon: "📍", 
                    title: "Address", 
                    content: "Government Engineering College, Vaishali\nShyampur, Mansurpur, Bidupur, Vaishali - 844115",
                    gradient: "from-blue-500/10 to-cyan-500/10",
                    border: "border-blue-400/30"
                  },
                  { 
                    icon: "📞", 
                    title: "Phone Numbers", 
                    content: "Administrative: 06229-297002\nAdmission: 7677159801, 8404910378\nHostel: 7033690577, 9934940716",
                    gradient: "from-emerald-500/10 to-teal-500/10",
                    border: "border-emerald-400/30"
                  },
                  { 
                    icon: "📧", 
                    title: "Email", 
                    content: "principalgecvaishali@gmail.com\ngec-vaishali-bih@gov.in",
                    gradient: "from-purple-500/10 to-indigo-500/10",
                    border: "border-purple-400/30"
                  }
                ].map((contact, index) => (
                  <div 
                    key={index}
                    className={`group p-6 bg-gradient-to-r ${contact.gradient} backdrop-blur-sm rounded-2xl border ${contact.border} hover:shadow-xl transition-all duration-500 animate-fade-in-up`}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="text-3xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                        {contact.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 mb-3 text-xl group-hover:text-amber-600 transition-colors duration-300">
                          {contact.title}
                        </h4>
                        <p className="text-gray-600 whitespace-pre-line leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                          {contact.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="animate-slide-in-right">
              <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Quick Contact
              </h3>
              <form className="space-y-6">
                {[
                  { placeholder: "Your Name", type: "text" },
                  { placeholder: "Your Email", type: "email" },
                  { placeholder: "Your Phone", type: "tel" }
                ].map((field, index) => (
                  <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                    <input 
                      type={field.type}
                      placeholder={field.placeholder}
                      className="w-full p-4 bg-white/80 backdrop-blur-sm border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300 transform focus:scale-105 shadow-lg focus:shadow-xl"
                    />
                  </div>
                ))}
                
                <div className="animate-fade-in-up" style={{ animationDelay: "300ms" }}>
                  <textarea 
                    placeholder="Your Message" 
                    rows={6}
                    className="w-full p-4 bg-white/80 backdrop-blur-sm border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300 transform focus:scale-105 resize-none shadow-lg focus:shadow-xl"
                  />
                </div>
                
                <button 
                  type="submit"
                  className="group relative overflow-hidden w-full bg-gradient-to-r from-amber-400 via-orange-300 to-amber-400 text-black p-4 rounded-xl font-bold text-lg tracking-wide transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/25 hover:scale-105 animate-fade-in-up"
                  style={{ animationDelay: "400ms" }}
                >
                  <span className="relative z-10 flex items-center justify-center">
                    Send Message
                    <svg className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                </button>
              </form>
            </div>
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

      {/* Premium Footer */}
      <footer className="relative bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-amber-400/5 to-orange-400/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-amber-400/5 to-orange-400/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="mb-12 animate-fade-in-up">
            <div className="w-20 h-20 bg-gradient-to-br from-amber-400 via-orange-300 to-amber-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl animate-pulse-gold">
              <span className="text-black font-bold text-2xl">🏛️</span>
            </div>
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-white via-amber-200 to-white bg-clip-text text-transparent">
              GEC Vaishali Hostel
            </h3>
            <p className="text-gray-400 font-light text-lg">Excellence in Engineering Education</p>
          </div>
          
          <div className="mb-12 animate-fade-in-up delay-200">
            <p className="text-gray-300 text-lg mb-2">
              © 2025 GEC Vaishali Hostel Management System. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Crafted with ❤️ for educational excellence
            </p>
          </div>
          
          <div className="flex justify-center space-x-12 animate-fade-in-up delay-400">
            {["Privacy Policy", "Terms of Service", "Support"].map((link, index) => (
              <a 
                key={link}
                href="#" 
                className="group relative text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110 font-medium"
              >
                {link}
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-amber-400 to-orange-300 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Custom Premium CSS */}
      <style jsx>{`
        @keyframes float-luxury {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-20px) rotate(5deg); }
          50% { transform: translateY(-10px) rotate(-3deg); }
          75% { transform: translateY(-15px) rotate(2deg); }
        }
        
        @keyframes luxury-gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes luxury-gradient-delayed {
          0%, 100% { background-position: 100% 50%; }
          50% { background-position: 0% 50%; }
        }
        
        @keyframes pulse-gold {
          0%, 100% { opacity: 1; box-shadow: 0 0 30px rgba(251, 191, 36, 0.4); }
          50% { opacity: 0.8; box-shadow: 0 0 60px rgba(251, 191, 36, 0.6); }
        }
        
        @keyframes luxury-badge {
          0% { transform: translateY(20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes scroll-indicator {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(12px); opacity: 0; }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) translateX(-50%); }
          50% { transform: translateY(-10px) translateX(-50%); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes slide-in-up {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes counter-up {
          from { opacity: 0; transform: scale(0.5); }
          to { opacity: 1; transform: scale(1); }
        }

        .animate-float-luxury { animation: float-luxury 6s ease-in-out infinite; }
        .animate-luxury-gradient { animation: luxury-gradient 8s ease infinite; background-size: 200% 200%; }
        .animate-luxury-gradient-delayed { animation: luxury-gradient-delayed 8s ease infinite; background-size: 200% 200%; }
        .animate-pulse-gold { animation: pulse-gold 3s ease-in-out infinite; }
        .animate-luxury-badge { animation: luxury-badge 1s ease-out; }
        .animate-scroll-indicator { animation: scroll-indicator 2s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-slide-in-left { animation: slide-in-left 0.8s ease-out; }
        .animate-slide-in-right { animation: slide-in-right 0.8s ease-out; }
        .animate-slide-in-up { animation: slide-in-up 0.8s ease-out; }
        .animate-counter-up { animation: counter-up 0.6s ease-out; }
        
        .delay-200 { animation-delay: 200ms; }
        .delay-400 { animation-delay: 400ms; }
        .delay-500 { animation-delay: 500ms; }
        .delay-700 { animation-delay: 700ms; }
        .delay-1000 { animation-delay: 1000ms; }
        .delay-1200 { animation-delay: 1200ms; }
        
        .bg-luxury-pattern {
          background-image: radial-gradient(circle at 2px 2px, rgba(251, 191, 36, 0.15) 2px, transparent 0);
          background-size: 40px 40px;
        }
        
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}
