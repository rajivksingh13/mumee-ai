import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { databaseService, Workshop } from '../services/databaseService';
import { enrollmentService, EnrollmentStatus } from '../services/enrollmentService';
import { paymentService } from '../services/paymentService';
import { useGeolocation } from '../hooks/useGeolocation';
import { buildApiUrl, API_CONFIG } from '../config/api';

type WorkshopPlanBlock = {
  time: string;
  type: 'Theory' | 'Practical Lab';
  title: string;
  objective?: string;
  bullets: string[];
  repoAlignment?: string;
  deliverable?: string;
};

type WorkshopPlanDay = {
  title: string;
  split: string;
  blocks: WorkshopPlanBlock[];
};

const repoRoot =
  'https://github.com/rajivksingh13/titli-ai/tree/java-ai-agents-google-adk';

const WORKSHOP_SLUG = 'java-ai-agents';

const workshopPlan: WorkshopPlanDay[] = [
  {
    title: 'Day 1 — ADK Foundations + First Tool-Using Agent',
    split: '',
    blocks: [
      {
        time: '00:00 – 00:15',
        type: 'Theory',
        title: 'What is ADK & Core Concepts',
        bullets: [
          'Agent vs chatbot (why agents: tool use + autonomy + workflows)',
          'ADK mental model: Agent • Tool • Workflow • Run loop',
          'Agent types (high level): LlmAgent, workflow agents, custom agents (BaseAgent)',
          'Sessions, state, memory: what we use today (sessions/state) vs what comes later (memory + long-running agents)',
        ],
      },
      {
        time: '00:15 – 00:45',
        type: 'Practical Lab',
        title: 'Project Setup & First Run',
        objective: 'Run a minimal ADK Java agent and see the lifecycle.',
        bullets: [
          'Java 17+, Maven setup',
          'Add ADK dependencies',
          'Configure GOOGLE_API_KEY',
          'Run a minimal LlmAgent using CLI runner',
          'Understand the run/event loop at a high level (stream of events → final response)',
        ],
        repoAlignment: 'java-ai-agent-adk',
        deliverable: '“Hello ADK” agent responding via CLI',
      },
      {
        time: '00:45 – 01:10',
        type: 'Theory',
        title: 'Instruction Design (Agent Prompting)',
        bullets: [
          'Prompt vs agent instruction (instruction is the “behavior contract”)',
          'Tool-first instruction pattern',
          'Define constraints, output contract (format expectations), failure modes (tool fails / input missing)',
          'Determinism vs flexibility (basic mental model)',
        ],
      },
      {
        time: '01:10 – 02:10',
        type: 'Practical Lab',
        title: 'Tool-Using Agent: “HelloTime”',
        objective: 'Build an agent that must use a tool (no guessing).',
        bullets: [
          'Create a custom Function Tool',
          'Typed parameters using @Schema',
          'Implement tool via FunctionTool.create(...) and bind to LlmAgent',
          'Verify tool invocation happened and tool output was used in the response',
          'Test using CLI runner (happy path + missing city)',
        ],
        repoAlignment: 'java-ai-agent-tools-adk',
        deliverable: 'Agent that reliably calls a custom Java tool',
      },
      {
        time: '02:10 – 02:30',
        type: 'Theory',
        title: 'Tooling Patterns & Best Practices (Fundamental Level)',
        bullets: [
          'When to use tools vs pure LLM',
          'Tool input validation basics',
          'Deterministic vs non-deterministic tools (keep tools deterministic today)',
          'Avoiding tool hallucination (instruction + validation + “must call tool” rule)',
        ],
      },
      {
        time: '02:30 – 03:00',
        type: 'Practical Lab',
        title: 'Multi-Tool Agent Mini Project',
        objective: 'Build a multi-tool, instruction-driven agent.',
        bullets: [
          'Add 2–3 tools: time tool, calculator, text formatter',
          'Control tool routing via instructions',
          'Test with adversarial prompts (tries to bypass tools)',
        ],
        repoAlignment: 'java-ai-agent-tools-adk',
        deliverable: 'Runnable multi-tool agent with predictable behavior',
      },
    ],
  },
  {
    title: 'Day 2 — Orchestration, Callbacks & Multi-Agent System',
    split: '',
    blocks: [
      {
        time: '00:00 – 00:20',
        type: 'Theory',
        title: 'Orchestration & Multi-Agent Architecture (Basics)',
        bullets: [
          'Why single agents break at scale (complexity + mixed responsibilities)',
          'Specialist agents vs monolith agent',
          'Deterministic workflows vs flexible delegation (we focus on deterministic first)',
          'Common patterns: Planner → Executor → Formatter, Coordinator → Specialists',
        ],
      },
      {
        time: '00:20 – 01:10',
        type: 'Practical Lab',
        title: 'Workflow Agents',
        objective: 'Orchestrate agent steps using workflows.',
        bullets: [
          'Build a SequentialAgent pipeline',
          'Optional intro: ParallelAgent (what it’s for), LoopAgent (what it’s for)',
          'Example workflow: plan step (simple) → tool execution → answer formatting',
        ],
        repoAlignment: 'java-ai-workflow-agent-adk',
        deliverable: 'End-to-end orchestrated workflow agent',
      },
      {
        time: '01:10 – 01:30',
        type: 'Theory',
        title: 'Runtime, Debugging & Observability',
        bullets: [
          'CLI vs Dev UI (when to use which)',
          'Understanding agent runs (events, tool calls, final response)',
          'Event loop lifecycle (conceptual)',
          'RunConfig (conceptual overview)',
          'What “resume” means (conceptual)',
        ],
      },
      {
        time: '01:30 – 02:10',
        type: 'Practical Lab',
        title: 'Callbacks & Trace-Style Logging',
        objective: 'Observe what agents actually do.',
        bullets: [
          'Add callbacks for requests, responses, and tool calls',
          'Produce simple trace logs',
          'Debug incorrect tool usage using traces',
        ],
        repoAlignment: 'java-ai-callback-agent-adk',
        deliverable: 'Observable agent with clear execution traces',
      },
      {
        time: '02:10 – 02:30',
        type: 'Theory',
        title: 'Custom Agents & Safety Patterns (Fundamental)',
        bullets: [
          'When to extend BaseAgent (simple custom control logic)',
          'Input validation patterns (reject/normalize)',
          'Output guardrails (format constraints)',
          'Simple policy enforcement (basic “allowed tools / allowed outputs” rules)',
        ],
      },
      {
        time: '02:30 – 03:00',
        type: 'Practical Lab',
        title: 'Capstone — Multi-Agent Mini System',
        objective: 'Build a realistic mini agent system with clean responsibilities.',
        bullets: [
          'Architecture: Coordinator Agent (orchestrates + final composition)',
          'Specialist Agents: Tool Agent, Formatter Agent, Validator Agent',
          'Flow: Coordinator delegates → specialists return structured results → coordinator composes deterministically',
        ],
        repoAlignment: 'java-ai-custom-agent-adk',
        deliverable:
          'Runnable multi-agent app (CLI) + demo script (example prompts) + clear separation of responsibilities',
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
  const [openDayIdx, setOpenDayIdx] = useState<number>(0);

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

  const pageOverview = useMemo(() => {
    const fallback =
      'A basic/fundamental workshop for Java developers to build tool-using AI agents using Google ADK - build, run, observe, and refine with repeatable patterns.';

    const raw = (overviewDescription || '').trim();
    if (!raw) return fallback;

    // Override this specific copy if it exists in Firestore content.
    if (raw.includes('This comprehensive workshop teaches you how to create AI agents using Java')) {
      return fallback;
    }

    return raw;
  }, [overviewDescription]);

  // This workshop is intentionally positioned as a basic/fundamental, short-format program.
  // Keep these labels consistent regardless of Firestore shape.
  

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

  const pageTitle = useMemo(() => {
    const raw = (workshop?.title || 'Build AI Agents using Java and Google ADK').trim();
    return raw === 'Create AI Agents using Java and Google ADK'
      ? 'Build AI Agents using Java and Google ADK'
      : raw;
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
        courseTitle: pageTitle,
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
            courseTitle: pageTitle,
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
              <span className="font-semibold">{pageTitle || 'Java + Google ADK Workshop'}</span>. Check your email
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative">
      {/* Ambient blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-15" />
      </div>

      {/* Hero */}
      <div className="relative z-10 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10">
          <nav className="mb-6 flex items-center gap-2 text-sm text-gray-400" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-gray-600 transition">Home</Link>
            <span>/</span>
            <Link to="/workshops" className="hover:text-gray-600 transition">Workshops</Link>
            <span>/</span>
            <span className="text-gray-700 font-medium">Google ADK</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Early Access — Register Interest
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                  Workshop
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                  Java + Google ADK
                </span>
                <a
                  href={repoRoot}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 transition"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.57v-2c-3.34.72-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.72.08-.72 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.48.99.1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013-.4c1.02.005 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.68.83.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  GitHub Reference Repo
                </a>
              </div>

              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
                {pageTitle}
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
                {pageOverview}
              </p>

              {/* Stats strip */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: '📅', label: 'Duration', value: '2 Days' },
                  { icon: '🧪', label: 'Format', value: 'Hands-on Labs' },
                  { icon: '☕', label: 'Stack', value: 'Java 17 + ADK' },
                  { icon: '🎯', label: 'Level', value: 'Fundamental' },
                ].map((s) => (
                  <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
                    <span className="text-2xl">{s.icon}</span>
                    <div>
                      <p className="text-xs text-gray-400 leading-none">{s.label}</p>
                      <p className="text-sm font-bold text-gray-900 mt-0.5">{s.value}</p>
                    </div>
                  </div>
                ))}
              </div>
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
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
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

            <section>
              <div className="flex items-center gap-3 mb-5">
                <h2 className="text-xl font-bold text-gray-900">Workshop Plan</h2>
                <span className="text-xs font-medium text-gray-400 bg-white border border-gray-200 rounded-full px-3 py-1 shadow-sm">
                  2 days · 6 hrs total
                </span>
              </div>

              <div className="space-y-4">
                {workshopPlan.map((day, dayIdx) => (
                  <div key={day.title} className="bg-white border border-gray-100 rounded-2xl shadow overflow-hidden">

                    {/* Day header — accordion toggle */}
                    <button
                      type="button"
                      onClick={() => setOpenDayIdx(openDayIdx === dayIdx ? -1 : dayIdx)}
                      className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold text-white bg-gradient-to-br ${dayIdx === 0 ? 'from-blue-500 to-indigo-500' : 'from-purple-500 to-pink-500'}`}>
                          {dayIdx + 1}
                        </span>
                        <span className="font-bold text-gray-900 text-sm sm:text-base">{day.title}</span>
                      </div>
                      <svg
                        className={`w-5 h-5 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDayIdx === dayIdx ? 'rotate-180' : ''}`}
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Blocks */}
                    {openDayIdx === dayIdx && (
                      <div className="border-t border-gray-100 divide-y divide-gray-50">
                        {day.blocks.map((b) => (
                          <div key={`${day.title}-${b.time}-${b.title}`} className="px-6 py-5">

                            {/* Block header */}
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                              <span className="text-xs font-mono font-medium text-gray-500 bg-gray-100 rounded-md px-2 py-0.5">
                                {b.time}
                              </span>
                              <span className={`inline-flex items-center gap-1 text-xs font-semibold rounded-full px-2.5 py-0.5 ${
                                b.type === 'Theory'
                                  ? 'bg-blue-50 text-blue-700 border border-blue-100'
                                  : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                              }`}>
                                {b.type === 'Theory' ? '📖' : '🧪'} {b.type}
                              </span>
                              <span className="font-semibold text-gray-900 text-sm">{b.title}</span>
                            </div>

                            {/* Objective callout */}
                            {b.objective && (
                              <div className="mb-3 flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
                                <span className="text-amber-600 text-xs font-bold mt-0.5 flex-shrink-0">Goal</span>
                                <p className="text-xs text-amber-900 leading-relaxed">{b.objective}</p>
                              </div>
                            )}

                            {/* Bullets with ▸ chevrons */}
                            <ul className="space-y-1.5 mb-3">
                              {b.bullets.map((bullet) => (
                                <li key={bullet} className="flex items-start gap-2 text-sm text-gray-600">
                                  <span className="text-gray-300 mt-1 flex-shrink-0 text-xs">▸</span>
                                  {bullet}
                                </li>
                              ))}
                            </ul>

                            {/* Repo + deliverable footer */}
                            {(b.repoAlignment || b.deliverable) && (
                              <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-100">
                                {b.repoAlignment && (
                                  <a
                                    href={`${repoRoot}/${b.repoAlignment}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 hover:bg-slate-100 transition"
                                  >
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.57v-2c-3.34.72-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.72.08-.72 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.48.99.1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013-.4c1.02.005 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.68.83.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                                    </svg>
                                    {b.repoAlignment}
                                  </a>
                                )}
                                {b.deliverable && (
                                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-lg px-2.5 py-1">
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {b.deliverable}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Reference repo — gated behind enrollment + payment */}
            <section className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden">
              <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100">
                <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.57v-2c-3.34.72-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.72.08-.72 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.48.99.1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013-.4c1.02.005 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.68.83.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <h2 className="text-base font-bold text-gray-900">Reference Repo (GitHub)</h2>
                {enrollmentStatus.canAccess ? (
                  <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 018 0v4m-4 4v2m-6 4h12a2 2 0 002-2v-5a2 2 0 00-2-2H6a2 2 0 00-2 2v5a2 2 0 002 2z" />
                    </svg>
                    Unlocked
                  </span>
                ) : (
                  <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-gray-500 bg-gray-100 border border-gray-200 rounded-full px-2 py-0.5">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Locked
                  </span>
                )}
              </div>

              {enrollmentStatus.canAccess ? (
                /* ── Enrolled + paid: show all repo links ── */
                <div className="px-6 py-4">
                  <p className="text-xs text-gray-500 mb-3">Starter code used in the labs.</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Repo root', href: repoRoot },
                      { label: 'java-ai-agent-adk', href: `${repoRoot}/java-ai-agent-adk` },
                      { label: 'java-ai-agent-tools-adk', href: `${repoRoot}/java-ai-agent-tools-adk` },
                      { label: 'java-ai-workflow-agent-adk', href: `${repoRoot}/java-ai-workflow-agent-adk` },
                      { label: 'java-ai-callback-agent-adk', href: `${repoRoot}/java-ai-callback-agent-adk` },
                      { label: 'java-ai-custom-agent-adk', href: `${repoRoot}/java-ai-custom-agent-adk` },
                    ].map((r) => (
                      <a
                        key={r.label}
                        href={r.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 transition"
                      >
                        {r.label}
                        <svg className="w-3 h-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                /* ── Not enrolled / payment pending: locked teaser ── */
                <div className="px-6 py-5">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">Reference repos are locked</p>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                        6 lab repositories unlock after enrollment &amp; payment confirmation.
                      </p>
                    </div>
                    {/* Blurred repo chip previews */}
                    <div className="flex flex-wrap justify-center gap-1.5 mt-1 select-none pointer-events-none">
                      {['java-ai-agent-adk', 'java-ai-agent-tools-adk', 'java-ai-workflow-agent-adk'].map((name) => (
                        <span
                          key={name}
                          className="inline-block px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 text-slate-400 border border-slate-200 blur-[2px]"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleEnroll}
                      disabled={isEnrolling || loading || !workshop}
                      className="mt-1 w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-5 rounded-lg shadow-lg transition-all duration-200 text-xs"
                    >
                      {isEnrolling ? (
                        <>
                          <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                          </svg>
                          Enrolling…
                        </>
                      ) : 'Enroll to Access'}
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-24">
            <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Prerequisites</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">•</span>
                  <span>Java 17+ and basic Java development experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">•</span>
                  <span>Maven 3.9+ installed (we use Maven examples)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">•</span>
                  <span>Gemini API key set as <span className="font-medium">GOOGLE_API_KEY</span></span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">•</span>
                  <span>Comfort with HTTP + JSON is helpful (not mandatory)</span>
                </li>
              </ul>
            </section>

            

            
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleADKWorkshop;

