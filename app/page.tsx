"use client";
import Image from "next/image";
import { useState } from "react";

export default function Page() {
  const [selectedStep, setSelectedStep] = useState(null);

  const steps = [
    {
      id: 1,
      title: "1. Send Your Materials",
      description:
        "Upload your resume, job posting, company details, and any notes. Our system analyzes everything with precision to understand your professional profile and target role.",
      details:
        "You can upload resumes, job descriptions, LinkedIn profiles, company information, and personal notes. Our AI organizes and interprets all materials to build a complete understanding of your background and the expectations of the role you're targeting.",
      video: "https://www.youtube.com/embed/1hHMwLxN6EM"
    },
    {
      id: 2,
      title: "2. Receive Your Interview Brief",
      description:
        "You receive a complete briefing: opening pitch, tailored questions, STAR stories, technical prep, and risk areas. Everything is structured for clarity and impact.",
      details:
        "Your briefing includes a personalized opening pitch, role-specific questions, STAR-based stories, technical preparation, risk analysis, and communication strategies. Everything is delivered in a clean, structured format designed for fast learning.",
      video: "https://www.youtube.com/embed/2ePf9rue1Ao"
    },
    {
      id: 3,
      title: "3. Prep With Focus",
      description:
        "Use your 24-hour prep sheet to refine your answers, strengthen your narrative, and walk into the interview with total confidence.",
      details:
        "Your prep sheet includes targeted exercises, answer refinement, confidence-building prompts, and last-minute review notes. It helps you stay focused and ensures you walk into the interview fully prepared.",
      video: "https://www.youtube.com/embed/5qap5aO4i9A"
    }
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">

      {/* HEADER WITH LOGO */}
      <header className="px-6 py-4 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo-answerbrief.png"
              alt="AnswerBrief AI logo"
              width={40}
              height={40}
              className="rounded-md"
            />
            <span className="text-lg font-semibold tracking-tight">
              AnswerBrief AI
            </span>
          </div>

          <nav className="hidden md:flex gap-6 text-sm text-slate-300">
            <a href="#how-it-works" className="hover:text-white transition">
              How It Works
            </a>
            <a href="#packages" className="hover:text-white transition">
              Packages
            </a>
          </nav>
        </div>
      </header>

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
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="px-6 py-20 bg-slate-900">
        <h2 className="text-3xl font-semibold text-center mb-12">How It Works</h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {steps.map((step) => (
            <div
              key={step.id}
              onClick={() => setSelectedStep(step)}
              className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 cursor-pointer
                         transform transition-all duration-300 hover:scale-105 hover:bg-slate-700 hover:shadow-2xl"
            >
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-slate-400">{step.description}</p>
            </div>
          ))}
        </div>

        {/* MODAL */}
        {selectedStep && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-6 backdrop-blur-sm">
            <div className="bg-slate-800 p-8 rounded-xl max-w-xl w-full shadow-xl border border-slate-700 animate-fadeIn">
              <h3 className="text-2xl font-bold mb-4">{selectedStep.title}</h3>
              <p className="text-slate-300 mb-6">{selectedStep.details}</p>

              <div className="mb-6">
                <iframe
                  className="w-full h-64 rounded-lg"
                  src={selectedStep.video}
                  title="Professional Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                ></iframe>
              </div>

              <button
                onClick={() => setSelectedStep(null)}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </section>

      {/* PACKAGES */}
      <section id="packages" className="px-6 py-24 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-12">Packages</h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-xl font-semibold mb-3">Quick Prep</h3>
            <p className="text-slate-400 mb-4">
              Fast, targeted preparation for upcoming interviews.
            </p>
            <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold">
              Choose Package
            </button>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-xl font-semibold mb-3">Full Brief</h3>
            <p className="text-slate-400 mb-4">
              Complete briefing with structured insights and tailored strategies.
            </p>
            <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold">
              Choose Package
            </button>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-xl font-semibold mb-3">Premium</h3>
            <p className="text-slate-400 mb-4">
              Full preparation experience with advanced AI guidance.
            </p>
            <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold">
              Choose Package
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}