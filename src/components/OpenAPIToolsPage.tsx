import React from 'react';
import { Link } from 'react-router-dom';

type TocItem = { label: string; href: string };
type Capability = { title: string; description: string; icon: string; bullets: string[] };

const createdBy = 'Rajiv_Kumar_f8dd89';

const toc: TocItem[] = [
  { label: 'Getting Started', href: '#getting-started' },
  { label: 'Author API Specifications', href: '#author-api-specifications' },
  { label: 'Import Existing APIs', href: '#import-existing-apis' },
  { label: 'Publish & Govern', href: '#publish-and-govern' },
  { label: 'Client SDK Artifacts', href: '#client-sdk-artifacts' },
  { label: 'GitHub Integration', href: '#github-integration' },
  { label: 'Status', href: '#status' },
  { label: 'Troubleshooting', href: '#troubleshooting' },
  { label: 'Best Practices', href: '#best-practices' },
];

const capabilities: Capability[] = [
  {
    title: 'Author API Specifications',
    description: 'Create OpenAPI specs from scratch using JSON request/response examples.',
    icon: '✍️',
    bullets: ['Single operation mode', 'Multi-operation mode', 'Default headers + metadata', 'YAML preview + copy + download'],
  },
  {
    title: 'Import Existing APIs',
    description: 'Convert existing API artifacts and network logs into OpenAPI 3.0.',
    icon: '📥',
    bullets: ['Postman / OpenAPI', 'cURL / HAR', 'AWS / Azure / Kong', 'Protocol Buffer (.proto) import'],
  },
  {
    title: 'Publish & Govern',
    description: 'Export, document, and validate your specification before sharing or shipping.',
    icon: '🛡️',
    bullets: ['Export to Postman', 'Export to PDF/Word', 'Generate HTML docs', 'Validate OpenAPI spec'],
  },
  {
    title: 'Client SDK Artifacts',
    description: 'Generate client SDKs from your OpenAPI spec for popular languages.',
    icon: '📦',
    bullets: ['Java ☕', 'Python 🐍', '.NET 🔷', 'Go 🐹'],
  },
  {
    title: 'GitHub Integration',
    description: 'Check status, commit generated specs, and push to a chosen branch.',
    icon: '🔗',
    bullets: ['Remote URL + local path', 'Branch selection (existing/new)', 'Check git status', 'Commit & push workflow'],
  },
  {
    title: 'Offline-first UI',
    description: 'Runs locally via a standalone executable — no Python required.',
    icon: '🔒',
    bullets: ['Standalone executables', 'Auto-opens browser', 'Uses port 5000 (or next available)', '7-day trial (configurable)'],
  },
];

const OpenAPIToolsPage: React.FC = () => {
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
              <li className="text-gray-900 font-medium">OpenAPI AutoGen</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 max-w-3xl">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  titliHub
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                  Offline Tool
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-amber-100 text-amber-800">
                  Control Plane
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                📘 OpenAPI AutoGen <span className="text-gray-500 font-semibold">— Control Plane Run‑Book</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                A complete workflow to <span className="font-semibold text-gray-800">author</span>,{' '}
                <span className="font-semibold text-gray-800">import</span>,{' '}
                <span className="font-semibold text-gray-800">publish</span>,{' '}
                <span className="font-semibold text-gray-800">govern</span>, and{' '}
                <span className="font-semibold text-gray-800">generate SDKs</span> from OpenAPI specifications — with both
                Web UI and CLI modes.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#getting-started"
                  className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-5 rounded-lg shadow-lg transition-all duration-200"
                >
                  Get started
                </a>
                <a
                  href="#author-api-specifications"
                  className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-blue-700 font-semibold py-3 px-5 rounded-lg border border-blue-200 transition"
                >
                  Author specs
                </a>
                <div className="inline-flex items-center px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700">
                  UI runs at{' '}
                  <span className="ml-1 font-semibold text-slate-900">http://localhost:5000</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Credits</h3>
                <div className="text-sm text-gray-700">
                  <div className="flex items-center justify-between">
                    <span>Created by</span>
                    <span className="font-semibold text-gray-900">{createdBy}</span>
                  </div>
                  <div className="mt-4 text-xs text-gray-500">
                    The distribution includes UI + CLI executables, launch scripts, and full run‑books.
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Related workshop</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Learn how to combine OpenAPI-backed tools with agents.
                </p>
                <Link
                  to="/workshops/google-adk"
                  className="inline-flex items-center justify-center w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg shadow-lg transition"
                >
                  Google ADK Workshop
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Table of contents</h2>
          <p className="text-gray-600 mb-6">Jump to any section of the run‑book.</p>
          <div className="flex flex-wrap gap-2">
            {toc.map((t) => (
              <a
                key={t.href}
                href={t.href}
                className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-slate-50 text-slate-800 border border-slate-200 hover:bg-slate-100 transition"
              >
                {t.label}
              </a>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {capabilities.map((c) => (
            <div
              key={c.title}
              className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-xl mb-4">
                {c.icon}
              </div>
              <div className="text-lg font-semibold text-gray-900">{c.title}</div>
              <div className="text-sm text-gray-600 mt-2">{c.description}</div>
              <ul className="mt-4 space-y-2 text-sm text-gray-700">
                {c.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section id="getting-started" className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Getting started</h2>
          <p className="text-gray-600 mb-6">
            Extract the distribution package and launch the Web UI (recommended) or use the CLI.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Package contents</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'openapi-gen-cli.exe / openapi-gen-cli',
                  'openapi-gen-ui.exe / openapi-gen-ui',
                  'START_UI.bat / start_ui.sh',
                  'RUNBOOK_GUIDE.md + RUNBOOK_GUIDE_CLI.md',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-blue-700 mt-0.5">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Launch Web UI</div>
              <div className="text-sm text-gray-600 mb-3">Opens at `http://localhost:5000` (or next free port).</div>
              <div className="bg-slate-900 text-slate-100 rounded-lg p-4 text-xs font-mono overflow-auto">
                <div># Windows (recommended)</div>
                <div>START_UI.bat</div>
                <div className="mt-2"># Linux/macOS</div>
                <div>chmod +x start_ui.sh &amp;&amp; ./start_ui.sh</div>
              </div>
              <div className="mt-3 text-xs text-gray-600">
                No Python required — executables are standalone.
              </div>
            </div>

            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">CLI</div>
              <div className="text-sm text-gray-600 mb-3">Use CLI if you prefer automation or terminal workflows.</div>
              <div className="bg-slate-900 text-slate-100 rounded-lg p-4 text-xs font-mono overflow-auto">
                <div># Windows</div>
                <div>openapi-gen-cli.exe --help</div>
                <div className="mt-2"># Linux/macOS</div>
                <div>./openapi-gen-cli --help</div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-emerald-50 border border-emerald-200 rounded-xl p-6">
            <div className="text-sm font-semibold text-emerald-900 mb-2">Offline + trial</div>
            <div className="text-sm text-emerald-800">
              ✅ Runs locally • ✅ standalone executables • ✅ port fallback • ✅ 7‑day trial (configurable)
            </div>
          </div>
        </section>

        <section id="author-api-specifications" className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Author API Specifications</h2>
          <p className="text-gray-600 mb-6">
            Create OpenAPI specs from scratch using request/response JSON files.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Single API operation</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'Choose HTTP method + path + operationId',
                  'Upload response JSON (required) + request JSON (for write ops)',
                  'Set API title/version/base path and optional server URL',
                  'Generate → preview YAML → copy/download',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Multi API operations</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'Add operations one-by-one (method/path/operationId)',
                  'Upload per-operation request/response JSON',
                  'Shared metadata across all operations',
                  'Generate combined spec organized by paths',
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

        <section id="import-existing-apis" className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Import Existing APIs</h2>
          <p className="text-gray-600 mb-6">
            Convert existing API documentation and network logs into OpenAPI 3.0.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Supported inputs</div>
              <div className="flex flex-wrap gap-2">
                {[
                  'Postman Collections',
                  'OpenAPI/Swagger',
                  'cURL Commands',
                  'HAR Files',
                  'AWS API Gateway',
                  'Azure API Management',
                  'Kong Gateway',
                  'Protocol Buffer (.proto)',
                ].map((t) => (
                  <span key={t} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-50 text-slate-800 border border-slate-200">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Workflow</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'Drag & drop or select your file',
                  'Auto-detect format (recommended) or select manually',
                  'Set output filename and import',
                  'Review preview → download the converted spec',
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

        <section id="publish-and-govern" className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Publish &amp; Govern</h2>
          <p className="text-gray-600 mb-6">
            Export your spec into collaboration formats and validate before sharing.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Exports</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'OpenAPI → Postman Collection (v2.1)',
                  'OpenAPI → PDF / Word (.docx)',
                  'Generate HTML docs (Swagger UI / ReDoc / Elements)',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 text-xs text-gray-500">
                Tag handling: when operations have multiple tags, exports use only the first tag to avoid visual duplication.
              </div>
            </div>

            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Validation</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'Check required fields (title/version/paths/responses)',
                  'Validate path params + schema refs',
                  'Review warnings for consistency issues',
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

        <section id="client-sdk-artifacts" className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Client SDK Artifacts</h2>
          <p className="text-gray-600 mb-6">
            Generate client code and distribute SDKs to your consumers.
          </p>

          <div className="border border-gray-200 rounded-xl p-6">
            <div className="text-sm font-semibold text-gray-900 mb-3">Supported languages</div>
            <div className="flex flex-wrap gap-2">
              {['Java ☕', 'Python 🐍', '.NET 🔷', 'Go 🐹'].map((t) => (
                <span key={t} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-50 text-slate-800 border border-slate-200">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-4 text-sm text-gray-700">
              Java generation supports <span className="font-semibold">Jakarta</span> vs <span className="font-semibold">Javax</span> namespaces
              depending on your framework (e.g., Spring Boot 3.x vs 2.x). Some libraries auto-select Jakarta (e.g., Jersey 3).
            </div>
          </div>
        </section>

        <section id="github-integration" className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">GitHub integration</h2>
          <p className="text-gray-600 mb-6">
            Version your OpenAPI specs with a guided commit + push workflow.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Setup</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'Remote repository URL (HTTPS or SSH)',
                  'Local repository path (., Windows path, or Unix path)',
                  'Branch selection (existing / new) + refresh branches',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Commit &amp; push</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'Check git status before committing',
                  'Provide a descriptive commit message',
                  'Stage the generated spec and push to the chosen branch',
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

        <section id="status" className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Status</h2>
          <p className="text-gray-600 mb-6">
            View CLI readiness and system status indicators (green/warn/red).
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            {[
              { k: '🟢', v: 'Operational (CLI ready)' },
              { k: '🟡', v: 'Warning (partial functionality)' },
              { k: '🔴', v: 'Error (unavailable / missing dependency)' },
            ].map((s) => (
              <div key={s.k} className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800">
                <div className="font-semibold">{s.k}</div>
                <div className="text-slate-700">{s.v}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="troubleshooting" className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Troubleshooting</h2>
          <p className="text-gray-600 mb-6">Common problems and quick fixes.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">UI not starting</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'Try START_UI.bat / start_ui.sh first',
                  'Port 5000 in use → tool uses next available port',
                  'Windows firewall may block localhost — allow if prompted',
                  'Ensure ZIP was fully extracted',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-blue-700 mt-0.5">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Generation/import fails</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'Validate required fields and JSON inputs',
                  'Use auto-detect format, or manually set format if needed',
                  'Try a smaller file first to isolate issues',
                  'Check browser console for error details',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-blue-700 mt-0.5">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="best-practices" className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Best practices</h2>
          <p className="text-gray-600 mb-6">
            Keep specs readable, shareable, and automation-friendly.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Spec quality</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'Use descriptive operation IDs (getUserById, createUser)',
                  'Add summaries/descriptions and real examples',
                  'Validate early and often',
                  'Keep naming conventions consistent',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="text-sm font-semibold text-gray-900 mb-2">Collaboration</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'Commit generated specs with clear messages',
                  'Use branches for major changes',
                  'Export Postman/HTML docs for testers and stakeholders',
                  'Test generated SDKs before distributing',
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
      </div>
    </div>
  );
};

export default OpenAPIToolsPage;

