import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_CONFIG, buildApiUrl } from '../config/api';
import { databaseService, PublicComment } from '../services/databaseService';

const KONVERTR_WINDOWS_TRIAL_URL =
  'https://github.com/rajivksingh13/konvert/releases/download/win_Trail30_days_v1/KonvertR-Portable-1.0.1.zip';

type ToolSection = {
  title: string;
  label: string;
  bullets: string[];
};

const conversionPairs = [
  'JSON <-> YAML',
  'JSON <-> TOML',
  'JSON <-> XML',
  'JSON <-> Protobuf (requires schema)',
  'CSV <-> JSON',
  'CSV <-> XML',
  'CSV <-> YAML',
  'YAML <-> CSV',
  'Properties -> YAML',
];

const utilities: ToolSection[] = [
  {
    title: 'Encoding and decoding',
    label: 'Encode',
    bullets: ['Base64 encode/decode', 'URL encode/decode', 'HTML entity encode/decode', 'Hex encode/decode'],
  },
  {
    title: 'JWT, UUID, and hashing',
    label: 'Inspect',
    bullets: [
      'JWT decoder for header, payload, and signature inspection',
      'UUID generator for v4, v1, and bulk generation',
      'Hash generator for MD5, SHA-1, SHA-256, and SHA-512',
    ],
  },
  {
    title: 'Validate, diff, and minify',
    label: 'Validate',
    bullets: [
      'Schema validation for JSON, YAML, CSV, XML, TOML, and Properties',
      'Diff and compare workflows with visual highlights',
      'Minify and compress JSON, YAML, XML, CSS, and gzip-ready output',
    ],
  },
  {
    title: 'Transform data safely',
    label: 'Transform',
    bullets: [
      'Merge JSON objects and flatten/unflatten nested payloads',
      'Rename keys and transform values with reusable patterns',
      'Filter fields and convert types using explicit mappings',
    ],
  },
];

const renderCheckList = (items: string[]) => (
  <ul className="space-y-2 text-sm text-gray-700">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2">
        <span className="text-emerald-600 mt-0.5">✓</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const maskEmail = (email: string) => {
  const [localPart, domain] = email.split('@');
  if (!localPart || !domain) return '';

  const visibleLocal = localPart.slice(0, 2);
  return `${visibleLocal}${'*'.repeat(Math.max(localPart.length - 2, 2))}@${domain}`;
};

const AccordionSection: React.FC<{
  id: string;
  title: string;
  description: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}> = ({ id, title, description, isOpen, onToggle, children }) => (
  <section
    id={id}
    tabIndex={-1}
    className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 mb-8 overflow-hidden scroll-mt-24 focus:outline-none"
  >
    <button
      type="button"
      onClick={onToggle}
      className="w-full flex items-start justify-between gap-4 px-6 py-5 sm:px-8 text-left hover:bg-gray-50 transition"
    >
      <div className="min-w-0">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">{title}</h2>
        <p className="text-gray-600 text-sm sm:text-base">{description}</p>
      </div>
      <svg
        className={`w-5 h-5 text-gray-400 mt-1 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    {isOpen ? <div className="px-6 pb-6 sm:px-8 sm:pb-8 border-t border-gray-100">{children}</div> : null}
  </section>
);

const KonvertRPage: React.FC = () => {
  const [openSectionId, setOpenSectionId] = useState('format-conversion');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [demoForm, setDemoForm] = useState({ name: '', email: '' });
  const [isSubmittingDemo, setIsSubmittingDemo] = useState(false);
  const [demoError, setDemoError] = useState<string | null>(null);
  const [demoSuccess, setDemoSuccess] = useState<string | null>(null);
  const [commentForm, setCommentForm] = useState({
    name: '',
    email: '',
    category: 'Review',
    message: '',
  });
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [commentError, setCommentError] = useState<string | null>(null);
  const [commentSuccess, setCommentSuccess] = useState<string | null>(null);
  const [publicComments, setPublicComments] = useState<PublicComment[]>([]);
  const [commentsLoading, setCommentsLoading] = useState(true);

  useEffect(() => {
    const loadComments = async () => {
      try {
        setCommentsLoading(true);
        const comments = await databaseService.getPublicComments('KonvertR');
        setPublicComments(comments);
      } catch (error) {
        console.error('Failed to load public comments:', error);
      } finally {
        setCommentsLoading(false);
      }
    };

    loadComments();
  }, []);

  const handleDemoSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = demoForm.name.trim();
    const email = demoForm.email.trim();

    if (!name || !email) {
      setDemoError('Name and email are required.');
      setDemoSuccess(null);
      return;
    }

    try {
      setIsSubmittingDemo(true);
      setDemoError(null);
      setDemoSuccess(null);

      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.EMAIL.DEMO_REQUEST), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          product: 'KonvertR',
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result?.error || 'Failed to submit demo request');
      }

      setDemoSuccess("Thanks! Your demo request has been sent. We'll get in touch soon.");
      setDemoForm({ name: '', email: '' });
    } catch (error) {
      setDemoError(error instanceof Error ? error.message : 'Failed to submit demo request');
    } finally {
      setIsSubmittingDemo(false);
    }
  };

  const handleCommentSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = commentForm.name.trim();
    const email = commentForm.email.trim();
    const message = commentForm.message.trim();

    if (!name || !email || !message) {
      setCommentError('Name, email, and message are required.');
      setCommentSuccess(null);
      return;
    }

    try {
      setIsSubmittingComment(true);
      setCommentError(null);
      setCommentSuccess(null);

      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.EMAIL.COMMENT_FEEDBACK), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          category: commentForm.category,
          message,
          product: 'KonvertR',
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result?.error || 'Failed to submit your message');
      }

      await databaseService.createPublicComment({
        name,
        email,
        category: commentForm.category as 'Review' | 'Question' | 'Feedback',
        message,
        product: 'KonvertR',
      });

      setCommentSuccess('Thanks! Your message has been sent successfully.');
      setCommentForm({
        name: '',
        email: '',
        category: 'Review',
        message: '',
      });

      const freshComments = await databaseService.getPublicComments('KonvertR');
      setPublicComments(freshComments);
    } catch (error) {
      setCommentError(error instanceof Error ? error.message : 'Failed to submit your message');
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleFocusComments = () => {
    const element = document.getElementById('community-comments');
    if (!element) return;

    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      element.focus({ preventScroll: true });
    }, 120);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative">
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15" />
      </div>

      <div className="relative z-10">
        <div className="bg-white/70 backdrop-blur-sm border-b border-white/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-10">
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

            <section className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-16 right-8 h-56 w-56 rounded-full bg-blue-200/50 blur-3xl" />
                <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-indigo-200/50 blur-3xl" />
                <div className="absolute inset-y-0 right-[34%] w-px bg-gradient-to-b from-transparent via-slate-200/70 to-transparent hidden lg:block" />
              </div>

              <div className="relative grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 items-center px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                      titliHub
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                      Windows Desktop Tool
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      30-day free trial
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500 shadow-sm">
                    Offline data engineering workspace
                  </div>

                  <h1 className="mt-4 text-4xl md:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-gray-900 leading-[0.98]">
                    Convert, inspect, and transform structured data locally without sending payloads to online tools
                  </h1>
                  <p className="mt-4 text-lg md:text-[1.1rem] text-gray-600 leading-relaxed max-w-2xl">
                    KonvertR gives engineering teams a polished Windows desktop tool for moving between JSON, YAML,
                    XML, TOML, CSV, Protobuf, and Properties without depending on scattered online converters or
                    copy-pasting sensitive payloads into browser tools. Reformat data, inspect content, run utility
                    workflows, and keep internal schemas and data inside your environment.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 max-w-3xl">
                    {[
                      '30-day free trial for Windows with portable ZIP download.',
                      'Validation, diff, minify, encoding, and transformation tools included.',
                      'Offline-first processing for sensitive schemas, configs, and payloads.',
                    ].map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-sm text-slate-700 shadow-sm"
                      >
                        <span className="text-blue-700">✓</span>
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={KONVERTR_WINDOWS_TRIAL_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3.5 px-5 rounded-xl shadow-lg shadow-blue-200/60 transition-all duration-200"
                    >
                      Download 30-day free trial
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setDemoError(null);
                        setDemoSuccess(null);
                        setIsDemoModalOpen(true);
                      }}
                      className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-blue-700 font-semibold py-3.5 px-5 rounded-xl border border-blue-200 shadow-sm transition"
                    >
                      Request Demo
                    </button>
                    <button
                      type="button"
                      onClick={handleFocusComments}
                      className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-slate-700 font-semibold py-3.5 px-5 rounded-xl border border-slate-200 shadow-sm transition"
                    >
                      Reviews
                    </button>
                  </div>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { label: 'Trial', value: '30 days' },
                      { label: 'Platform', value: 'Windows' },
                      { label: 'Formats', value: '7+ core formats' },
                      { label: 'Security', value: 'Offline-first' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-gray-100 bg-white/90 px-4 py-3 shadow-sm"
                      >
                        <div className="text-xs uppercase tracking-[0.18em] text-gray-400">{item.label}</div>
                        <div className="text-sm font-bold text-gray-900 mt-1">{item.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:pl-4">
                  <div className="rounded-[1.75rem] border border-slate-800/5 bg-slate-950 text-white p-5 sm:p-6 shadow-[0_24px_60px_rgba(15,23,42,0.24)]">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                          Product Snapshot
                        </p>
                        <h2 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight">
                          One Windows workspace for conversions, cleanup, and daily engineering utilities
                        </h2>
                      </div>
                      <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold">
                        KR
                      </div>
                    </div>

                    <div className="mt-5 space-y-3">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <div className="text-sm font-semibold">Windows portable build</div>
                            <div className="text-xs text-slate-300">30-day free trial</div>
                          </div>
                          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                            ZIP download
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {['Windows only', 'Portable package', 'Offline processing'].map((item) => (
                            <span
                              key={item}
                              className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
                        <div className="text-sm font-semibold">Core formats</div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {['JSON', 'YAML', 'XML', 'CSV', 'TOML', 'Protobuf', 'Properties'].map((item) => (
                            <span
                              key={item}
                              className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
                        <div className="text-sm font-semibold">Built-in utilities</div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {['Validate', 'Diff', 'JWT', 'UUID', 'Hash', 'Encode', 'Transform'].map((item) => (
                            <span
                              key={item}
                              className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
                      Best for teams that want a polished local replacement for one-off scripts and browser-based
                      converters while keeping internal payloads, schemas, and config data under local control.
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <AccordionSection
            id="format-conversion"
            title="Format conversion"
            description="Move cleanly between common structured data formats from one local tool."
            isOpen={openSectionId === 'format-conversion'}
            onToggle={() =>
              setOpenSectionId((current) => (current === 'format-conversion' ? '' : 'format-conversion'))
            }
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6">
              <div className="border border-gray-200 rounded-xl p-6 bg-slate-50/60">
                <div className="text-sm font-semibold text-gray-900 mb-3">Supported conversion flows</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {conversionPairs.map((pair) => (
                    <div
                      key={pair}
                      className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
                    >
                      <span className="text-blue-700">↔</span>
                      <span className="font-medium">{pair}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-gray-200 rounded-xl p-6 bg-slate-50/60">
                <div className="text-sm font-semibold text-gray-900 mb-3">Why teams use it</div>
                {renderCheckList([
                  'Detect content by extension and payload shape',
                  'Keep formatting and structure readable after conversion',
                  'Handle Protobuf conversions with explicit schema support',
                  'Reduce context switching across multiple one-off tools',
                ])}
              </div>
            </div>
          </AccordionSection>

          <AccordionSection
            id="utilities"
            title="Utilities"
            description="Daily engineering helpers for inspection, cleanup, comparison, and transformation."
            isOpen={openSectionId === 'utilities'}
            onToggle={() => setOpenSectionId((current) => (current === 'utilities' ? '' : 'utilities'))}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {utilities.map((section) => (
                <div key={section.title} className="border border-gray-200 rounded-xl p-6 bg-slate-50/60">
                  <div className="inline-flex rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                    {section.label}
                  </div>
                  <div className="text-lg font-semibold text-gray-900 mt-4 mb-3">{section.title}</div>
                  {renderCheckList(section.bullets)}
                </div>
              ))}
            </div>
          </AccordionSection>

          <section className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-10 mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-widest mb-5">
                  Feedback
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-4">
                  Share your review or ask a question
                </h2>
                <p className="text-gray-600 text-base leading-relaxed mb-6">
                  Tried KonvertR already or want to clarify something before downloading? Share your review,
                  feedback, or question here and it will be emailed directly to us.
                </p>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>Share trial experience or workflow feedback</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>Ask setup, conversion, or utility-related questions</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>Your message is emailed directly to the team</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleCommentSubmit} className="rounded-2xl border border-gray-100 bg-slate-50/70 p-6 shadow-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="comment-name" className="block text-sm font-semibold text-gray-900 mb-2">
                      Name
                    </label>
                    <input
                      id="comment-name"
                      type="text"
                      value={commentForm.name}
                      onChange={(event) =>
                        setCommentForm((current) => ({ ...current, name: event.target.value }))
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 shadow-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="comment-email" className="block text-sm font-semibold text-gray-900 mb-2">
                      Email
                    </label>
                    <input
                      id="comment-email"
                      type="email"
                      value={commentForm.email}
                      onChange={(event) =>
                        setCommentForm((current) => ({ ...current, email: event.target.value }))
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 shadow-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="comment-category" className="block text-sm font-semibold text-gray-900 mb-2">
                    Type
                  </label>
                  <select
                    id="comment-category"
                    value={commentForm.category}
                    onChange={(event) =>
                      setCommentForm((current) => ({ ...current, category: event.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 shadow-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="Review">Review</option>
                    <option value="Question">Question</option>
                    <option value="Feedback">Feedback</option>
                  </select>
                </div>

                <div className="mt-4">
                  <label htmlFor="comment-message" className="block text-sm font-semibold text-gray-900 mb-2">
                    Message
                  </label>
                  <textarea
                    id="comment-message"
                    rows={6}
                    value={commentForm.message}
                    onChange={(event) =>
                      setCommentForm((current) => ({ ...current, message: event.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 shadow-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 resize-y"
                    placeholder="Share your review, question, or suggestion..."
                  />
                </div>

                {commentError ? (
                  <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {commentError}
                  </div>
                ) : null}

                {commentSuccess ? (
                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    {commentSuccess}
                  </div>
                ) : null}

                <div className="mt-5">
                  <button
                    type="submit"
                    disabled={isSubmittingComment}
                    className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition-all duration-200"
                  >
                    {isSubmittingComment ? 'Sending…' : 'Submit message'}
                  </button>
                </div>
              </form>
            </div>

            <div
              id="community-comments"
              tabIndex={-1}
              className="mt-10 border-t border-gray-100 pt-8 scroll-mt-24 focus:outline-none"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Community comments</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Reviews, feedback, and questions shared by visitors are visible here.
                  </p>
                </div>
                <span className="inline-flex items-center rounded-full bg-slate-50 border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                  {publicComments.length} {publicComments.length === 1 ? 'comment' : 'comments'}
                </span>
              </div>

              {commentsLoading ? (
                <div className="rounded-2xl border border-gray-100 bg-slate-50/70 px-5 py-6 text-sm text-gray-500">
                  Loading comments…
                </div>
              ) : publicComments.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-gray-200 bg-slate-50/70 px-5 py-8 text-center">
                  <p className="text-sm font-medium text-gray-700">No comments yet</p>
                  <p className="text-sm text-gray-500 mt-1">Be the first to leave a review or ask a question.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {publicComments.map((comment) => (
                    <article
                      key={comment.id}
                      className="rounded-2xl border border-gray-100 bg-white shadow-sm p-5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                        <div>
                          <div className="flex items-center flex-wrap gap-2">
                            <h4 className="text-base font-semibold text-gray-900">{comment.name}</h4>
                            <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                              {comment.category}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 mt-1">{maskEmail(comment.email)}</p>
                        </div>
                        <p className="text-xs text-gray-400">
                          {comment.createdAt?.toDate ? comment.createdAt.toDate().toLocaleString() : ''}
                        </p>
                      </div>

                      <p className="mt-4 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {comment.message}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-widest mb-5">
                  Download Trial
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-3">
                  Try KonvertR on Windows for 30 days
                </h2>
                <p className="text-gray-600 text-base leading-relaxed max-w-2xl">
                  Download the portable Windows build to evaluate conversions, validation, diffing, encoding,
                  hashing, and local data transformation workflows without relying on online tools.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={KONVERTR_WINDOWS_TRIAL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-200/60 transition-all duration-200"
                >
                  Download 30-day free trial
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setDemoError(null);
                    setDemoSuccess(null);
                    setIsDemoModalOpen(true);
                  }}
                  className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-blue-700 font-semibold py-3.5 px-6 rounded-xl border border-blue-200 transition"
                >
                  Request Demo
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {isDemoModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close request demo modal"
            onClick={() => setIsDemoModalOpen(false)}
            className="absolute inset-0 bg-slate-900/45 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-lg rounded-3xl border border-gray-100 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-gray-100 px-6 py-5 sm:px-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-1">
                  Request demo
                </p>
                <h2 className="text-2xl font-bold text-gray-900">Book a KonvertR Demo</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsDemoModalOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition"
                aria-label="Close"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleDemoSubmit} className="px-6 py-6 sm:px-8 sm:py-8">
              <div className="space-y-5">
                <div>
                  <label htmlFor="demo-name" className="block text-sm font-semibold text-gray-900 mb-2">
                    Your name
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    value={demoForm.name}
                    onChange={(event) =>
                      setDemoForm((current) => ({ ...current, name: event.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 shadow-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="demo-email" className="block text-sm font-semibold text-gray-900 mb-2">
                    Email address
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    value={demoForm.email}
                    onChange={(event) =>
                      setDemoForm((current) => ({ ...current, email: event.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 shadow-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    placeholder="you@example.com"
                  />
                </div>

                {demoError ? (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {demoError}
                  </div>
                ) : null}

                {demoSuccess ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    {demoSuccess}
                  </div>
                ) : null}

                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmittingDemo}
                    className="inline-flex w-full sm:w-auto items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition-all duration-200"
                  >
                    {isSubmittingDemo ? 'Sending request…' : 'Send demo request'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsDemoModalOpen(false)}
                    className="inline-flex w-full sm:w-auto items-center justify-center bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-6 rounded-xl border border-gray-200 transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default KonvertRPage;
