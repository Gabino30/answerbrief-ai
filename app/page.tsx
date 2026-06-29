export git initdefault function Page() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* HERO */}
      <section className="px-8 py-24 text-center border-b border-slate-800">
        <h1 className="text-4xl font-bold mb-4 tracking-tight">
          AnswerBrief AI
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          Precision-driven AI solutions for business decision-making, operational clarity,
          and strategic execution.
        </p>
      </section>

      {/* VALUE PROPOSITION */}
      <section className="px-8 py-20 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">Why AnswerBrief AI?</h2>
        <p className="text-slate-300 leading-relaxed mb-8">
          We help organizations transform complex information into actionable insights.
          Our AI-powered briefing system delivers clarity, structure, and strategic direction
          for teams that need to move fast and make confident decisions.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-xl">
            <h3 className="font-semibold mb-2">Operational Clarity</h3>
            <p className="text-sm text-slate-400">
              Structured briefs that eliminate confusion and accelerate execution.
            </p>
          </div>

          <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-xl">
            <h3 className="font-semibold mb-2">Strategic Alignment</h3>
            <p className="text-sm text-slate-400">
              Ensure every team member understands objectives, priorities, and next steps.
            </p>
          </div>

          <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-xl">
            <h3 className="font-semibold mb-2">AI-Powered Efficiency</h3>
            <p className="text-sm text-slate-400">
              Reduce manual work and deliver high-quality briefs in minutes.
            </p>
          </div>
        </div>
      </section>
      {/* PACKAGES */}
      <section className="px-8 py-20 bg-slate-900/40 border-t border-slate-800">
        <h2 className="text-2xl font-semibold mb-10 text-center">Service Packages</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-6 border border-slate-800 rounded-xl bg-slate-900/60">
            <h3 className="text-xl font-semibold mb-2">Quick Brief</h3>
            <p className="text-sm text-slate-400 mb-4">
              A concise, structured summary for rapid decision-making.
            </p>
            <button className="w-full py-2 bg-slate-800 rounded-lg hover:bg-slate-700">
              Request Details
            </button>
          </div>
    <div className="p-6 border border-slate-800 rounded-xl bg-slate-900/60">
            <h3 className="text-xl font-semibold mb-2">Full Brief</h3>
            <p className="text-sm text-slate-400 mb-4">
              Comprehensive analysis, insights, and recommended actions.
            </p>
            <button className="w-full py-2 bg-slate-800 rounded-lg hover:bg-slate-700">
              Request Details
            </button>
          </div>

          <div className="p-6 border border-slate-800 rounded-xl bg-slate-900/60">
            <h3 className="text-xl font-semibold mb-2">Executive Brief</h3>
            <p className="text-sm text-slate-400 mb-4">
              High-level strategic briefing tailored for leadership teams.
            </p>
            <button className="w-full py-2 bg-slate-800 rounded-lg hover:bg-slate-700">
              Request Details
            </button>
          </div>
        </div>
      </section>
    {/* FOOTER */}
      <footer className="px-8 py-10 text-center text-slate-500 border-t border-slate-800">
        © {new Date().getFullYear()} AnswerBrief AI — Strategic Clarity Delivered
      </footer>
    </main>
  );
}         