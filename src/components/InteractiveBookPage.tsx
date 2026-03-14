import React from 'react';

const AMAZON_URL =
  'https://www.amazon.in/dp/B0FWYLXPF5?tag=cuelinkss26622-21&th=1&psc=1&geniuslink=true';

const StarRating: React.FC = () => (
  <div className="flex items-center gap-1" aria-label="5 star rating">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.539 1.118L10 15.347l-3.952 2.778c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.049 2.927z" />
      </svg>
    ))}
  </div>
);

const KindleCTA: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'lg' }) => (
  <a
    href={AMAZON_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 transform hover:scale-105 select-none ${
      size === 'lg' ? 'px-8 py-4 text-base' : 'px-6 py-3 text-sm'
    }`}
  >
    <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C9.5 5.5 8 8.5 8 11a4 4 0 008 0c0-2.5-1.5-5.5-4-9zm0 14a2 2 0 110-4 2 2 0 010 4z" />
    </svg>
    Get your Kindle Copy
  </a>
);

// ─── What you'll learn ────────────────────────────────────────────────────────
const learnItems = [
  {
    icon: '🎯',
    title: 'Prompt Techniques That Actually Work',
    points: [
      'ELI5, Iterative Refinement & Delimiters',
      'Zero-shot & Few-shot Prompting',
      'Meta Prompting',
      'Reward & Punishment Frameworks',
    ],
    color: 'from-blue-500 to-indigo-500',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    icon: '✨',
    title: 'Personalisation Secrets',
    points: [
      'Custom Instructions, Projects & Memory',
      'Thinking Mode vs. Deep Research',
      'Prevent "AI fatigue" — humanise AI responses',
    ],
    color: 'from-purple-500 to-pink-500',
    bg: 'bg-purple-50',
    border: 'border-purple-100',
  },
  {
    icon: '🧠',
    title: 'AI Fundamentals Without the Jargon',
    points: [
      'Hallucinations & LLM Poisoning explained',
      'Diffusion Models & Guardrails',
      'Visual illustrations for every concept',
    ],
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
  },
  {
    icon: '⚡',
    title: 'Practical, Actionable Knowledge',
    points: [
      'Try-it-Now activities in every chapter',
      'Downloadable prompt templates',
      'Works with free ChatGPT / Gemini',
    ],
    color: 'from-orange-500 to-amber-500',
    bg: 'bg-orange-50',
    border: 'border-orange-100',
  },
];

// ─── What makes it different ──────────────────────────────────────────────────
const differentiators = [
  {
    icon: '🦋',
    title: 'Visual Storytelling with Medha',
    desc: "Follow 'Medha' (Sanskrit for intellect) — a character crafted to make every AI concept click.",
  },
  {
    icon: '🧩',
    title: 'Metaphors That Stick',
    desc: 'Concepts explained through everyday analogies you can recall and apply instantly.',
  },
  {
    icon: '🎮',
    title: 'Interactive Experience',
    desc: 'Quizzes, fun facts & Try-it-Now activities keep you engaged cover to cover.',
  },
  {
    icon: '📥',
    title: 'Complimentary Resources',
    desc: 'Gain access to a curated collection of downloadable prompt templates.',
  },
  {
    icon: '🚀',
    title: 'Perfect for Beginners',
    desc: 'Zero prerequisites. Nearly everything works with free ChatGPT or Gemini.',
  },
];

const InteractiveBookPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 font-sans">

      {/* Ambient blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
      </div>

      <div className="relative z-10">

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section className="pt-24 pb-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Left — copy */}
              <div className="order-2 lg:order-1 text-center lg:text-left">
                {/* Kindle badge */}
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-widest mb-6 shadow-sm">
                  <svg className="w-3.5 h-3.5 text-orange-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C9.5 5.5 8 8.5 8 11a4 4 0 008 0c0-2.5-1.5-5.5-4-9zm0 14a2 2 0 110-4 2 2 0 010 4z"/>
                  </svg>
                  Kindle Edition — Available Now
                </span>

                <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-5 tracking-tight">
                  GenAI Made{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Simple
                  </span>
                </h1>

                <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-lg mx-auto lg:mx-0">
                  Master Generative AI from first principles — prompting secrets, AI fundamentals,
                  and hands-on activities. No PhD, no jargon, no prior experience required.
                </p>

                {/* Stars + tag row */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8">
                  <StarRating />
                  <span className="text-gray-400 text-xs">on Amazon</span>
                  <span className="w-px h-4 bg-gray-300" />
                  <span className="text-xs text-gray-500 font-medium">Beginner Friendly</span>
                  <span className="w-px h-4 bg-gray-300" />
                  <span className="text-xs text-gray-500 font-medium">Works with Free ChatGPT</span>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <KindleCTA size="lg" />
                  <p className="text-gray-400 text-xs">Kindle Edition · Read on any device</p>
                </div>
              </div>

              {/* Right — book cover */}
              <div className="order-1 lg:order-2 flex justify-center">
                <a
                  href={AMAZON_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get your Kindle copy on Amazon"
                  className="group relative"
                >
                  <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-blue-200/60 to-indigo-200/60 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative bg-white/80 backdrop-blur-sm border border-gray-100 rounded-3xl shadow-2xl p-8">
                    <img
                      src="/interactive-book-bundle/assets/book-cover.png"
                      alt="GenAI Made Simple Kindle cover"
                      className="w-56 sm:w-64 md:w-72 rounded-xl shadow-lg transition-transform duration-300 group-hover:-translate-y-2"
                      style={{ objectFit: 'contain' }}
                    />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHAT YOU'LL LEARN ────────────────────────────────────────────── */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">Inside the Book</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">What You'll Learn</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {learnItems.map((item) => (
                <div
                  key={item.title}
                  className={`${item.bg} border ${item.border} rounded-2xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl shadow`}>
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm leading-snug">{item.title}</h3>
                  <ul className="space-y-1.5">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed">
                        <span className="mt-0.5 text-blue-400 flex-shrink-0">✓</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHAT MAKES IT DIFFERENT ──────────────────────────────────────── */}
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 mb-2">Not Your Typical AI Book</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">What Makes it Different?</h2>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-3xl shadow-xl p-8 md:p-10">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {differentiators.map((d) => (
                  <div key={d.title} className="flex gap-4 items-start">
                    <span className="text-3xl flex-shrink-0">{d.icon}</span>
                    <div>
                      <p className="font-bold text-gray-900 text-sm mb-1">{d.title}</p>
                      <p className="text-gray-500 text-xs leading-relaxed">{d.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CURIOSITY HOOKS ──────────────────────────────────────────────── */}
        

        {/* ── MEDHA CALLOUT ────────────────────────────────────────────────── */}
        

        {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white/85 backdrop-blur-sm shadow-2xl">
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-16 -right-10 h-40 w-40 rounded-full bg-blue-200/40 blur-3xl" />
                <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-indigo-200/40 blur-3xl" />
              </div>

              <div className="relative px-6 py-10 sm:px-10 sm:py-12 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-widest shadow-sm mb-5">
                  <svg className="w-3.5 h-3.5 text-orange-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C9.5 5.5 8 8.5 8 11a4 4 0 008 0c0-2.5-1.5-5.5-4-9zm0 14a2 2 0 110-4 2 2 0 010 4z"/>
                  </svg>
                  Kindle Edition
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                  Start Reading Today
                </h2>
                <p className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                  Get instant access to a practical, beginner-friendly guide to Generative AI. Read on
                  Kindle, phone, tablet, or laptop — no Kindle device required.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto mb-8">
                  {[
                    'Instant Kindle delivery',
                    'Readable on any device',
                    'Includes practical AI exercises',
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-gray-100 bg-slate-50/80 px-4 py-3 text-sm font-medium text-gray-700 shadow-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex flex-col items-center gap-4">
                  <KindleCTA size="lg" />
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <StarRating />
                    <span className="text-gray-400 text-xs">on Amazon India</span>
                    <span className="w-px h-4 bg-gray-300" />
                    <span className="text-gray-400 text-xs">Secure Amazon checkout</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default InteractiveBookPage;
