import React from 'react';
import { Link } from 'react-router-dom';

const DArbiterPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-3 text-sm">
              <li>
                <Link to="/" className="text-gray-500 hover:text-gray-700">
                  Home
                </Link>
              </li>
              <li className="text-gray-400">/</li>
              <li className="text-gray-900 font-medium">DArbiter</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">DArbiter</h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              DArbiter is part of titliHub tools. This page is coming soon.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
          <div className="text-2xl font-semibold text-gray-900 mb-2">Coming soon</div>
          <p className="text-gray-700">
            We’ll publish DArbiter details and access here. For early access, please{' '}
            <Link to="/contact" className="text-blue-700 hover:text-blue-800 font-medium">
              contact us
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default DArbiterPage;
