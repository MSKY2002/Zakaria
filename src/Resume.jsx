import React, { useState, useEffect } from 'react';
import profileImage from '../public/Zakaria.jpg';

const Resume = () => {
  const [activeTab, setActiveTab] = useState('about');
  const [darkMode, setDarkMode] = useState(false);

  // Initialize dark mode based on system preference or saved preference
  useEffect(() => {
    const isDarkMode = localStorage.getItem('darkMode') === 'true' ||
      (!('darkMode' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);

    setDarkMode(isDarkMode);
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode);
    document.documentElement.classList.toggle('dark', newDarkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-black text-green-400' : 'bg-gray-50 text-gray-800'}`}>
      {/* Header */}
      <header className={`shadow-sm border-b transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-green-600' : 'bg-white border-gray-200'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <h1 className={`text-2xl sm:text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Muhammad Zakaria</h1>
              <p className={darkMode ? 'text-green-300' : 'text-gray-600'}>Microwave Planning / Integration Engineer</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-4">
              {/* Dark/Light Mode Toggle Button */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-full transition-colors duration-300 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-400 hover:bg-gray-300'}`}
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 01-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
              <div className="flex flex-wrap gap-2">
                <a href="https://www.linkedin.com/in/engr-m-zakaria" className={`px-3 py-2 rounded flex items-center transition-colors duration-300 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}>
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.920-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
                <a href="mailto:engmuhammadzakaria563@gmail.com" className={`px-3 py-2 rounded flex items-center transition-colors duration-300 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}>
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-1/3">
            <div className={`rounded-lg border p-6 mb-6 transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-green-800' : 'bg-white border-gray-200'}`}>
              <div className="text-center mb-4">
                <div className={`rounded-full mx-auto mb-4 w-32 h-32 flex items-center justify-center overflow-hidden border-2 ${darkMode ? 'bg-gray-800 border-green-600' : 'bg-gray-100 border-gray-400'}`}>
                  <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                </div>
                <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Muhammad Zakaria</h2>
                <p className={darkMode ? 'text-green-300' : 'text-gray-600'}>Microwave Planning / Integration  Engineer</p>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className={`font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Contact Information</h3>
                  <ul className="mt-2 space-y-2">
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                      </svg>
                      <span>(+92) 3435504636</span>
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                      </svg>
                      <span>engmuhammadzakaria563@gmail.com</span>
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                      <span>Chappargram, 21040 Battagram (Pakistan)</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className={`font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Links</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a
                      href="https://wa.me/923435504636"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-3 py-1 rounded text-sm flex items-center transition-colors duration-300 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
                    >
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M20.52 3.48A11.93 11.93 0 0 0 12.04 0C5.4 0 .02 5.37.02 11.99c0 2.12.56 4.18 1.63 5.98L0 24l6.23-1.62a11.98 11.98 0 0 0 5.8 1.48h.01c6.63 0 12.01-5.37 12.01-11.99 0-3.2-1.25-6.21-3.53-8.39zM12.04 21.54c-1.85 0-3.65-.5-5.22-1.44l-.37-.22-3.69.96.99-3.6-.24-.37a9.6 9.6 0 0 1-1.5-5.17c0-5.32 4.33-9.65 9.65-9.65 2.58 0 5 1 6.83 2.82a9.58 9.58 0 0 1 2.82 6.83c0 5.32-4.33 9.64-9.65 9.64zm5.3-7.2c-.29-.15-1.71-.84-1.98-.94-.27-.1-.46-.15-.66.15s-.76.94-.94 1.13c-.17.2-.35.22-.64.07-.29-.15-1.22-.45-2.33-1.45-.86-.77-1.44-1.73-1.61-2.02-.17-.29-.02-.45.13-.6.13-.13.29-.35.44-.52.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.59-.91-2.18-.24-.58-.49-.5-.66-.51h-.56c-.2 0-.52.07-.79.37-.27.29-1.04 1.01-1.04 2.48 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.21 5.08 4.5.71.31 1.26.5 1.69.64.71.23 1.36.2 1.87.12.57-.08 1.71-.7 1.95-1.38.24-.68.24-1.26.17-1.38-.07-.12-.26-.2-.54-.35z" />
                      </svg>
                      WhatsApp
                    </a>

                    <a
                      href="https://www.linkedin.com/in/engr-m-zakaria"
                      className={`px-3 py-1 rounded text-sm flex items-center transition-colors duration-300 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}>
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.920-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                      LinkedIn
                    </a>
                  </div>
                </div>
                <div>
                  <h3 className={`font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Nationality</h3>
                  <p className="mt-1">Pakistani</p>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:w-2/3">
            {/* Navigation */}
            <div className={`rounded-lg border p-4 mb-6 overflow-x-auto transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-green-800' : 'bg-white border-gray-200'}`}>
              <nav className="flex space-x-4">
                {['about', 'experience', 'education', 'languages', 'skills'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-md transition-colors duration-300 ${activeTab === tab
                      ? darkMode
                        ? 'bg-green-600 text-white border border-green-600'
                        : 'bg-green-600 text-white border border-gray-300'
                      : darkMode
                        ? 'bg-transparent text-white border border-green-600 hover:bg-green-800'
                        : 'bg-transparent text-black border border-gray-300 hover:bg-gray-200'
                      }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </nav>
            </div>

            {/* Content Section */}
            <div className={`rounded-lg border p-6 w-full transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-green-800' : 'bg-white border-gray-200'}`}>
              {activeTab === 'about' && (
                <div className="w-full">
                  <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>About Myself</h2>
                  <p className={darkMode ? 'text-green-300' : 'text-gray-700'}>
                    I am a Microwave Planning and Integration Engineer at Huawei, specializing in the design, rollout, and optimization of advanced microwave transmission networks. At Huawei, he contributes to large-scale projects that deliver reliable, high-capacity connectivity for operators and enterprises, ensuring seamless communication across diverse environments.

                    His expertise spans link planning, frequency management, path analysis, network integration, and performance optimization, with hands-on experience in deploying and troubleshooting microwave systems. By combining strong technical knowledge with practical field implementation, Muhammad plays a key role in enabling resilient, future-ready communication infrastructures.
                  </p>
                </div>
              )}

              {activeTab === 'experience' && (
                <div className="w-full">
                  <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Work Experience</h2>
                  <div className="mb-6">
                    <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Microwave Integration Engineer</h3>
                    <h4 className={`text-lg ${darkMode ? 'text-green-400' : 'text-green-600'}`}>Huawei [26/02/2024 – Current]</h4>
                    <p className={darkMode ? 'text-green-300' : 'text-gray-700'}>City: Islamabad | Country: Pakistan</p>
                    <p className={darkMode ? 'text-green-300' : 'text-gray-700'}>Website: <a href="https://hillcrest.com.pk/" className={`hover:underline ${darkMode ? 'text-green-400' : 'text-green-600'}`}>https://hillcrest.com.pk/</a></p>
                    <p className={darkMode ? 'text-green-300' : 'text-gray-700'}>Email: hillcrest.operation.team@huawei-partners.com</p>
                    <p className={`mt-2 ${darkMode ? 'text-green-300' : 'text-gray-700'}`}>Department: Microwave - Business/sector: Information and communication</p>
                    <ul className={`mt-2 list-disc list-inside space-y-1 ${darkMode ? 'text-green-300' : 'text-gray-700'}`}>
                      <li>Survey and Planning for microwave system</li>
                      <li>Designing for microwave system</li>
                      <li>Integration for microwave system</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'education' && (
                <div className="w-full">
                  <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Education and Training</h2>
                  <div className="mb-6">
                    <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Bachelor of Science in Electrical Engineering</h3>
                    <h4 className={`text-lg ${darkMode ? 'text-green-400' : 'text-green-600'}`}>University of Engineering and Technology [23/09/2019 – 02/11/2023]</h4>
                    <p className={darkMode ? 'text-green-300' : 'text-gray-700'}>City: Peshawar | Country: Pakistan</p>
                    <p className={darkMode ? 'text-green-300' : 'text-gray-700'}>Website: <a href="https://www.uetpeshawar.edu.pk" className={`hover:underline ${darkMode ? 'text-green-400' : 'text-green-600'}`}>www.uetpeshawar.edu.pk</a></p>
                    <p className={darkMode ? 'text-green-300' : 'text-gray-700'}>Field(s) of study: Electrical Communication</p>
                    <p className={darkMode ? 'text-green-300' : 'text-gray-700'}>Final grade: 3.07 out of 4</p>
                    <p className={`mt-2 ${darkMode ? 'text-green-300' : 'text-gray-700'}`}>Thesis: Designing of MIMO antenna for 5G wireless communication</p>
                    <div className="mt-4">
                      <h5 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Relevant Courses:</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                        <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Computer Programming</span>
                        <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Circuit Theory</span>
                        <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Computer Networking</span>
                        <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Mobile Communication</span>
                        <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Data Communication</span>
                        <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Signal and System</span>
                        <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Digital Signal Processing</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'languages' && (
                <div className="w-full">
                  <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Language Skills</h2>
                  <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>English</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className={`font-medium mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>LISTENING</h4>
                      <div className={`w-full rounded-full h-2.5 ${darkMode ? 'bg-gray-800' : 'bg-gray-300'}`}>
                        <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <span className={`text-sm ${darkMode ? 'text-green-300' : 'text-gray-600'}`}>B2 Level</span>
                    </div>
                    <div>
                      <h4 className={`font-medium mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>READING</h4>
                      <div className={`w-full rounded-full h-2.5 ${darkMode ? 'bg-gray-800' : 'bg-gray-300'}`}>
                        <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <span className={`text-sm ${darkMode ? 'text-green-300' : 'text-gray-600'}`}>B2 Level</span>
                    </div>
                    <div>
                      <h4 className={`font-medium mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>WRITING</h4>
                      <div className={`w-full rounded-full h-2.5 ${darkMode ? 'bg-gray-800' : 'bg-gray-300'}`}>
                        <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <span className={`text-sm ${darkMode ? 'text-green-300' : 'text-gray-600'}`}>B2 Level</span>
                    </div>
                    <div>
                      <h4 className={`font-medium mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>SPOKEN INTERACTION</h4>
                      <div className={`w-full rounded-full h-2.5 ${darkMode ? 'bg-gray-800' : 'bg-gray-300'}`}>
                        <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <span className={`text-sm ${darkMode ? 'text-green-300' : 'text-gray-600'}`}>B2 Level</span>
                    </div>
                  </div>
                  <div className={`mt-6 p-4 rounded-lg border ${darkMode ? 'bg-green-900 border-green-800' : 'bg-green-100 border-green-300'}`}>
                    <p className={`text-sm ${darkMode ? 'text-green-300' : 'text-green-800'}`}>
                      <strong className={darkMode ? 'text-white' : 'text-gray-900'}>Language Levels:</strong> A1 and A2: Basic user - B1 and B2: Independent user - C1 and C2: Proficient user
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="w-full">
                  <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Digital Skills</h2>
                  <div className="mb-6">
                    <h3 className={`text-xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Software</h3>
                    <div className="flex flex-wrap gap-2">
                      <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Outlook</span>
                      <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>iRiver</span>
                      <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Microsoft Excel</span>
                      <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>NCE Huawei</span>
                      <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Microsoft Word</span>
                      <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Microsoft Powerpoint</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className={`text-xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Hardware</h3>
                    <div className="flex flex-wrap gap-2">
                      <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Huawei MW: RTN910</span>
                      <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>RTN950</span>
                      <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Wifi configuration</span>
                    </div>
                  </div>

                  <div>
                    <h3 className={`text-xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Other</h3>
                    <div className="flex flex-wrap gap-2">
                      <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Inter-personal skills</span>
                      <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Good Communication and Writing Skills</span>
                      <span className={`px-3 py-2 rounded border ${darkMode ? 'bg-gray-800 text-green-300 border-green-800' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>Project Management</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className={`py-6 mt-2 border-t transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-green-300 border-green-800' : 'bg-gray-100 text-gray-600 border-gray-300'}`}>
        <div className="container mx-auto px-4 text-center">
          <p>© {new Date().getFullYear()} Muhammad Zakaria. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Resume;