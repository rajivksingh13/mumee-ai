import React from 'react';
import { Link } from 'react-router-dom';

type FeatureCard = {
  title: string;
  description: string;
  icon: string;
};

type ToolSection = {
  title: string;
  icon: string;
  bullets: string[];
};

const featureCards: FeatureCard[] = [
  {
    title: 'Universal format conversion',
    description:
      'Convert between JSON, YAML, TOML, XML, CSV, Protobuf (with schema), and more — while preserving structure and types.',
    icon: '🔄',
  },
  {
    title: 'Formatter + beautifier',
    description:
      'Pretty-print JSON/YAML and format CSV for readability (optionally align columns).',
    icon: '✨',
  },
  {
    title: 'Offline-first',
    description:
      'Runs 100% locally on your machine (Spring Boot on localhost). No internet required.',
    icon: '🔒',
  },
];

const conversionPairs = [
  'JSON ↔ YAML',
  'JSON ↔ TOML',
  'JSON ↔ XML',
  'JSON ↔ Protobuf (requires schema)',
  'CSV ↔ JSON',
  'CSV ↔ XML',
  'CSV ↔ YAML',
  'YAML ↔ CSV',
  'Properties → YAML',
];

const utilities: ToolSection[] = [
  {
    title: 'Encoding & decoding',
    icon: '🔤',
    bullets: ['Base64 encode/decode', 'URL encode/decode', 'HTML entity encode/decode', 'Hex encode/decode'],
  },
  {
    title: 'JWT, UUID, Hash',
    icon: '🎫',
    bullets: [
      'JWT decoder (inspect header/payload/signature)',
      'UUID generator (v4 random, v1 time-based, bulk 1–100)',
      'Hash generator (MD5, SHA-1, SHA-256, SHA-512)',
    ],
  },
  {
    title: 'Validate, diff, minify',
    icon: '✅',
    bullets: [
      'Schema validation (JSON/YAML/CSV/XML/TOML/Properties)',
      'Diff & compare (JSON/YAML/XML) with visual highlights',
      'Minify & compress (JSON/YAML/XML/CSS) + gzip',
    ],
  },
  {
    title: 'Transform data',
    icon: '🧰',
    bullets: [
      'Merge JSON objects, flatten/unflatten',
      'Rename keys, transform values (uppercase/lowercase/trim/reverse)',
      'Filter/remove fields, convert types using a mapping',
    ],
  },
];

const KonvertRPage: React.FC = () => {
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
              <li className="text-gray-900 font-medium">KonvertR</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold bg-blue-50 text-blue-700 border border-blue-100 mb-4">
                <span>titliHub</span>
                <span className="text-gray-300">•</span>
                <span>Offline Tool</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                🔄 KonvertR <span className="text-gray-500 font-semibold">— Universal Format Converter</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                A modern, professional web app to <span className="font-semibold text-gray-800">convert</span>,{' '}
                <span className="font-semibold text-gray-800">format</span>, and{' '}
                <span className="font-semibold text-gray-800">transform</span> data between multiple formats —
                built with <span className="font-semibold text-gray-800">Java Spring Boot</span> +{' '}
                <span className="font-semibold text-gray-800">React</span>.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-5 rounded-lg shadow-lg transition-all duration-200"
                >
                  Request access / demo
                </Link>
                <a
                  href="#quick-start"
                  className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-blue-700 font-semibold py-3 px-5 rounded-lg border border-blue-200 transition"
                >
                  Quick start
                </a>
                <div className="inline-flex items-center px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700">
                  Runs locally at <span className="ml-1 font-semibold text-slate-900">http://localhost:8080</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
                <div className="text-sm font-semibold text-gray-900 mb-3">Highlights</div>
                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>15+ conversions across JSON/YAML/XML/TOML/CSV/Protobuf/Properties</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>File upload (drag & drop), auto-format detection, batch processing</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>Utilities: encode/decode, JWT, UUID, hashing, validate, diff, minify, transform</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>Offline by design — no external dependencies</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {featureCards.map((c) => (
            <div
              key={c.title}
              className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-xl mb-4">
                {c.icon}
              </div>
              <div className="text-lg font-semibold text-gray-900">{c.title}</div>
              <div className="text-sm text-gray-600 mt-2">{c.description}</div>
            </div>
          ))}
        </section>

        <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Format conversion</h2>
          <p className="text-gray-600 mb-6">
            Convert between 7+ formats with extension-based and content-based detection.
            <span className="block mt-1 text-sm text-gray-500">
              Protobuf conversions require a schema (.proto).
            </span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {conversionPairs.map((p) => (
              <div
                key={p}
                className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-800"
              >
                <span className="text-blue-700">↔</span>
                <span className="font-medium">{p}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Utilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {utilities.map((s) => (
              <div key={s.title} className="border border-gray-200 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center">
                    <span className="text-lg">{s.icon}</span>
                  </div>
                  <div className="text-lg font-semibold text-gray-900">{s.title}</div>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-0.5">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Modern UI/UX</h2>
          <p className="text-gray-600 mb-6">
            A clean, professional interface built for speed and clarity.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-700">
            {[
              'Dark/Light theme toggle',
              'Fully responsive (desktop/tablet/mobile)',
              'Smooth animations + hover states',
              'Tab-based navigation',
              'Copy-to-clipboard with feedback',
              'Drag & drop file upload + downloads',
              'Glass effect + gradient buttons',
              'Real-time processing with loading indicators',
            ].map((t) => (
              <div key={t} className="flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                <span className="text-blue-700 mt-0.5">•</span>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Architecture</h2>
          <p className="text-gray-600 mb-6">
            Spring Boot provides REST endpoints; React delivers a modern UI.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Backend (Java Spring Boot)</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'Spring Boot 3.2.0',
                  'Java 17+',
                  'Jackson + SnakeYAML + Apache Commons CSV',
                  'toml4j + protobuf-java',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Frontend (React)</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'React 18.2.0',
                  'Tailwind CSS',
                  'Framer Motion animations',
                  'Lucide icons',
                  'Mobile-first responsive design',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="quick-start" className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Quick start</h2>
          <p className="text-gray-600 mb-6">
            Three common ways to run KonvertR locally.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Standalone (recommended)</div>
              <div className="text-sm text-gray-600 mb-4">Build and run the Spring Boot app.</div>
              <div className="bg-slate-900 text-slate-100 rounded-lg p-4 text-xs font-mono overflow-auto">
                <div>mvn clean package</div>
                <div className="mt-2"># run</div>
                <div>mvn spring-boot:run</div>
              </div>
              <div className="text-xs text-gray-600 mt-3">
                Open <span className="font-semibold">http://localhost:8080</span>
              </div>
            </div>

            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Dev mode (React + Spring Boot)</div>
              <div className="text-sm text-gray-600 mb-4">Hot-reload frontend with backend on 8080.</div>
              <div className="bg-slate-900 text-slate-100 rounded-lg p-4 text-xs font-mono overflow-auto">
                <div># backend</div>
                <div>mvn spring-boot:run</div>
                <div className="mt-2"># frontend</div>
                <div>cd frontend</div>
                <div>npm install</div>
                <div>npm start</div>
              </div>
              <div className="text-xs text-gray-600 mt-3">
                Frontend: <span className="font-semibold">http://localhost:3000</span>
              </div>
            </div>

            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Build & deploy React into Spring Boot</div>
              <div className="text-sm text-gray-600 mb-4">Bundle UI into `static/` and serve from 8080.</div>
              <div className="bg-slate-900 text-slate-100 rounded-lg p-4 text-xs font-mono overflow-auto">
                <div>cd frontend</div>
                <div>npm install</div>
                <div>npm run build:deploy</div>
                <div className="mt-2">mvn spring-boot:run</div>
              </div>
              <div className="text-xs text-gray-600 mt-3">
                Single URL: <span className="font-semibold">http://localhost:8080</span>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-emerald-50 border border-emerald-200 rounded-xl p-6">
            <div className="text-sm font-semibold text-emerald-900 mb-2">Offline operation</div>
            <div className="text-sm text-emerald-800">
              ✅ 100% local processing • ✅ no internet required • ✅ localhost server • ✅ bundled resources
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default KonvertRPage;
