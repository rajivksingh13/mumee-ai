import React from 'react';
import { Link } from 'react-router-dom';

type OfflineTool = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  to: string;
  icon: string;
  gradient: string;
  thumbnail?: string;
  status: 'available' | 'coming-soon';
  platform?: string;
};

const offlineTools: OfflineTool[] = [
  {
    id: 'openapi-autogen',
    title: 'OpenAPI AutoGen',
    tagline: 'API spec authoring',
    description:
      'Author OpenAPI specs, import existing artifacts, generate SDKs, and validate output — fully offline from a standalone desktop app.',
    to: '/tools/openapi',
    icon: '🧩',
    gradient: 'from-blue-600 to-indigo-600',
    thumbnail: '/OpenAPI_Autogen.png',
    status: 'available',
    platform: 'Windows · macOS',
  },
  {
    id: 'konvertr',
    title: 'KonvertR',
    tagline: 'Data conversion',
    description:
      'Offline data-engineering workspace for converting, transforming, and validating data formats locally.',
    to: '/tools/konvertr',
    icon: '🔁',
    gradient: 'from-purple-600 to-pink-600',
    thumbnail: '/KonvertR.png',
    status: 'available',
    platform: 'Windows',
  },
  {
    id: 'darbiter',
    title: 'DArbiter',
    tagline: 'Data arbitration',
    description:
      'Compare, reconcile, and audit datasets locally with a privacy-first desktop tool.',
    to: '/tools/darbiter',
    icon: '🛡️',
    gradient: 'from-emerald-600 to-teal-600',
    status: 'coming-soon',
  },
];

const TitliHub: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50">
      <section className="pt-8 pb-8 sm:pt-10 sm:pb-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm font-medium tracking-wide text-gray-400 uppercase">
            Offline Desktop Tools
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
            <span className="text-blue-600">titli</span>
            <span className="text-pink-500">Hub</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            Privacy-first desktop tools that run entirely on your machine.
            No cloud uploads, no data exposure.
          </p>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {offlineTools.map((tool) => (
              <Link
                key={tool.id}
                to={tool.to}
                className="group relative flex flex-col rounded-2xl border border-gray-200 bg-white overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
              >
                {tool.thumbnail ? (
                  <div className="h-44 overflow-hidden bg-slate-900">
                    <img
                      src={tool.thumbnail}
                      alt={tool.title}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                ) : (
                  <div
                    className={`h-36 bg-gradient-to-br ${tool.gradient} flex items-center justify-center`}
                  >
                    <span className="text-5xl drop-shadow-sm">{tool.icon}</span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {tool.title}
                    </h3>
                    {tool.status === 'coming-soon' ? (
                      <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-500">
                        Soon
                      </span>
                    ) : (
                      <span className="rounded-full bg-green-50 px-2.5 py-0.5 text-[11px] font-medium text-green-600">
                        Available
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-gray-500 leading-relaxed flex-1">
                    {tool.description}
                  </p>

                  {tool.platform && (
                    <p className="mt-3 text-xs text-gray-400">{tool.platform}</p>
                  )}

                  <div className="mt-4 flex items-center text-sm font-medium text-gray-400 group-hover:text-blue-600 transition-colors">
                    {tool.status === 'available' ? 'View tool' : 'Learn more'}
                    <svg
                      className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TitliHub;
