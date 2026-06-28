"use client";

import Script from "next/script";
import {
  CalendarDays,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
  Presentation,
  ClipboardCheck,
  Check,
} from "lucide-react";

export default function BookDemoPage() {
  const steps = [
    {
      number: "01",
      icon: GraduationCap,
      title: "Understand Your Institution",
      desc: "We begin by understanding your school's current workflows, administrative challenges, and digital transformation goals so the demo is tailored to your institution.",
      color: "from-cyan-500 to-blue-600",
    },
    {
      number: "02",
      icon: Presentation,
      title: "Live Product Walkthrough",
      desc: "Experience KALNET in action with a guided demonstration covering admissions, attendance, academics, fee management, communication, and administration.",
      color: "from-violet-500 to-indigo-600",
    },
    {
      number: "03",
      icon: ClipboardCheck,
      title: "Implementation Strategy",
      desc: "Receive a personalized implementation roadmap, onboarding guidance, migration plan, and answers to every technical and operational question.",
      color: "from-emerald-500 to-green-600",
    },
  ];

  const highlights = [
    {
      icon: CalendarDays,
      title: "30–45 Minute Session",
      desc: "Focused live demonstration with our product specialists.",
    },
    {
      icon: Users,
      title: "Personalized Demo",
      desc: "Customized according to your institution's workflow.",
    },
    {
      icon: ShieldCheck,
      title: "No Commitment",
      desc: "Completely free with zero obligation or hidden costs.",
    },
    {
      icon: Sparkles,
      title: "Implementation Guidance",
      desc: "Receive expert recommendations and deployment planning.",
    },
  ];

 return (
  <div className="min-h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900">

    {/* ================= HERO ================= */}

    <section className="relative overflow-hidden border-b border-slate-200 py-24 lg:py-32">

      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:70px_70px] opacity-25" />

      <div className="absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[140px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}

          <div>

            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">
              <Sparkles className="h-4 w-4" />
              Personalized Product Demonstration
            </div>

            <h1 className="mt-8 text-5xl font-black leading-tight tracking-tight text-slate-900 lg:text-6xl">

              Book a Live
              <span className="block bg-gradient-to-r from-cyan-600 to-indigo-600 bg-clip-text text-transparent">
                KALNET Demo
              </span>

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">

              Discover how KALNET simplifies admissions, attendance,
              academics, finance, communication and administration in one
              intelligent platform built exclusively for educational
              institutions.

            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">

              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >
                    <Icon className="mb-3 h-7 w-7 text-cyan-600" />

                    <h3 className="font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                );
              })}

            </div>

          </div>

          {/* Right */}

          <div className="animate-float-card">

            <div className="rounded-[2rem] bg-gradient-to-r from-cyan-500 to-indigo-600 p-[1px] shadow-[0_30px_80px_rgba(37,99,235,.35)]">

              <div className="rounded-[calc(2rem-1px)] bg-white p-8">

                <h3 className="text-2xl font-bold text-slate-900">
                  Your Demo Includes
                </h3>

                <div className="mt-8 space-y-5">

                  {[
                    "Live Dashboard Walkthrough",
                    "Student & Parent Portal",
                    "Admission & Fee Management",
                    "Approval Workflow",
                    "Attendance & Academics",
                    "Implementation Roadmap",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-4"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-100">
                        <Check className="h-4 w-4 text-cyan-600" />
                      </div>

                      <span className="font-medium text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}

                </div>

                <div className="mt-10 rounded-2xl bg-slate-50 p-6">

                  <div className="flex items-center justify-between">

                    <div>

                      <p className="text-sm text-slate-500">
                        Duration
                      </p>

                      <h4 className="text-2xl font-bold">
                        30–45 Minutes
                      </h4>

                    </div>

                    <CalendarDays className="h-12 w-12 text-cyan-600" />

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

{/* ================= CALENDLY ================= */}

<section className="-mt-12 pb-24 px-6">

  <div className="container mx-auto max-w-7xl">

    <div className="grid gap-10 lg:grid-cols-[380px_1fr]">

      {/* Left Side */}

      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_30px_80px_rgba(15,23,42,.08)]">

        <span className="inline-flex items-center rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700">
          Book Your Session
        </span>

        <h2 className="mt-6 text-3xl font-black text-slate-900">
          Schedule a Live Demo
        </h2>

        <p className="mt-5 leading-8 text-slate-600">
          Choose any available date and time. Our product experts will
          personally walk you through the complete KALNET platform.
        </p>

        <div className="mt-10 space-y-5">

          {[
            "30–45 Minute Personalized Demo",
            "Live ERP Walkthrough",
            "Q&A with Product Experts",
            "Implementation Roadmap",
            "No Cost • No Commitment",
          ].map((item) => (

            <div
              key={item}
              className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4"
            >

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100">

                <Check className="h-5 w-5 text-cyan-600" />

              </div>

              <span className="font-medium text-slate-700">

                {item}

              </span>

            </div>

          ))}

        </div>

        <div className="mt-10 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 p-6 text-white">

          <p className="text-sm opacity-90">
            Average Demo Duration
          </p>

          <h3 className="mt-2 text-4xl font-black">
            30–45 min
          </h3>

        </div>

      </div>

      {/* Right Side */}

      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_30px_80px_rgba(15,23,42,.10)]">

        <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white px-8 py-6">

          <h2 className="text-3xl font-black text-slate-900">

            Select Your Preferred Time

          </h2>

          <p className="mt-2 text-slate-600">

            Pick any available slot below to reserve your personalized
            KALNET demonstration.

          </p>

        </div>

        <div
          id="calendly-widget-container"
          className="w-full"
          style={{
            minWidth: "320px",
            height: "720px",
          }}
        />

      </div>

    </div>

  </div>

</section>

      {/* ================= Demo Process ================= */}
<section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-24">

  {/* Background Effects */}
  <div className="absolute -left-32 top-20 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[120px]" />
  <div className="absolute right-0 bottom-0 h-[350px] w-[350px] rounded-full bg-indigo-500/10 blur-[120px]" />

  <div className="container relative z-10 mx-auto max-w-7xl px-6">

    {/* Heading */}

    <div className="mx-auto mb-20 max-w-3xl text-center">

      <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">
        <Sparkles className="h-4 w-4" />
        Our Demo Experience
      </span>

      <h2 className="mt-6 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
        What Happens During
        <span className="block bg-gradient-to-r from-cyan-600 to-indigo-600 bg-clip-text text-transparent">
          Your Live Demo?
        </span>
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        Our experts guide you through every step, ensuring the demonstration
        is tailored specifically to your institution's workflow and
        administrative requirements.
      </p>

    </div>

    {/* Cards */}

    <div className="grid gap-8 lg:grid-cols-3">

      {steps.map((step, idx) => {
        const Icon = step.icon;

        return (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_80px_rgba(37,99,235,.15)]"
          >

            {/* Gradient Circle */}

            <div className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${step.color} shadow-lg`}>

              <Icon className="h-8 w-8 text-white" />

            </div>

            {/* Number */}

            <div className="absolute right-8 top-8 text-6xl font-black text-slate-100 transition-all duration-500 group-hover:text-cyan-100">

              {step.number}

            </div>

            <h3 className="text-2xl font-bold text-slate-900">

              {step.title}

            </h3>

            <p className="mt-5 leading-8 text-slate-600">

              {step.desc}

            </p>

            {/* Bottom Line */}

            <div className="mt-10 h-1 w-0 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 transition-all duration-500 group-hover:w-full" />

          </div>
        );
      })}

    </div>

    {/* Bottom CTA */}

    <div className="mt-20 rounded-[2.5rem] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-10 py-12 text-center text-white shadow-[0_40px_100px_rgba(15,23,42,.25)]">

      <h3 className="text-3xl font-bold">
        Every Demo is Personalized
      </h3>

      <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-300">
        We don't believe in generic product presentations. Every session is
        customized around your institution's processes, helping you understand
        exactly how KALNET can improve efficiency, reduce manual work, and
        streamline administration.
      </p>

    </div>

  </div>

</section>
      <Script
  src="https://assets.calendly.com/assets/external/widget.js"
  strategy="lazyOnload"
  onLoad={() => {
    const Calendly = (window as any).Calendly;
    const container = document.getElementById("calendly-widget-container");

    if (!Calendly || !container) return;

    // Prevent duplicate widgets
    container.innerHTML = "";

    Calendly.initInlineWidget({
      url: "https://calendly.com/aagyarapuvaishnavi/new-meeting?hide_gdpr_banner=1",
      parentElement: container,
      resize: true,
    });
  }}
/>

</div>
);
}