"use client";

import Script from "next/script";
import { Button } from "@/components/ui/button";

import {
  ArrowRight,
  ChevronRight,
  Building2,
  Zap,
  Settings,
  Sparkles,
  CalendarDays,
  ShieldCheck,
  Users,
  Clock3,
  GraduationCap,
  CheckCircle2,
  ClipboardCheck,
  BadgeCheck,
  Globe,
  Phone,
  Mail,
  Check,
} from "lucide-react";

const schools = [
  "Delhi Public School",
  "St. Xavier's School",
  "Ryan International",
  "Podar International",
  "Orchid International",
  "The Millennium School",
  "Global Indian School",
  "EuroSchool",
  "National Public School",
  "Army Public School",
  "DAV Public School",
  "Cambridge International",
  "Oakridge International",
  "VIBGYOR High",
  "Delhi World Public School",
];

export default function DemoPage() {
  const scrollToCalendly = () => {
    document
      .getElementById("calendly-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const steps = [
    {
      number: "01",
      title: "Institution Discovery",
      desc: "We understand your school's current workflows, administrative processes, challenges, and digital transformation goals before demonstrating the platform.",
      icon: GraduationCap,
      color: "from-cyan-500 to-blue-600",
    },
    {
      number: "02",
      title: "Live Product Walkthrough",
      desc: "Explore admissions, attendance, fee management, academics, communication, reports, approvals, and parent engagement through a personalized demonstration.",
      icon: Zap,
      color: "from-violet-500 to-indigo-600",
    },
    {
      number: "03",
      title: "Implementation Roadmap",
      desc: "Receive onboarding guidance, migration strategy, pricing consultation, deployment timeline, and answers to every technical question.",
      icon: ClipboardCheck,
      color: "from-emerald-500 to-green-600",
    },
  ];

  const highlights = [
    {
      icon: CalendarDays,
      title: "30–45 Minute Demo",
      desc: "Complete personalized walkthrough.",
    },
    {
      icon: Users,
      title: "Institution Focused",
      desc: "Customized for your workflow.",
    },
    {
      icon: ShieldCheck,
      title: "No Commitment",
      desc: "Free consultation with experts.",
    },
    {
      icon: Clock3,
      title: "Quick Onboarding",
      desc: "Fast implementation guidance.",
    },
  ];

  const features = [
    "Admissions Management",
    "Student Information System",
    "Fee Management",
    "Attendance Tracking",
    "Parent Communication",
    "Approval Workflow",
    "Analytics Dashboard",
    "Mobile Application",
  ];

  const stats = [
    {
      value: "99.9%",
      label: "Platform Uptime",
    },
    {
      value: "24×7",
      label: "Dedicated Support",
    },
    {
      value: "30+",
      label: "Enterprise Modules",
    },
    {
      value: "100%",
      label: "Secure Infrastructure",
    },
  ];

return (
  <>
    <Script
      src="https://assets.calendly.com/assets/external/widget.js"
      strategy="lazyOnload"
      onLoad={() => {
        const Calendly = (window as any).Calendly;
        const container = document.getElementById("calendly-widget-container");

        if (!Calendly || !container) return;

        container.innerHTML = "";

        Calendly.initInlineWidget({
          url: "https://calendly.com/aagyarapuvaishnavi/new-meeting?hide_gdpr_banner=1",
          parentElement: container,
          resize: true,
        });
      }}
    />

    <div className="min-h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-20">

      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden py-24 lg:py-32">

        {/* Background */}

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:70px_70px] opacity-30" />

        <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[130px]" />

        <div className="container relative z-10 mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-20 lg:grid-cols-2">

            {/* LEFT */}

            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">

                <Sparkles className="h-4 w-4" />

                Personalized Institution Demo

              </div>

              <h1 className="mt-8 text-5xl font-black leading-tight tracking-tight text-slate-900 lg:text-7xl">

                Book Your

                <span className="block bg-gradient-to-r from-cyan-600 via-teal-600 to-indigo-600 bg-clip-text text-transparent">

                  Free Demo

                </span>

              </h1>

              <p className="mt-8 max-w-xl text-xl leading-9 text-slate-600">

                Discover how KALNET streamlines admissions, academics,
                attendance, fee management, communication and administration —
                all through one intelligent platform built exclusively for
                educational institutions.

              </p>

              {/* Buttons */}

              <div className="mt-10 flex flex-wrap gap-5">

                <Button
                  size="lg"
                  onClick={scrollToCalendly}
                  className="h-14 rounded-2xl bg-gradient-to-r from-cyan-600 to-teal-600 px-8 text-lg font-semibold shadow-xl shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/40"
                >
                  Schedule My Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="h-14 rounded-2xl border-slate-300 bg-white px-8 text-lg"
                >
                  Learn More
                </Button>

              </div>

              {/* Trust Cards */}

              <div className="mt-14 grid grid-cols-2 gap-5">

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

            {/* RIGHT */}

            <div className="relative">

              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-r from-cyan-500 to-indigo-600 blur-3xl opacity-20" />

              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/80 p-8 shadow-[0_40px_100px_rgba(15,23,42,.12)] backdrop-blur-xl">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-slate-500">

                      Live Session

                    </p>

                    <h3 className="text-3xl font-bold text-slate-900">

                      What You'll See

                    </h3>

                  </div>

                  <CalendarDays className="h-12 w-12 text-cyan-600" />

                </div>

                <div className="mt-10 space-y-5">

                  {features.slice(0, 6).map((feature) => (

                    <div
                      key={feature}
                      className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4"
                    >

                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-100">

                        <Check className="h-4 w-4 text-cyan-600" />

                      </div>

                      <span className="font-medium text-slate-700">

                        {feature}

                      </span>

                    </div>

                  ))}

                </div>

                <div className="mt-10 grid grid-cols-2 gap-4">

                  {stats.map((stat) => (

                    <div
                      key={stat.label}
                      className="rounded-2xl bg-slate-50 p-5 text-center"
                    >

                      <h4 className="text-3xl font-black text-cyan-600">

                        {stat.value}

                      </h4>

                      <p className="mt-2 text-sm text-slate-500">

                        {stat.label}

                      </p>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

{/* ================= CALENDLY SECTION ================= */}

<section
  id="calendly-section"
  className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-28"
>

  {/* Background */}

  <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[130px]" />
  <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-[130px]" />

  <div className="container relative z-10 mx-auto max-w-7xl px-6">

    {/* Heading */}

    <div className="mx-auto mb-16 max-w-3xl text-center">

      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">

        <CalendarDays className="h-4 w-4" />

        Schedule Your Session

      </div>

      <h2 className="mt-6 text-5xl font-black tracking-tight text-slate-900">

        Choose a Time That
        <span className="block bg-gradient-to-r from-cyan-600 to-indigo-600 bg-clip-text text-transparent">
          Works for You
        </span>

      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">

        Pick any available slot below and our experts will personally walk
        you through the KALNET platform and answer every question.

      </p>

    </div>

    <div className="grid gap-10 xl:grid-cols-[350px_1fr]">

      {/* LEFT PANEL */}

      <div className="space-y-6">

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl">

          <h3 className="text-2xl font-bold text-slate-900">

            Your Demo Includes

          </h3>

          <div className="mt-8 space-y-5">

            {[
              "Personalized Product Walkthrough",
              "Admissions & Academics",
              "Fee Management",
              "Student & Parent Portal",
              "Reports & Analytics",
              "Implementation Roadmap",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-4"
              >

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-100">

                  <Check className="h-4 w-4 text-cyan-600" />

                </div>

                <span className="font-medium text-slate-700">

                  {item}

                </span>

              </div>

            ))}

          </div>

        </div>

        <div className="rounded-[2rem] bg-gradient-to-r from-cyan-600 to-indigo-600 p-8 text-white shadow-2xl">

          <Clock3 className="mb-5 h-10 w-10" />

          <h3 className="text-2xl font-bold">

            30–45 Minute Live Session

          </h3>

          <p className="mt-4 leading-7 text-cyan-100">

            Every demo is tailored to your institution's workflows,
            challenges, and future goals.

          </p>

        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg">

          <div className="flex items-center gap-4">

            <ShieldCheck className="h-10 w-10 text-emerald-600" />

            <div>

              <h4 className="font-bold text-slate-900">

                Secure & Private

              </h4>

              <p className="text-sm text-slate-500">

                End-to-end encrypted meeting.

              </p>

            </div>

          </div>

        </div>

      </div>

      {/* CALENDLY */}

      <div className="relative">

        <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-r from-cyan-500 to-indigo-600 blur-3xl opacity-20" />

        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-[0_40px_120px_rgba(15,23,42,.12)]">

          {/* Header */}

          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-8 py-5">

            <div className="flex items-center gap-3">

              <div className="flex gap-2">

                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />

              </div>

              <span className="ml-3 text-sm font-semibold text-slate-500">

                KALNET Demo Scheduler

              </span>

            </div>

            <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">

              <CheckCircle2 className="h-3.5 w-3.5" />

              Encrypted Session

            </div>

          </div>

          {/* Widget */}

          <div
            id="calendly-widget-container"
            className="w-full"
            style={{
              minWidth: "320px",
              height: "760px",
            }}
          />

        </div>

      </div>

    </div>

  </div>

</section>

       {/* ================= HOW THE DEMO WORKS ================= */}

<section className="relative overflow-hidden bg-white py-28">

  {/* Background */}

  <div className="absolute left-0 top-40 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[140px]" />
  <div className="absolute right-0 bottom-20 h-[350px] w-[350px] rounded-full bg-indigo-500/10 blur-[140px]" />

  <div className="container relative z-10 mx-auto max-w-7xl px-6">

    {/* Heading */}

    <div className="mx-auto mb-20 max-w-3xl text-center">

      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">

        <Sparkles className="h-4 w-4" />

        Personalized Demo Journey

      </div>

      <h2 className="mt-6 text-5xl font-black tracking-tight text-slate-900">

        What Happens During
        <span className="block bg-gradient-to-r from-cyan-600 to-indigo-600 bg-clip-text text-transparent">
          Your Live Demo?
        </span>

      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">

        Every institution is different. That's why every KALNET demo is
        personalized to your existing workflow, helping you understand exactly
        how our platform can simplify your operations.

      </p>

    </div>

    {/* Timeline */}

    <div className="relative">

      {/* Connecting Line */}

      <div className="absolute left-0 right-0 top-12 hidden h-1 bg-gradient-to-r from-cyan-500 via-teal-500 to-indigo-500 lg:block" />

      <div className="grid gap-8 lg:grid-cols-3">

        {steps.map((step, index) => {

          const Icon = step.icon;

          return (

            <div
              key={index}
              className="group relative rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-xl transition-all duration-500 hover:-translate-y-3 hover:border-cyan-300 hover:shadow-[0_35px_80px_rgba(6,182,212,.18)]"
            >

              {/* Step Number */}

              <div className="absolute right-8 top-8 text-7xl font-black text-slate-100 transition-all duration-500 group-hover:text-cyan-100">

                {step.number}

              </div>

              {/* Icon */}

              <div
                className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${step.color} shadow-lg transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110`}
              >

                <Icon className="h-8 w-8 text-white" />

              </div>

              <h3 className="text-2xl font-bold text-slate-900">

                {step.title}

              </h3>

              <p className="mt-5 leading-8 text-slate-600">

                {step.desc}

              </p>

              {/* Hover Line */}

              <div className="mt-10 h-1 w-0 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 transition-all duration-500 group-hover:w-full" />

            </div>

          );

        })}

      </div>

    </div>

    {/* Bottom CTA */}

    <div className="mt-24 overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-[1px]">

      <div className="rounded-[calc(2.5rem-1px)] bg-slate-900 px-10 py-14">

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">

          <div>

            <h3 className="text-4xl font-black text-white">

              Your Success Starts With One Conversation

            </h3>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">

              In just one personalized session, you'll discover how KALNET
              transforms admissions, academics, attendance, finance,
              communication, approvals, and administration into one seamless
              digital experience.

            </p>

          </div>

          <Button
            size="lg"
            onClick={scrollToCalendly}
            className="h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 px-8 text-lg font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/40"
          >
            Schedule Demo

            <ArrowRight className="ml-2 h-5 w-5" />

          </Button>

        </div>

      </div>

    </div>

  </div>

</section>

        {/* ================= TRUST SECTION ================= */}

<section className="relative overflow-hidden border-y border-slate-200 bg-slate-50 py-20">

  <div className="container mx-auto mb-14 max-w-5xl px-6 text-center">

    <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">

      <CheckCircle2 className="h-4 w-4" />

      Trusted Educational Platform

    </span>

    <h2 className="mt-5 text-4xl font-black text-slate-900">

      Built for Educational Institutions

    </h2>

    <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">

      KALNET is designed for schools, colleges and educational institutions
      looking to modernize administration and improve operational efficiency.

    </p>

  </div>

  {/* Left Fade */}

  <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-40 bg-gradient-to-r from-slate-50 to-transparent" />

  {/* Right Fade */}

  <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-40 bg-gradient-to-l from-slate-50 to-transparent" />

  {/* Marquee */}

  <div className="flex overflow-hidden">

    <div className="animate-marquee flex shrink-0 gap-8">

      {[...schools, ...schools].map((school, index) => (

        <div
          key={index}
          className="flex min-w-fit items-center gap-3 rounded-2xl border border-slate-200 bg-white px-8 py-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl"
        >

          <Building2 className="h-6 w-6 text-cyan-600" />

          <span className="whitespace-nowrap text-lg font-semibold text-slate-700">

            {school}

          </span>

        </div>

      ))}

    </div>

  </div>

</section>

       {/* ================= FINAL CTA ================= */}

<section className="relative overflow-hidden bg-white py-28">

  {/* Background Glow */}

  <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

  <div className="container relative z-10 mx-auto max-w-7xl px-6">

    <div className="overflow-hidden rounded-[2.8rem] bg-gradient-to-r from-cyan-500 via-teal-500 to-indigo-600 p-[1px] shadow-[0_40px_120px_rgba(6,182,212,.25)]">

      <div className="rounded-[calc(2.8rem-1px)] bg-slate-950 px-12 py-20">

        <div className="mx-auto max-w-5xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">

            <Sparkles className="h-4 w-4" />

            Let's Build Your Digital Campus

          </span>

          <h2 className="mt-8 text-5xl font-black leading-tight text-white md:text-6xl">

            Ready to Transform
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">

              Your Institution?

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-300">

            Experience how KALNET simplifies admissions, attendance,
            academics, finance, communication, and administration with one
            intelligent platform built exclusively for educational
            institutions.

          </p>

          {/* Stats */}

          <div className="mt-14 grid gap-6 md:grid-cols-4">

            <div>

              <h3 className="text-4xl font-black text-cyan-400">

                30–45

              </h3>

              <p className="mt-2 text-sm text-slate-400">

                Minute Demo

              </p>

            </div>

            <div>

              <h3 className="text-4xl font-black text-cyan-400">

                100%

              </h3>

              <p className="mt-2 text-sm text-slate-400">

                Free Consultation

              </p>

            </div>

            <div>

              <h3 className="text-4xl font-black text-cyan-400">

                24×7

              </h3>

              <p className="mt-2 text-sm text-slate-400">

                Expert Support

              </p>

            </div>

            <div>

              <h3 className="text-4xl font-black text-cyan-400">

                Zero

              </h3>

              <p className="mt-2 text-sm text-slate-400">

                Hidden Charges

              </p>

            </div>

          </div>

          {/* Buttons */}

          <div className="mt-14 flex flex-col justify-center gap-5 sm:flex-row">

            <Button
              size="lg"
              onClick={scrollToCalendly}
              className="h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 px-10 text-lg font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/40"
            >

              Schedule My Demo

              <ArrowRight className="ml-2 h-5 w-5" />

            </Button>

            <Button
              variant="outline"
              size="lg"
              className="h-14 rounded-2xl border-white/20 bg-white/5 px-10 text-lg text-white backdrop-blur hover:bg-white hover:text-slate-900"
            >

              Contact Sales

            </Button>

          </div>

          {/* Bottom Trust */}

          <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-sm text-slate-400">

            <div className="flex items-center gap-2">

              <CheckCircle2 className="h-4 w-4 text-emerald-400" />

              Personalized Demo

            </div>

            <div className="flex items-center gap-2">

              <CheckCircle2 className="h-4 w-4 text-emerald-400" />

              No Commitment

            </div>

            <div className="flex items-center gap-2">

              <CheckCircle2 className="h-4 w-4 text-emerald-400" />

              Secure Online Meeting

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>
      </div>
    </>
  );
}
