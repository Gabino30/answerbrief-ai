export default function Page() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* HERO */}
      <section className="px-6 py-24 text-center">
        <h1 className="text-5xl font-bold mb-6">AnswerBrief AI</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          Precision-driven AI solutions for business decision-making, operational clarity, and strategic execution.
        </p>
      </section>

      {/* WHY ANSWERBRIEF */}
      <section className="px-6 py-16 max-w-3xl mx-auto">
        <h2 className="text-3xl font-semibold mb-4">Why AnswerBrief AI?</h2>
        <p className="text-slate-300 mb-6">
          We help organizations transform complex information into actionable insights. Our AI-powered briefing system
          delivers clarity, structure, and strategic direction for teams that need to move fast and make confident decisions.
        </p>

        <div className="space-y-6">
          <div>
          <h3 className="text-xl font-semibold">Operational Clarity</h3>
            <p className="text-slate-400">
              Structured briefs that eliminate confusion and accelerate execution.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Strategic Alignment</h3>
            <p className="text-slate-400">
              Ensure every team member understands objectives, priorities, and next steps.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">AI-Powered Efficiency</h3>
            <p className="text-slate-400">
              Reduce manual work and deliver high-quality briefs in minutes.
            </p>
          </div>
        </div>
      </section>
   {/* HOW IT WORKS */}
      <section className="px-6 py-20 bg-slate-900">
        <h2 className="text-3xl font-semibold text-center mb-12">How It Works</h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">

          {/* STEP 1 */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-3">1. Send Your Materials</h3>
            <p className="text-slate-400">
              Upload your resume, job posting, company details, and any notes. Our system analyzes everything with
              precision to understand your professional profile and target role.
            </p>
          </div>

          {/* STEP 2 */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-3">2. Receive Your Interview Brief</h3>
            <p className="text-slate-400">
              You receive a complete briefing: opening pitch, tailored questions, STAR stories, technical prep, and
              risk areas. Everything is structured for clarity and impact.
            </p>
          </div>
  {/* STEP 3 */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-3">3. Prep With Focus</h3>
            <p className="text-slate-400">
              Use your 24-hour prep sheet to refine your answers, strengthen your narrative, and walk into the interview
              with total confidence.
            </p>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-12">Packages</h2>

        <div className="grid md:grid-cols-3 gap-10">
        {/* QUICK PREP */}
          <div className="bg-slate-900 p-8 rounded-xl shadow-lg border border-slate-800">
            <h3 className="text-2xl font-bold mb-4 text-blue-400">Quick Prep — $49</h3>
            <p className="text-slate-400 mb-6">
              Ideal for fast interviews or roles with lower complexity.
            </p>
            <ul className="text-slate-300 space-y-2 mb-6">
              <li>• Resume + job posting review</li>
              <li>• Opening pitch</li>
              <li>• 10 tailored questions</li>
              <li>• Final prep notes</li>
            </ul>
            <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold">
              Start Quick Prep
            </button>
          </div>
          {/* FULL BRIEF */}
          <div className="bg-slate-900 p-8 rounded-xl shadow-lg border border-slate-800">
            <h3 className="text-2xl font-bold mb-4 text-green-400">Full Interview Brief — $149</h3>
            <p className="text-slate-400 mb-6">
              Our most popular option — recommended for competitive roles.
            </p>
            <ul className="text-slate-300 space-y-2 mb-6">
              <li>• Complete interview brief</li>
              <li>• STAR story bank</li>
              <li>• Technical preparation</li>
              <li>• Risk identification</li>
              <li>• 24-hour prep sheet</li>
            </ul>
            <button className="w-full py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold">
              Get Full Brief
            </button>
          </div>
          {/* PREMIUM PREP */}
          <div className="bg-slate-900 p-8 rounded-xl shadow-lg border border-slate-800">
            <h3 className="text-2xl font-bold mb-4 text-orange-400">Premium Prep — $299</h3>
            <p className="text-slate-400 mb-6">
              For high-impact roles or candidates seeking advanced support.
            </p>
            <ul className="text-slate-300 space-y-2 mb-6">
              <li>• Everything in Full Brief</li>
              <li>• Mock interview script</li>
              <li>• Answer refinement</li>
              <li>• Follow-up email</li>
            </ul>
            <button className="w-full py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-semibold">
              Book Premium Prep
            </button>
          </div>

        </div>
      </section>
       {/* FOOTER */}
      <footer className="px-6 py-12 text-center text-slate-500">
        © AnswerBrief AI — Role-specific interview prep for telecom and regulated careers.
      </footer>
    </main>
  );
}