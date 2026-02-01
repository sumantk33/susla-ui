import { useState } from "react";
import { APIProvider } from "@core/ui";
import { PAGE_ROUTES } from "@/config/routes";
import { API_BASE_URL } from "@/config/api-routes";
import { HandCoins, Leaf, Linkedin, PhoneCall, Play, ShieldHalf, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [activeTab, setActiveTab] = useState<"admin" | "teacher" | "student">("admin");

  const handleTabClick = (tab: "admin" | "teacher" | "student") => {
    setActiveTab(tab);
  };

  return (
    <APIProvider
      redirectPath={PAGE_ROUTES.LANDING}
      tokenKey="token"
      baseURL={API_BASE_URL}
    >
      <div className="bg-gray-50 font-sans antialiased">
        <title>Susla</title>
        <meta name="author" content="Susla" />
        <meta name="keywords" content={"Susla, School Management"} />

        <nav className="sticky top-0 z-50 bg-white shadow-md py-4">
          <div className="container mx-auto px-6 flex justify-between items-center">
            <div className="text-3xl font-black text-blue-800 tracking-tighter italic">RAMAYAK</div>
            <div className="hidden lg:flex space-x-8 font-bold text-gray-600">
              <a href="#features" className="hover:text-blue-600">Features</a>
              <a href="#dashboards" className="hover:text-blue-600">Portals</a>
              <a href="#pricing" className="hover:text-blue-600">Pricing</a>
              <a href="#" className="hover:text-blue-600">Mobile App</a>
            </div>
            <div className="flex items-center space-x-5">
              <Link to={PAGE_ROUTES.ADMIN.LOGIN} className="text-sm font-bold text-gray-500 hover:text-blue-600">Staff/Parent Login</Link>
              <a href="#" className="bg-[#facc15] text-blue-900 px-6 py-2 rounded-lg font-black shadow-lg hover:bg-yellow-500 transition">BOOK A DEMO</a>
            </div>
          </div>
        </nav>

        <header className="text-white py-20 lg:py-32 bg-linear-to-r from-[#1e3a8a] to-[#3b82f6]" >
          <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
              <h1 className="text-5xl lg:text-6xl font-extrabold leading-none mb-6">Manage Your Entire Campus with One <span className="text-yellow-400">Intelligent Pulse.</span></h1>
              <p className="text-xl opacity-90 mb-10">From seamless admissions to automated grading and fee management. Ramayak simplifies school administration so you can focus on Student Success.</p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-xl font-black text-lg shadow-2xl hover:bg-yellow-500 transition">Get Started for Free</button>
                <button className="bg-transparent border-2 border-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-900 transition flex items-center">
                  <Play className="mr-2 text-yellow-400" /> Watch 2-Min Demo
                </button>
              </div>
            </div>
            <div className="lg:w-1/2">
              <img src="https://img.freepik.com/free-vector/modern-dashboard-template-with-flat-design_23-2147908226.jpg" alt="Ramayak Command Center Dashboard" className="rounded-3xl shadow-2xl border-4 border-white/20" />
            </div>
          </div>
        </header>

        <section className="bg-white py-10 border-b">
          <div className="container mx-auto px-6">
            <p className="text-center font-bold text-gray-400 uppercase tracking-widest text-sm mb-6">Empowering 500+ Schools and 200,000+ Students Nationwide</p>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale">
              <span className="text-2xl font-black">ACADEMY PLUS</span>
              <span className="text-2xl font-black">GLOBAL SCHOOL</span>
              <span className="text-2xl font-black">ST. PETERS</span>
              <span className="text-2xl font-black">ELITE INST.</span>
            </div>
          </div>
        </section>


        <section id="features" className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold mb-4">Powerful Features, Zero Complexity</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">Everything you need to run a modern school, without the need for an IT degree.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition group">
                <ShieldHalf className="text-4xl text-blue-600 mb-6" />
                <h3 className="text-xl font-bold mb-3">Command Center</h3>
                <p className="text-gray-500 text-sm">Real-time 'vitals' dashboard for Principals: tracking admissions, collections, and staff performance at a glance.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition group">
                <HandCoins className="text-4xl text-green-600 mb-6" />
                <h3 className="text-xl font-bold mb-3">Automated Finance</h3>
                <p className="text-gray-500 text-sm">Online fee portals and Tally integration. 100% error-proof accounting and automated reconciliation.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition group">
                <Leaf className="text-4xl text-purple-600 mb-6" />
                <h3 className="text-xl font-bold mb-3">Paperless Pedagogy</h3>
                <p className="text-gray-500 text-sm">Full LMS: digital homework, exams, and auto-generated report cards. Save costs and the environment.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition group">
                <PhoneCall className="text-4xl text-orange-600 mb-6" />
                <h3 className="text-xl font-bold mb-3">Parent Trust</h3>
                <p className="text-gray-500 text-sm">Dedicated app keeps parents involved in the child’s journey via real-time notifications and updates.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="dashboards" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Experience the Interface</h2>
              <p className="text-gray-600">Tailored dashboards designed for security and school workflow.</p>
            </div>

            <div className="flex flex-wrap justify-center mb-16 border-b border-gray-100">
              <button
                onClick={() => handleTabClick("admin")}
                className={`px-8 py-5 font-bold text-lg transition border-b-4 cursor-pointer ${activeTab === "admin"
                  ? "text-blue-600 border-blue-600"
                  : "text-gray-400 border-transparent hover:text-gray-600"
                  }`}
              >
                Admin Hub
              </button>
              <button
                onClick={() => handleTabClick("teacher")}
                className={`px-8 py-5 font-bold text-lg transition border-b-4 cursor-pointer ${activeTab === "teacher"
                  ? "text-blue-600 border-blue-600"
                  : "text-gray-400 border-transparent hover:text-gray-600"
                  }`}
              >
                Teacher Suite
              </button>
              <button
                onClick={() => handleTabClick("student")}
                className={`px-8 py-5 font-bold text-lg transition border-b-4 cursor-pointer ${activeTab === "student"
                  ? "text-blue-600 border-blue-600"
                  : "text-gray-400 border-transparent hover:text-gray-600"
                  }`}
              >
                Student/Parent
              </button>
            </div>

            {activeTab === "admin" && (
              <div className="tab-content transition-all">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div>
                    <h3 className="text-3xl font-bold mb-8 text-blue-800 underline decoration-blue-200 decoration-4 underline-offset-8">
                      Centralized Control
                    </h3>
                    <ul className="space-y-6">
                      <li className="flex items-start">
                        <div className="bg-blue-100 p-2 rounded-lg mr-4 mt-1">
                          <i className="fa-solid fa-users-cog text-blue-600"></i>
                        </div>
                        <span>
                          <strong>Entity Management:</strong> Add/manage students and staff. Effortlessly allot classes, teachers, and subjects in seconds.
                        </span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-blue-100 p-2 rounded-lg mr-4 mt-1">
                          <i className="fa-solid fa-calendar-alt text-blue-600"></i>
                        </div>
                        <span>
                          <strong>Master Scheduling:</strong> Intelligent timetable builder for all classes. Automated teacher assignment without scheduling conflicts.
                        </span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-blue-100 p-2 rounded-lg mr-4 mt-1">
                          <i className="fa-solid fa-clipboard-list text-blue-600"></i>
                        </div>
                        <span>
                          <strong>Official Declarations:</strong> Manage library circulation, set exam timetables, and authorize final result publication.
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-gray-100 rounded-3xl p-4 shadow-inner">
                    <img
                      src="https://via.placeholder.com/600x400/1e40af/ffffff?text=Admin+Master+Timetable+Dashboard"
                      className="rounded-2xl shadow-xl w-full"
                      alt="Admin View"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "teacher" && (
              <div className="tab-content transition-all">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div>
                    <h3 className="text-3xl font-bold mb-8 text-indigo-800 underline decoration-indigo-200 decoration-4 underline-offset-8">
                      Educator&apos;s Power Tool
                    </h3>
                    <ul className="space-y-6">
                      <li className="flex items-start">
                        <div className="bg-indigo-100 p-2 rounded-lg mr-4 mt-1">
                          <i className="fa-solid fa-lock text-indigo-600"></i>
                        </div>
                        <span>
                          <strong>The 3-Hour Integrity Rule:</strong> Teachers can upload attendance/marks instantly but can only edit them within a <strong>3-hour window</strong>. Post-window edits require Admin authorization.
                        </span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-indigo-100 p-2 rounded-lg mr-4 mt-1">
                          <i className="fa-solid fa-tasks text-indigo-600"></i>
                        </div>
                        <span>
                          <strong>Dynamic Assignments:</strong> Assign homework to the whole class or send differentiated assignments to specific student groups for personalized learning.
                        </span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-indigo-100 p-2 rounded-lg mr-4 mt-1">
                          <i className="fa-solid fa-chart-bar text-indigo-600"></i>
                        </div>
                        <span>
                          <strong>Test Management:</strong> Batch-upload marks for different tests and track class-wide performance trends over time.
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-gray-100 rounded-3xl p-4 shadow-inner">
                    <img
                      src="https://via.placeholder.com/600x400/4338ca/ffffff?text=Teacher+Assignment+Dashboard"
                      className="rounded-2xl shadow-xl w-full"
                      alt="Teacher View"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "student" && (
              <div className="tab-content transition-all">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div>
                    <h3 className="text-3xl font-bold mb-8 text-purple-800 underline decoration-purple-200 decoration-4 underline-offset-8">
                      Student & Parent Portal
                    </h3>
                    <ul className="space-y-6">
                      <li className="flex items-start">
                        <div className="bg-purple-100 p-2 rounded-lg mr-4 mt-1">
                          <i className="fa-solid fa-user-graduate text-purple-600"></i>
                        </div>
                        <span>
                          <strong>Live Academics:</strong> Instant access to check marks, real-time attendance percentages, and digital report cards.
                        </span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-purple-100 p-2 rounded-lg mr-4 mt-1">
                          <i className="fa-solid fa-pencil-ruler text-purple-600"></i>
                        </div>
                        <span>
                          <strong>Learning Hub:</strong> Check daily homework, download assignments assigned by teachers, and view upcoming exam schedules.
                        </span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-purple-100 p-2 rounded-lg mr-4 mt-1">
                          <i className="fa-solid fa-bell text-purple-600"></i>
                        </div>
                        <span>
                          <strong>Stay Notified:</strong> Receive official school notices, library overdue alerts, and timetable changes directly on your phone.
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-gray-100 rounded-3xl p-4 shadow-inner">
                    <img
                      src="https://via.placeholder.com/600x400/7c3aed/ffffff?text=Student+Learning+Portal"
                      className="rounded-2xl shadow-xl w-full"
                      alt="Student View"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="bg-linear-to-r from-[#1e3a8a] to-[#3b82f6] py-24 text-center text-white ">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8">Ready to Digitize Your Institution?</h2>
            <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">Join the future of education management. Deploy Ramayak in your school in less than 48 hours.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button className="bg-white text-blue-700 px-12 py-5 rounded-full font-black text-xl hover:bg-gray-100 transition shadow-2xl">Get Started Free</button>
              <button className="bg-blue-800 text-white border border-blue-400 px-12 py-5 rounded-full font-black text-xl hover:bg-blue-900 transition">Talk to Sales</button>
            </div>
          </div>
        </section>

        <footer className="bg-gray-950 text-gray-400 py-16">
          <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-1">
              <div className="text-3xl font-black text-white mb-6 tracking-tighter italic">RAMAYAK</div>
              <p className="text-sm leading-relaxed">The most trusted ERP for modern educational institutions worldwide. Built for security, designed for users.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-blue-500">Admin Portal</a></li>
                <li><a href="#" className="hover:text-blue-500">Teacher Portal</a></li>
                <li><a href="#" className="hover:text-blue-500">Student Portal</a></li>
                <li><a href="#" className="hover:text-blue-500">Parent Mobile App</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Compliance</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-blue-500">Data Security</a></li>
                <li><a href="#" className="hover:text-blue-500">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-500">GDPR Compliant</a></li>
                <li><a href="#" className="hover:text-blue-500">SLA Agreement</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Contact Us</h4>
              <p className="text-sm mb-4">24/7 Support Hotline:<br /><span className="text-white font-bold">+1 (800) RAMAYAK</span></p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition"><Linkedin className="text-white" /></a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition"><Twitter className="text-white" /></a>
              </div>
            </div>
          </div>
          <div className="container mx-auto px-6 mt-16 pt-8 border-t border-gray-900 text-center text-xs">
            &copy; 2026 Ramayak Technologies. All Rights Reserved.
          </div>
        </footer>
      </div>
    </APIProvider>
  );
};

export default HomePage;
