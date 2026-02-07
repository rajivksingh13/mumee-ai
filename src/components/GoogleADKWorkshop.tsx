import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { databaseService, Workshop } from '../services/databaseService';
import { enrollmentService, EnrollmentStatus } from '../services/enrollmentService';
import { paymentService } from '../services/paymentService';
import { useGeolocation } from '../hooks/useGeolocation';
import { buildApiUrl, API_CONFIG } from '../config/api';

type CurriculumItem = {
  title: string;
  points: string[];
};

type RepoExample = {
  title: string;
  description: string;
  links: Array<{
    label: string;
    href: string;
  }>;
};

const repoRoot =
  'https://github.com/rajivksingh13/titli-ai/tree/java-ai-agents-google-adk';

const WORKSHOP_SLUG = 'java-ai-agents';

const curriculum: CurriculumItem[] = [
  {
    title: 'Foundations: Agents, Tools, and ADK concepts',
    points: [
      'What “agents” are (vs. chatbots) and where they fit in real products',
      'Tool calling basics: inputs/outputs, schemas, validation, safety',
      'Designing reliable agent workflows (plans, retries, guardrails)',
    ],
  },
  {
    title: 'Google ADK (Agent Development Kit) in Java',
    points: [
      'Core concepts: agents, tools, structured I/O, orchestration',
      'Function tools + multi-tool agents in Java',
      'Callbacks/guardrails for safety and reliability',
    ],
  },
  {
    title: 'Workflows: sequential, loop, parallel research',
    points: [
      'Sequential and loop agents for step-by-step execution',
      'Parallel research patterns and tool-driven workflows',
      'Integrating search (setup guide) and production readiness',
    ],
  },
  {
    title: 'Capstone: ship a Java ADK agent project',
    points: [
      'End-to-end build: Java ADK agent + tool(s) + workflow',
      'Deploy checklist and security review',
      'Demo day: live walkthrough and Q&A',
    ],
  },
];

const repoExamples: RepoExample[] = [
  {
    title: 'Core ADK Agents (Java)',
    description:
      'Build your first ADK LLM agent, then progress to function tools and structured I/O patterns.',
    links: [
      { label: 'Folder', href: `${repoRoot}/java-ai-agent-adk` },
      {
        label: 'README (LLM Agent)',
        href: `${repoRoot}/java-ai-agent-adk/README_AdkLLMAgent.md`,
      },
      {
        label: 'README (Function Tool Agent)',
        href: `${repoRoot}/java-ai-agent-adk/README_AdkLLMFunctionToolAgent.md`,
      },
      {
        label: 'README (Structured I/O Agent)',
        href: `${repoRoot}/java-ai-agent-adk/README_AdkLLMStructureIOAgent.md`,
      },
    ],
  },
  {
    title: 'Tools with ADK',
    description:
      'Hands-on examples for wiring tools into Java ADK agents and validating end-to-end tool calls.',
    links: [{ label: 'Folder', href: `${repoRoot}/java-ai-agent-tools-adk` }],
  },
  {
    title: 'Callbacks & Guardrails',
    description:
      'Before/after callbacks around the model, tools, and agent execution—plus a guardrail example.',
    links: [
      { label: 'Folder', href: `${repoRoot}/java-ai-callback-agent-adk` },
      {
        label: 'Before Model Guardrail',
        href: `${repoRoot}/java-ai-callback-agent-adk/BeforeModelGuardrailExample_EXPLANATION.md`,
      },
      {
        label: 'After Tool Callback',
        href: `${repoRoot}/java-ai-callback-agent-adk/AfterToolCallbackExample_EXPLANATION.md`,
      },
    ],
  },
  {
    title: 'Custom Agents',
    description:
      'How to implement custom agent behavior in Java ADK (with deep-dive explanation notes).',
    links: [
      { label: 'Folder', href: `${repoRoot}/java-ai-custom-agent-adk` },
      {
        label: 'Explanation',
        href: `${repoRoot}/java-ai-custom-agent-adk/CustomAgentAdk_EXPLANATION.md`,
      },
    ],
  },
  {
    title: 'Agent Workflows',
    description:
      'Sequential, loop, and parallel research workflows with practical setup notes for search.',
    links: [
      { label: 'Folder', href: `${repoRoot}/java-ai-workflow-agent-adk` },
      {
        label: 'Sequential Agent',
        href: `${repoRoot}/java-ai-workflow-agent-adk/README_SequentialAgent.md`,
      },
      {
        label: 'Loop Agent',
        href: `${repoRoot}/java-ai-workflow-agent-adk/README_LoopAgent.md`,
      },
      {
        label: 'Parallel Research',
        href: `${repoRoot}/java-ai-workflow-agent-adk/README_ParallelResearch.md`,
      },
      {
        label: 'Google Search Setup',
        href: `${repoRoot}/java-ai-workflow-agent-adk/GOOGLE_SEARCH_SETUP.md`,
      },
    ],
  },
];

const GoogleADKWorkshop: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { countryCode, loading: locationLoading } = useGeolocation();

  const [workshop, setWorkshop] = useState<Workshop | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [enrollmentSuccess, setEnrollmentSuccess] = useState(false);
  const [enrollmentStatus, setEnrollmentStatus] = useState<EnrollmentStatus>({
    isEnrolled: false,
    enrollment: null,
    progress: null,
    canAccess: false,
    isCompleted: false,
  });

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const workshopData = await databaseService.getWorkshopBySlug(WORKSHOP_SLUG);
        setWorkshop(workshopData);

        if (user && workshopData?.id) {
          const status = await enrollmentService.getEnrollmentStatus(user.uid, workshopData.id);
          setEnrollmentStatus(status);
        } else {
          setEnrollmentStatus({
            isEnrolled: false,
            enrollment: null,
            progress: null,
            canAccess: false,
            isCompleted: false,
          });
        }
      } catch (e) {
        console.error('Error loading Java ADK workshop:', e);
        setError('Failed to load workshop data');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user]);

  const overviewDescription = useMemo(() => {
    const anyWorkshop: any = workshop as any;
    if (!anyWorkshop) return null;

    if (typeof anyWorkshop.overview === 'string') return anyWorkshop.overview;
    if (anyWorkshop.overview?.description) return anyWorkshop.overview.description;
    return anyWorkshop.description || null;
  }, [workshop]);

  const sidebarLevel = useMemo(() => {
    const anyWorkshop: any = workshop as any;
    if (!anyWorkshop) return 'Intermediate → Advanced';
    if (typeof anyWorkshop.overview === 'object' && anyWorkshop.overview?.level) return anyWorkshop.overview.level;
    return anyWorkshop.level || 'Intermediate → Advanced';
  }, [workshop]);

  const sidebarFormat = useMemo(() => {
    const anyWorkshop: any = workshop as any;
    if (!anyWorkshop) return 'Hands-on workshop';
    if (typeof anyWorkshop.overview === 'object' && anyWorkshop.overview?.format) return anyWorkshop.overview.format;
    return anyWorkshop.format || 'Hands-on workshop';
  }, [workshop]);

  const sidebarDuration = useMemo(() => {
    const anyWorkshop: any = workshop as any;
    if (!anyWorkshop) return '16 hours';
    const d = anyWorkshop.duration ?? anyWorkshop.overview?.duration;
    return typeof d === 'number' ? `${d} hours` : '16 hours';
  }, [workshop]);

  const priceDisplay = useMemo(() => {
    const amount = workshop?.price ?? 4999;
    const currency = workshop?.currency ?? 'INR';

    try {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
      }).format(amount);
    } catch {
      return `${currency} ${amount}`;
    }
  }, [workshop]);

  const modules = useMemo(() => {
    const anyWorkshop: any = workshop as any;
    if (!anyWorkshop) return [];

    // Support both shapes: curriculum.modules (preferred) or top-level modules array.
    const fromCurriculum = anyWorkshop.curriculum?.modules;
    if (Array.isArray(fromCurriculum)) return fromCurriculum;

    if (Array.isArray(anyWorkshop.modules)) return anyWorkshop.modules;

    return [];
  }, [workshop]);

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login?redirect=/workshops/google-adk');
      return;
    }

    if (!workshop) {
      setError('Workshop data not available');
      return;
    }

    try {
      setIsEnrolling(true);
      setError(null);
      setEnrollmentSuccess(false);

      // Location is optional; keep INR pricing from Firestore doc.
      const userLocation = locationLoading
        ? undefined
        : {
            countryCode: countryCode || 'IN',
            countryName: countryCode === 'IN' ? 'India' : undefined,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          };

      const paymentResult = await paymentService.processPayment({
        amount: workshop.price,
        currency: workshop.currency,
        courseId: workshop.id,
        courseTitle: workshop.title,
        userName: user.displayName || 'User',
        userEmail: user.email || '',
        userId: user.uid,
        userCountryCode: countryCode || 'IN',
        userLocation,
      });

      if (!paymentResult.success) {
        throw new Error(paymentResult.error || 'Payment failed');
      }

      await enrollmentService.enrollUser(user.uid, workshop.id, workshop, {
        amount: workshop.price,
        currency: workshop.currency,
        status: 'completed',
        paymentMethod: 'razorpay',
        paymentId: paymentResult.paymentId,
        orderId: paymentResult.orderId,
        userLocation,
      });

      // Best-effort enrollment email (local env controls Resend).
      try {
        await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.EMAIL.ENROLLMENT), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: user.email || '',
            courseTitle: workshop.title,
            coursePrice: workshop.price,
            paymentId: paymentResult.paymentId || 'PAID_ENROLLMENT',
            orderId: paymentResult.orderId || `paid_${Date.now()}`,
            userName: user.displayName || 'User',
          }),
        });
      } catch (emailErr) {
        console.warn('Enrollment email failed (non-blocking):', emailErr);
      }

      setEnrollmentSuccess(true);
      const status = await enrollmentService.getEnrollmentStatus(user.uid, workshop.id);
      setEnrollmentStatus(status);
    } catch (e: any) {
      console.error('Enrollment failed:', e);
      setError(e?.message || 'Failed to enroll');
    } finally {
      setIsEnrolling(false);
    }
  };

  if (enrollmentSuccess) {
    return (
      <div className="bg-gradient-to-br from-[#e3e7ef] via-[#d1e3f8] to-[#b6c6e3] min-h-screen py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white/70 border border-green-100 rounded-2xl shadow-2xl p-8 backdrop-blur-2xl">
            <div className="text-6xl mb-6">🎉</div>
            <h1 className="text-3xl font-bold text-green-600 mb-4">Enrollment Successful!</h1>
            <p className="text-gray-700 mb-6">
              You&apos;ve successfully enrolled in{' '}
              <span className="font-semibold">{workshop?.title || 'Java + Google ADK Workshop'}</span>. Check your email
              for workshop details and access instructions.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800 font-semibold">Workshop Access: Paid</p>
              <p className="text-green-700">You can start learning immediately!</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setEnrollmentSuccess(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-blue-500 via-purple-500 to-teal-400 hover:from-blue-600 hover:to-teal-500 text-white font-semibold px-6 py-3 rounded-lg shadow transition"
            >
              Start Learning
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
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
              <li className="text-gray-900 font-medium">Google ADK Workshop</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-amber-100 text-amber-800">
                  Coming Soon
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  Workshop
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                  Java + ADK
                </span>
                <a
                  href={repoRoot}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-slate-100 text-slate-800 hover:bg-slate-200 transition"
                >
                  GitHub Reference Repo
                </a>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {workshop?.title || 'Create AI Agents using Java and Google ADK'}
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                {overviewDescription ||
                  'Build Java-based agents with Google ADK, using real patterns from our public reference projects: tools, callbacks/guardrails, custom agents, and workflow agents (sequential/loop/parallel research).'}
              </p>
            </div>

            {/* CTA Card */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-amber-600 mb-2">{priceDisplay}</div>
                  <div className="text-gray-600">
                    {loading ? 'Loading workshop…' : workshop ? 'Enrollment is open' : 'Workshop not found'}
                  </div>
                </div>

                {enrollmentStatus.isEnrolled ? (
                  <div className="w-full inline-flex items-center justify-center bg-emerald-50 text-emerald-800 font-semibold py-3 px-6 rounded-lg border border-emerald-200">
                    Enrolled
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleEnroll}
                    disabled={isEnrolling || loading || !workshop}
                    className="w-full inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-all duration-200"
                  >
                    {isEnrolling ? 'Processing…' : 'Enroll Now'}
                  </button>
                )}

                <div className="mt-4 text-sm text-gray-500 text-center">
                  Or <Link to="/contact" className="text-blue-600 hover:text-blue-700 font-medium">contact us</Link> for corporate batches.
                </div>

                {error ? (
                  <div className="mt-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
                    {error}
                  </div>
                ) : null}

                {enrollmentSuccess ? (
                  <div className="mt-4 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    Enrollment successful. Check your email for confirmation.
                  </div>
                ) : null}

                <div className="mt-6 border-t border-gray-100 pt-4 text-sm text-gray-600 space-y-2">
                  <div className="flex items-center justify-between">
                    <span>Level</span>
                    <span className="font-medium text-gray-900">{sidebarLevel}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Format</span>
                    <span className="font-medium text-gray-900">{sidebarFormat}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Duration</span>
                    <span className="font-medium text-gray-900">{sidebarDuration}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What you’ll build</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">•</span>
                  <span>Java ADK agents that call tools reliably (function tools + structured I/O)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">•</span>
                  <span>Callbacks/guardrails around model/tool/agent execution for safer outputs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">•</span>
                  <span>Workflow agents: sequential steps, loop retries, and parallel research</span>
                </li>
              </ul>
            </section>

            {modules.length ? (
              <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Modules</h2>
                <div className="space-y-3">
                  {modules.slice(0, 6).map((m: any, idx: number) => (
                    <div key={m?.id || `${m?.title || 'module'}-${idx}`} className="border border-gray-200 rounded-lg p-4">
                      <div className="font-semibold text-gray-900">{m?.title || `Module ${idx + 1}`}</div>
                      {m?.description ? <div className="text-sm text-gray-600 mt-1">{m.description}</div> : null}
                    </div>
                  ))}
                  {modules.length > 6 ? (
                    <div className="text-sm text-gray-500">+ {modules.length - 6} more modules</div>
                  ) : null}
                </div>
              </section>
            ) : null}

            <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Reference projects (GitHub)</h2>
                  <p className="text-gray-600 mt-1">
                    This workshop is aligned to the examples in{' '}
                    <a
                      href={repoRoot}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-700 hover:text-blue-800 font-medium"
                    >
                      `titli-ai` → `java-ai-agents-google-adk`
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {repoExamples.map((ex) => (
                  <div
                    key={ex.title}
                    className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition bg-white"
                  >
                    <div className="text-lg font-semibold text-gray-900">{ex.title}</div>
                    <div className="text-sm text-gray-600 mt-1">{ex.description}</div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {ex.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-800 border border-blue-100 hover:bg-blue-100 transition"
                        >
                          {l.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Curriculum</h2>
              <div className="space-y-4">
                {curriculum.map((item) => (
                  <div key={item.title} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                    </div>
                    <div className="p-6">
                      <ul className="space-y-2">
                        {item.points.map((p) => (
                          <li key={p} className="flex items-start text-gray-700">
                            <span className="text-emerald-600 mr-3 mt-1">✓</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Prerequisites</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">•</span>
                  <span>Basic Java + Gradle familiarity</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">•</span>
                  <span>Comfort with HTTP APIs (requests, auth, JSON)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">•</span>
                  <span>Interest in building agentic workflows</span>
                </li>
              </ul>
            </section>

            <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Workshop repo</h3>
              <p className="text-sm text-gray-700 mb-4">
                Use these projects as your base templates during the workshop.
              </p>
              <a
                href={repoRoot}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center w-full bg-white hover:bg-gray-50 text-slate-900 font-semibold py-3 px-4 rounded-lg border border-slate-200 transition"
              >
                Open `java-ai-agents-google-adk`
              </a>
            </section>

            <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Want OpenAPI tooling?</h3>
              <p className="text-sm text-gray-700 mb-4">
                See our curated OpenAPI tooling list (design, docs, testing, codegen).
              </p>
              <Link
                to="/tools/openapi"
                className="inline-flex items-center justify-center w-full bg-white hover:bg-gray-50 text-blue-700 font-semibold py-3 px-4 rounded-lg border border-blue-200 transition"
              >
                View OpenAPI Tools
              </Link>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleADKWorkshop;

