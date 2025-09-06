import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Download, ChevronDown, Calendar, Building, GraduationCap, Code, Users, Globe, Award } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'experience', 'education', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      setActiveSection(current || '');
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = '/cv/CV ATS Sugeng Pangestu Final.pdf';
    link.download = 'CV ATS Sugeng Pangestu Final.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const skills = {
    technical: [
      { name: 'SAP', level: 90 },
      { name: 'Microsoft Dynamics', level: 85 },
      { name: 'Microsoft Excel (Advanced)', level: 95 },
      { name: 'Tableau', level: 80 }
    ],
    soft: [
      { name: 'Communication', level: 90 },
      { name: 'Teamwork', level: 95 },
      { name: 'Problem Solving', level: 90 },
      { name: 'Adaptability', level: 85 },
      { name: 'Analytic Prowess', level: 95 }
    ],
    languages: [
      { name: 'Indonesian', level: 100 },
      { name: 'English', level: 85 }
    ]
  };

  const workExperience = [
    {
      title: 'Finance & Accounting Analyst',
      period: 'Feb 2025 - Present',
      responsibilities: [
        'Manage the periodic closing process of statutory financial statements',
        'Coach and develop the team of junior staff',
        'Ensure appropriate controls and efficient processes are in place to support the quality of financial statements'
      ]
    },
    {
      title: 'Finance & Accounting Staff',
      period: 'Feb 2023 - Feb 2025',
      responsibilities: [
        'Reviewing payment attachments and determining applicable taxes according to prevailing regulations',
        'Recording and analyzing whether the billing aligns with established standards',
        'Assisting in the preparation of monthly financial statements',
        'Inputting journal entries using ERP systems such as Microsoft Dynamics and SAP'
      ]
    },
    {
      title: 'Tax Internship',
      period: 'Nov 2022 - Jan 2023',
      responsibilities: [
        'Issued SPPT letters as confirmation of customer payments',
        'Compute PPN and PPh, supplying the necessary data for consumers to remit SPPT payments',
        'Submit validated documents to the KPP (Tax Service Office) and process cancellations for data validation errors'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="font-bold text-xl text-slate-800">Sugeng Pangestu</div>
            <div className="hidden md:flex space-x-8">
              {['About', 'Experience', 'Education', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-blue-600 ${
                    activeSection === item.toLowerCase()
                      ? 'text-blue-600 border-b-2 border-blue-600 pb-1'
                      : 'text-slate-600'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-600 to-teal-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                SP
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-4">
                Sugeng Pangestu
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 mb-8">
                Finance & Accounting Analyst
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-slate-600 mb-8">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-600" />
                <span>may.gate12@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-blue-600" />
                <span>+62 882-9025-5843</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                <span>West Jakarta, Jakarta City</span>
              </div>
            </div>

            <button
              onClick={downloadCV}
              className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-3 rounded-full font-medium hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 mx-auto"
            >
              <Download className="w-5 h-5" />
              Download CV
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Professional Summary</h2>
          <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-2xl p-8 border border-blue-100">
            <p className="text-lg text-slate-700 leading-relaxed">
              Results-oriented professional with over 2 years of experience in managing financial statements and reporting.
              Possesses advanced proficiency in utilizing ERP systems, including SAP, for efficient financial operations.
              Demonstrates exceptional expertise in advanced Excel skills for comprehensive data analysis and detailed
              financial reporting. Adept at transforming raw financial data into actionable insights, ensuring accuracy and compliance.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Work Experience</h2>
          <div className="space-y-8">
            {workExperience.map((job, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow duration-200 border border-slate-100">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">{job.title}</h3>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar className="w-4 h-4" />
                      <span className="font-medium">{job.period}</span>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      <Building className="w-3 h-3 mr-1" />
                      Finance & Accounting
                    </span>
                  </div>
                </div>
                <ul className="space-y-3">
                  {job.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-700">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Education</h2>
          <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-8 border border-teal-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-semibold text-slate-800 mb-2">Bachelor of Accounting</h3>
                <p className="text-lg text-slate-700 mb-2">University of Trisakti</p>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar className="w-4 h-4" />
                    <span>Sept 2017 - Feb 2022</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-slate-700">Major in Finance</span>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-orange-600" />
                      <span className="font-semibold text-slate-800">CGPA: 3.09/4.0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Skills & Expertise</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Technical Skills */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Code className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Technical Skills</h3>
              </div>
              <div className="space-y-4">
                {skills.technical.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                      <span className="text-sm text-slate-600">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 to-teal-600 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Soft Skills</h3>
              </div>
              <div className="space-y-4">
                {skills.soft.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                      <span className="text-sm text-slate-600">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-teal-600 to-blue-600 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Languages</h3>
              </div>
              <div className="space-y-4">
                {skills.languages.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">
                        {skill.name} {skill.name === 'Indonesian' ? '(Native)' : '(Fluent)'}
                      </span>
                      <span className="text-sm text-slate-600">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-orange-600 to-red-600 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Get In Touch</h2>
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-white text-center">
            <p className="text-lg mb-8">Ready to discuss opportunities or collaborate on finance and accounting projects?</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a href="mailto:may.gate12@gmail.com" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 px-6 py-3 rounded-full transition-all duration-200 flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Send Email
              </a>
              <a href="tel:+6288290255843" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 px-6 py-3 rounded-full transition-all duration-200 flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-slate-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-slate-400">© 2025 Sugeng Pangestu. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;