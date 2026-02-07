import React from 'react';
import { Link } from 'react-router-dom';

type OfflineTool = {
  id: string;
  title: string;
  description: string;
  to: string;
  icon: string;
  gradient: string;
};

const offlineTools: OfflineTool[] = [
  {
    id: 'openapi-autogen',
    title: 'OpenAPI AutoGen',
    description: 'Generate and work with OpenAPI specs for design, docs, testing, mocking, and client generation.',
    to: '/tools/openapi',
    icon: '🧩',
    gradient: 'from-blue-600 to-indigo-600',
  },
  {
    id: 'konvertr',
    title: 'KonvertR',
    description: 'Offline tool (coming soon).',
    to: '/tools/konvertr',
    icon: '🔁',
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    id: 'darbiter',
    title: 'DArbiter',
    description: 'Offline tool (coming soon).',
    to: '/tools/darbiter',
    icon: '🛡️',
    gradient: 'from-emerald-600 to-teal-600',
  },
];

const TitliHub: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              <span className="text-blue-600">titli</span>
              <span className="text-pink-500">Hub</span>
            </h1>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Offline tools available locally. Choose a tool to continue.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Offline tools</h2>
          <span className="text-sm text-gray-500">{offlineTools.length} tools</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offlineTools.map((tool) => (
            <div
              key={tool.id}
              className="bg-white rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              <div className={`h-32 bg-gradient-to-br ${tool.gradient} flex items-center justify-center`}>
                <div className="text-5xl">{tool.icon}</div>
              </div>
              <div className="p-6">
                <div className="text-lg font-semibold text-gray-900">{tool.title}</div>
                <p className="text-sm text-gray-600 mt-2 min-h-[40px]">{tool.description}</p>
                <div className="mt-5">
                  <Link
                    to={tool.to}
                    className="inline-flex items-center justify-center w-full bg-white hover:bg-gray-50 text-blue-700 font-semibold py-3 px-4 rounded-lg border border-blue-200 transition"
                  >
                    Open
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TitliHub;
