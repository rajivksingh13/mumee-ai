import React from 'react';


const InteractiveBookPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <section className="pt-[72px] pb-16 bg-gradient-to-br from-white via-emerald-50/70 to-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500 mb-4">
                Interactive Workbook
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight mb-6">
                The guided playground for <span className="text-emerald-600">GenAI Made Simple</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
                Launch the immersive version of the book—complete with drag-and-drop challenges,
                micro-quizzes, unlockable chapters, and hands-on prompt engineering drills. Built so
                every learner can experience the book instead of just reading it.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {['Guided Games', 'Progress Tracking', 'Certificate Unlocks'].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-white border border-emerald-100 text-emerald-600 shadow-sm"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              
              {/* Start Interactive Book Card */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Start the interactive book</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Open the complete experience in a dedicated tab.
                    <br />
                    Best for laptops or tablets.
                  </p>
                </div>
                <a
                  href="/interactive-book"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  Launch full experience
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-emerald-200/40 blur-3xl rounded-full"></div>
              <div className="relative bg-white border border-emerald-100 rounded-3xl shadow-2xl p-6 flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-emerald-600 uppercase tracking-[0.3em]">
                      Sneak peek
                    </p>
                    <p className="text-lg font-bold text-slate-900">Interactive dashboard</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                    Instant Access
                  </span>
                </div>
                <a
                  href="https://www.amazon.in/dp/B0FWYLXPF5?tag=cuelinkss26622-21&th=1&psc=1&geniuslink=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex justify-center"
                >
                  <img
                    src="/interactive-book-bundle/assets/book-cover.png"
                    alt="GenAI Made Simple book cover"
                    className="w-full max-w-sm mx-auto drop-shadow-xl transition-transform duration-200 hover:-translate-y-1"
                    style={{maxHeight: '320px', objectFit: 'contain'}}
                  />
                </a>
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                  <p className="text-sm text-slate-500 mb-1">What you'hv inside</p>
                  <ul className="text-sm text-slate-700 space-y-1 list-disc list-inside">
                    <li>Stack core AI concepts visually</li>
                    <li>Play timeline and attention games</li>
                    <li>Practice prompt strategies with instant feedback</li>
                    <li>7 Chapters - Packed with interactive metaphors and exercises.</li>
                    <li>Final Assessment - Complete missions to unlock certification.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InteractiveBookPage;

