import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SignUp from './components/SignUp';
import Login from './components/Login';
import ForgotPassword from './components/ForgotPassword';
import { useAuth } from './contexts/AuthContext';
import { auth } from './config/firebase';

import FoundationWorkshop from './components/FoundationWorkshop';
import BeginnerWorkshop from './components/BeginnerWorkshop';
import SearchPage from './components/SearchPage';
import AccountPage, { PaymentDetailsPage } from './components/AccountPage';
import ProfilePage from './components/ProfilePage';


import AdvanceWorkshop from './components/AdvanceWorkshop';
import TitliHub from './components/TitliHub';
import ContactUs from './components/ContactUs';
import AdminPage from './components/AdminPage';
import AIConsultancyPage from './components/AIConsultancyPage';
import AIServicesPage from './components/AIServicesPage';
import AboutUsPage from './components/AboutUsPage';
import GoogleADKWorkshop from './components/GoogleADKWorkshop';
import OpenAPIToolsPage from './components/OpenAPIToolsPage';
import KonvertRPage from './components/KonvertRPage';
import DArbiterPage from './components/DArbiterPage';
import InteractiveBookPage from './components/InteractiveBookPage';
import InteractiveBookExperience from './components/InteractiveBookExperience';
import InteractiveBookStandalone from './components/InteractiveBookStandalone';
import BookEnrollmentSuccess from './components/BookEnrollmentSuccess';

// Placeholder components for each page
const Home = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleCards, setVisibleCards] = useState(4);

  // Hide these offerings for now (enable later when ready).
  const SHOW_AI_CONSULTANT_AND_SERVICES = false;
  // Hide legacy workshops for now (enable later when ready).
  const SHOW_LEGACY_WORKSHOPS = false;

  const allOfferings = [
    {
      id: 1,
      title: 'Gen AI Workshop - Absolute Beginner',
      category: 'WorkShops',
      description: 'Start your AI journey from scratch! Perfect for complete beginners with zero technical background. Learn the fundamentals of Generative AI.',
      price: 'Free',
      badge: 'Free',
      badgeColor: 'bg-green-500',
      gradient: 'from-green-500 to-emerald-600',
      icon: '🌱',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      link: '/workshops/beginner',
      hoverColor: 'group-hover:text-green-600'
    },
    {
      id: 2,
      title: 'Gen AI Workshop - Foundation Level',
      category: 'WorkShops',
      description: 'Kickstart your AI journey! Learn the basics of Artificial Intelligence, Machine Learning, and Data Science. No prior experience required.',
      price: 'Paid',
      badge: 'Popular',
      badgeColor: 'bg-blue-500',
      gradient: 'from-blue-500 to-purple-600',
      icon: '🏗️',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      link: '/workshops/foundation',
      hoverColor: 'group-hover:text-blue-600'
    },
    {
      id: 3,
      title: 'Gen AI Workshop - Advance',
      category: 'WorkShops',
      description: 'Take your AI skills to the next level! Dive deep into advanced machine learning, neural networks, GenAI, and real-world AI projects.',
      price: 'Paid',
      badge: 'Advanced',
      badgeColor: 'bg-purple-500',
      gradient: 'from-purple-500 to-pink-600',
      icon: '🚀',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      link: '/workshops/advance',
      hoverColor: 'group-hover:text-purple-600'
    },
    {
      id: 13,
      title: 'Google ADK Workshop',
      category: 'WorkShops',
      description: 'Build tool-using agents with Google ADK and learn how to use OpenAPI as a contract for reliable API tooling.',
      price: 'Waitlist',
      badge: 'New',
      badgeColor: 'bg-amber-500',
      gradient: 'from-amber-500 to-orange-600',
      icon: '🧩',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-700',
      link: '/workshops/google-adk',
      hoverColor: 'group-hover:text-amber-700'
    },
    {
      id: 14,
      title: 'titliHub',
      category: 'titliHub',
      description: 'Offline tools hub for OpenAPI AutoGen, KonvertR, and DArbiter.',
      price: 'Offline',
      badge: 'Tools',
      badgeColor: 'bg-indigo-600',
      gradient: 'from-indigo-600 to-blue-600',
      icon: '🧰',
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-700',
      link: '/titlihub',
      hoverColor: 'group-hover:text-indigo-700'
    },
    {
      id: 15,
      title: 'GenAI Made Simple',
      category: 'Interactive Books',
      description: 'Interactive books to learn GenAI concepts with guided experiences.',
      price: 'Explore',
      badge: 'Library',
      badgeColor: 'bg-pink-600',
      gradient: 'from-pink-600 to-rose-600',
      icon: '📚',
      iconBg: 'bg-pink-100',
      iconColor: 'text-pink-700',
      link: '/book',
      hoverColor: 'group-hover:text-pink-700'
    },
    {
      id: 4,
      title: 'AI Consultant Services',
      category: 'AI Consultant',
      description: 'Get personalized AI consulting from industry experts. We help businesses implement AI solutions and optimize their operations.',
      price: 'Custom',
      badge: 'Expert',
      badgeColor: 'bg-indigo-500',
      gradient: 'from-indigo-500 to-blue-600',
      icon: '💼',
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
      link: '/ai-consultant',
      hoverColor: 'group-hover:text-indigo-600'
    },
    {
      id: 5,
      title: 'AI Implementation Services',
      category: 'AI Services',
      description: 'End-to-end AI implementation services. From strategy to deployment, we handle your complete AI transformation journey.',
      price: 'Custom',
      badge: 'Premium',
      badgeColor: 'bg-pink-500',
      gradient: 'from-pink-500 to-rose-600',
      icon: '⚙️',
      iconBg: 'bg-pink-100',
      iconColor: 'text-pink-600',
      link: '/ai-services',
      hoverColor: 'group-hover:text-pink-600'
    },
    {
      id: 6,
      title: 'AI Training & Workshops',
      category: 'AI Services',
      description: 'Custom AI training programs for organizations. Tailored workshops to upskill your team in AI technologies.',
      price: 'Custom',
      badge: 'Corporate',
      badgeColor: 'bg-orange-500',
      gradient: 'from-orange-500 to-red-600',
      icon: '🎓',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
      link: '/ai-services',
      hoverColor: 'group-hover:text-orange-600'
    },
    {
      id: 7,
      title: 'AI Strategy Consulting',
      category: 'AI Consultant',
      description: 'Strategic AI roadmap development and implementation planning for enterprise organizations.',
      price: 'Custom',
      badge: 'Strategy',
      badgeColor: 'bg-teal-500',
      gradient: 'from-teal-500 to-cyan-600',
      icon: '📊',
      iconBg: 'bg-teal-100',
      iconColor: 'text-teal-600',
      link: '/ai-consultant',
      hoverColor: 'group-hover:text-teal-600'
    },
    {
      id: 8,
      title: 'AI Model Development',
      category: 'AI Services',
      description: 'Custom AI model development and deployment services for specific business use cases.',
      price: 'Custom',
      badge: 'Custom',
      badgeColor: 'bg-violet-500',
      gradient: 'from-violet-500 to-purple-600',
      icon: '🤖',
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
      link: '/ai-services',
      hoverColor: 'group-hover:text-violet-600'
    },
    {
      id: 9,
      title: 'AI Data Analytics',
      category: 'AI Services',
      description: 'Advanced data analytics and insights using AI-powered tools and techniques.',
      price: 'Custom',
      badge: 'Analytics',
      badgeColor: 'bg-emerald-500',
      gradient: 'from-emerald-500 to-green-600',
      icon: '📈',
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      link: '/ai-services',
      hoverColor: 'group-hover:text-emerald-600'
    },
    {
      id: 10,
      title: 'AI Process Automation',
      category: 'AI Services',
      description: 'Automate business processes with intelligent AI solutions and workflow optimization.',
      price: 'Custom',
      badge: 'Automation',
      badgeColor: 'bg-amber-500',
      gradient: 'from-amber-500 to-yellow-600',
      icon: '⚡',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      link: '/ai-services',
      hoverColor: 'group-hover:text-amber-600'
    },
    {
      id: 11,
      title: 'AI Security Solutions',
      category: 'AI Services',
      description: 'AI-powered cybersecurity solutions and threat detection for modern businesses.',
      price: 'Custom',
      badge: 'Security',
      badgeColor: 'bg-red-500',
      gradient: 'from-red-500 to-pink-600',
      icon: '🔒',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
      link: '/ai-services',
      hoverColor: 'group-hover:text-red-600'
    },
    {
      id: 12,
      title: 'AI Performance Optimization',
      category: 'AI Consultant',
      description: 'Optimize existing AI systems and improve performance metrics for better ROI.',
      price: 'Custom',
      badge: 'Optimize',
      badgeColor: 'bg-sky-500',
      gradient: 'from-sky-500 to-blue-600',
      icon: '🚀',
      iconBg: 'bg-sky-100',
      iconColor: 'text-sky-600',
      link: '/ai-consultant',
      hoverColor: 'group-hover:text-sky-600'
    }
  ];

  const offerings = allOfferings
    .filter(o => (SHOW_AI_CONSULTANT_AND_SERVICES ? true : (o.category !== 'AI Consultant' && o.category !== 'AI Services')))
    .filter(o => {
      if (SHOW_LEGACY_WORKSHOPS) return true;
      // Hide Absolute Beginner / Foundation / Advance workshop cards for now.
      return !['/workshops/beginner', '/workshops/foundation', '/workshops/advance'].includes(o.link);
    });

  const filters = [
    'All',
    'WorkShops',
    'titliHub',
    'Interactive Books',
    ...(SHOW_AI_CONSULTANT_AND_SERVICES ? (['AI Consultant', 'AI Services'] as const) : []),
  ];

  const filteredOfferings = activeFilter === 'All' 
    ? offerings 
    : offerings.filter(offering => offering.category === activeFilter);

  const visibleOfferings = filteredOfferings.slice(0, visibleCards);
  const hasMoreCards = visibleCards < filteredOfferings.length;
  const categoryLabelMap: Record<string, string> = {
    WorkShops: 'Workshops',
    titliHub: 'Offline Tools',
    'Interactive Books': 'Interactive Books',
    'AI Consultant': 'AI Consulting',
    'AI Services': 'AI Services',
  };
  const handleLoadMore = () => {
    setVisibleCards(prev => Math.min(prev + 4, filteredOfferings.length));
  };

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    setVisibleCards(4); // Reset to show first 4 cards when filter changes
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 overflow-x-hidden">
    {/* Hero Section */}
    <section className="relative overflow-hidden pt-16 pb-12 sm:pt-24 sm:pb-16">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-12 left-[15%] h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute bottom-0 right-[10%] h-72 w-72 rounded-full bg-indigo-200/25 blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-gray-900 leading-[1.08]">
          Empowering Your Future with{' '}
          <span className="text-blue-600">titli</span>
          <span className="text-pink-500">AI</span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-500 leading-relaxed">
          Hands-on AI workshops, offline desktop tools, and interactive learning
          resources for beginners, builders, and teams.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/signup"
            className="inline-flex items-center justify-center px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-200/50 transition-all duration-200"
          >
            Join for Free
            <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link
            to="/titlihub"
            className="inline-flex items-center justify-center px-6 py-3.5 bg-white hover:bg-gray-50 text-slate-700 font-semibold rounded-xl border border-slate-200 shadow-sm transition-all duration-200"
          >
            Explore titliHub
            <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
        </div>
      </div>
    </section>


      {/* Offerings Section */}
      <section id="offerings" className="pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Explore{' '}
              <span className="text-blue-600">titli</span>
              <span className="text-pink-500">AI</span>
              {' '}Offerings
            </h2>
            <p className="mt-3 max-w-xl mx-auto text-gray-500">
              Workshops, offline tools, and learning resources to level up your AI skills.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => handleFilterChange(filter)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gray-900 text-white shadow-sm'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {categoryLabelMap[filter] || filter}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleOfferings.map((offering) => (
              <Link
                key={offering.id}
                to={offering.link}
                className="group flex flex-col rounded-2xl border border-gray-200 bg-white overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
              >
                <div className={`bg-gradient-to-br ${offering.gradient} px-5 py-4 flex items-center justify-between`}>
                  <span className="text-3xl">{offering.icon}</span>
                  <span className={`${offering.badgeColor} rounded-full px-2.5 py-0.5 text-xs font-semibold text-white`}>
                    {offering.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                    {categoryLabelMap[offering.category] || offering.category}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {offering.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed flex-1">
                    {offering.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className={`text-sm font-semibold ${offering.iconColor}`}>{offering.price}</span>
                    <span className="text-sm font-medium text-gray-400 group-hover:text-blue-600 transition-colors flex items-center gap-1">
                      View
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {hasMoreCards && (
            <div className="mt-10 flex justify-center">
              <button
                onClick={handleLoadMore}
                className="rounded-full border border-gray-200 bg-white px-6 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
              >
                Show more
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Why titliAI */}
      <section className="pb-16 sm:pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Learn by doing', desc: 'Practical workshops and real-world projects instead of passive video courses.' },
              { title: 'Offline-first tools', desc: 'Desktop tools that keep sensitive data local, no cloud dependency.' },
              { title: 'Built for everyone', desc: 'From beginners and students to developers and enterprise teams.' },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <h3 className="text-base font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  </div>
  );
};
const Consultant = () => <div className="p-8">AI Consultant - Coming Soon</div>;
const Library = () => <div className="p-8">titli Library - Coming Soon</div>;
const Labs = () => <div className="p-8">AI Labs - Coming Soon</div>;
const Marketplace = () => <div className="p-8">AI Agents Marketplace - Coming Soon</div>;
const Training = () => <div className="p-8">AI Training - Coming Soon</div>;
const Certifications = () => <div className="p-8">AI Certifications - Coming Soon</div>;
const Blogs = () => <div className="p-8">AI Blogs - Coming Soon</div>;
const Pricing = () => <div className="p-8">Pricing/Plan - Coming Soon</div>;
const Resources = () => <div className="p-8">Resources - Coming Soon</div>;
const StudentCorner = () => <div className="p-8">Student Corner - Coming Soon</div>;

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const App: React.FC = () => {
  const { setUser } = useAuth();

  React.useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, [setUser]);

  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchPage />} />

        <Route path="/workshops/beginner" element={<BeginnerWorkshop />} />
        <Route path="/workshops/foundation" element={<FoundationWorkshop />} />
        <Route path="/workshops/advance" element={<AdvanceWorkshop />} />
        <Route path="/workshops/google-adk" element={<GoogleADKWorkshop />} />
        <Route path="/tools/openapi" element={<OpenAPIToolsPage />} />
        <Route path="/tools/konvertr" element={<KonvertRPage />} />
        <Route path="/tools/darbiter" element={<DArbiterPage />} />
        <Route path="/titlihub" element={<TitliHub />} />
        <Route path="/book" element={<InteractiveBookPage />} />
        <Route path="/interactive-book" element={<InteractiveBookExperience />} />
        <Route path="/interactive-book/index.html" element={<InteractiveBookExperience />} />
        <Route path="/interactive-book-bundle" element={<InteractiveBookStandalone />} />
        <Route path="/interactive-book-bundle/index.html" element={<InteractiveBookStandalone />} />
        <Route path="/book-enrollment-success" element={<BookEnrollmentSuccess />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/ai-consultant" element={<AIConsultancyPage />} />
        <Route path="/ai-services" element={<AIServicesPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/consultant" element={<Consultant />} />
        <Route path="/library" element={<Library />} />
        <Route path="/labs" element={<Labs />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/training" element={<Training />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/student-corner" element={<StudentCorner />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/account/payments" element={<PaymentDetailsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/enrollment-dashboard" element={<Navigate to="/account" replace />} />
        
        {/* Catch-all route for non-existent paths */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App; 