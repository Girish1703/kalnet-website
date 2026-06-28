import Link from "next/link";
import { ArrowRight, ClipboardCheck, GraduationCap, LayoutDashboard, Check, Zap, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Modules — KALNET School Management Software",
  description: "Explore KALNET's three modules: Approval Engine, Student Portal, and Admin Dashboard — built for Indian schools and colleges.",
};

const modules = [
  {
    icon: ClipboardCheck,
    name: "Approval Engine",
    shortName: "Approvals",
    badge: "Workflow Automation",

    tagline: "Stop chasing signatures.",
    subtitle:
      "Digitize every approval process across your institution with intelligent workflows.",

    desc:
      "Leave requests, fee waivers, transfers, purchases, reimbursements and staff approvals move through predefined workflows with complete transparency.",

    bullets: [
      "Multi-level approval workflow",
      "WhatsApp & Email notifications",
      "Real-time approval tracking",
      "Principal approval from mobile",
      "Automatic reminders",
      "Complete audit logs",
    ],

    stats: [
      { value: "95%", label: "Faster approvals" },
      { value: "10x", label: "Less paperwork" },
      { value: "24/7", label: "Tracking" },
    ],

    mock: {
      title: "Leave Request • Class IX-B",
      status: "Awaiting Principal",
      progress: "2 of 3 approved",
      progressValue: 68,
      cards: [
        "Teacher Submitted",
        "Vice Principal Approved",
        "Waiting for Principal",
      ],
    },

    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
    borderColor: "border-blue-100",
    accentColor: "text-blue-500",
    fillColor: "bg-blue-600",
    glowColor: "bg-blue-500",
    gradient: "from-blue-600 via-indigo-600 to-cyan-500",
  },

  {
    icon: GraduationCap,
    name: "Student Portal",
    shortName: "Portal",
    badge: "Parent Experience",

    tagline: "One login. Every record.",
    subtitle:
      "A single destination for students and parents to access everything.",

    desc:
      "Attendance, marks, homework, notices, assignments, fees, report cards and communication—all available instantly from any device.",

    bullets: [
      "Attendance updated instantly",
      "Fee payments with receipts",
      "Homework & assignments",
      "Exam schedules",
      "Digital report cards",
      "Parent-teacher communication",
    ],

    stats: [
      { value: "1M+", label: "Records Accessed" },
      { value: "99%", label: "Parent Satisfaction" },
      { value: "24/7", label: "Availability" },
    ],

    mock: {
      title: "Aanya Sharma • Class X-A",
      status: "94% Attendance",
      progress: "Term 2 Fees: ₹0 Due",
      progressValue: 94,
      cards: [
        "Attendance",
        "Assignments",
        "Report Card",
        "Fees Paid",
      ],
    },

    bgColor: "bg-indigo-50",
    textColor: "text-indigo-600",
    borderColor: "border-indigo-100",
    accentColor: "text-indigo-500",
    fillColor: "bg-indigo-600",
    glowColor: "bg-indigo-500",
    gradient: "from-indigo-600 via-violet-600 to-blue-500",
  },

  {
    icon: LayoutDashboard,
    name: "Admin Dashboard",
    shortName: "Dashboard",
    badge: "Institution Analytics",

    tagline: "The command centre.",
    subtitle:
      "Everything management needs on a single intelligent dashboard.",

    desc:
      "Track admissions, fees, attendance, payroll, examinations, transport and performance using real-time dashboards with actionable insights.",

    bullets: [
      "Live institutional KPIs",
      "Financial analytics",
      "Staff performance",
      "Admission pipeline",
      "Export-ready reports",
      "Role-based dashboards",
    ],

    stats: [
      { value: "₹4.8L", label: "Monthly Collection" },
      { value: "500+", label: "Reports Generated" },
      { value: "100%", label: "Cloud Based" },
    ],

    mock: {
      title: "April Overview",
      status: "₹4.8L Collected",
      progress: "12 Approvals Pending",
      progressValue: 82,
      cards: [
        "Attendance",
        "Finance",
        "Admissions",
        "Staff",
      ],
    },

    bgColor: "bg-emerald-50",
    textColor: "text-emerald-600",
    borderColor: "border-emerald-100",
    accentColor: "text-emerald-500",
    fillColor: "bg-emerald-600",
    glowColor: "bg-emerald-500",
    gradient: "from-emerald-600 via-teal-600 to-cyan-500",
  },
];
export default function ProductPage() {
  return (
    <>
      {/* ================= HERO ================= */}
<section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 py-24 md:py-36">

  {/* Background Effects */}
  <div className="absolute -top-40 left-0 h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[130px]" />
  <div className="absolute top-40 right-0 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[130px]" />
  <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f010_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f010_1px,transparent_1px)] bg-[size:70px_70px]" />

  <div className="container relative z-10">

    {/* Badge */}
    <div className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-5 py-2 backdrop-blur-xl shadow-lg">
      <Zap className="h-4 w-4 text-cyan-600" />
      <span className="text-sm font-semibold text-cyan-700">
        Trusted by 500+ Institutions Across India
      </span>
    </div>

    {/* Heading */}
    <h1 className="mx-auto max-w-5xl text-center font-display text-5xl font-black tracking-tight text-slate-900 md:text-7xl xl:text-8xl leading-[1.05]">

      The Future of

      <br />

      <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
        School Management
      </span>

    </h1>

    {/* Description */}

    <p className="mx-auto mt-8 max-w-3xl text-center text-xl leading-9 text-slate-600">

      KALNET brings Admissions, Attendance, Approvals, Fees,
      Student Portal and Institutional Analytics together in one
      intelligent cloud platform built specifically for modern
      schools and colleges.

    </p>

    {/* CTA */}

    <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">

      <Button
        asChild
        size="lg"
        className="h-16 rounded-2xl bg-primary px-10 text-lg font-bold shadow-xl shadow-primary/30 hover:scale-105 transition"
      >
        <Link href="/demo">
          Book Live Demo
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </Button>

      <Button
        asChild
        size="lg"
        variant="outline"
        className="h-16 rounded-2xl border-slate-300 bg-white px-10 text-lg font-semibold hover:bg-slate-50"
      >
        <Link href="/pricing">
          Explore Pricing
        </Link>
      </Button>

    </div>

    {/* Statistics */}

    <div className="mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-4">

      {[
        {
          value: "500+",
          label: "Schools"
        },
        {
          value: "1M+",
          label: "Students"
        },
        {
          value: "99.9%",
          label: "Platform Uptime"
        },
        {
          value: "24×7",
          label: "Support"
        },
      ].map((item) => (

        <div
          key={item.label}
          className="rounded-3xl border border-slate-200 bg-white/80 p-8 text-center backdrop-blur-xl shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
        >

          <h3 className="text-4xl font-black text-slate-900">
            {item.value}
          </h3>

          <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-slate-500">
            {item.label}
          </p>

        </div>

      ))}

    </div>

    {/* Floating Dashboard */}

    <div className="mx-auto mt-24 max-w-6xl">

      <div className="relative rounded-[2.5rem] border border-slate-200 bg-white shadow-[0_35px_90px_rgba(15,23,42,0.15)] overflow-hidden">

        {/* Browser Header */}

        <div className="flex items-center justify-between border-b bg-slate-50 px-8 py-5">

          <div className="flex gap-2">

            <span className="h-3 w-3 rounded-full bg-red-300" />

            <span className="h-3 w-3 rounded-full bg-yellow-300" />

            <span className="h-3 w-3 rounded-full bg-green-300" />

          </div>

          <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
            LIVE DASHBOARD
          </span>

        </div>

        {/* Dashboard */}

        <div className="grid gap-8 p-10 md:grid-cols-3">

          <div className="rounded-2xl bg-cyan-50 p-6">

            <p className="text-sm font-semibold text-slate-500">
              Today's Attendance
            </p>

            <h3 className="mt-3 text-4xl font-black text-cyan-600">
              94%
            </h3>

          </div>

          <div className="rounded-2xl bg-emerald-50 p-6">

            <p className="text-sm font-semibold text-slate-500">
              Fees Collected
            </p>

            <h3 className="mt-3 text-4xl font-black text-emerald-600">
              ₹4.8L
            </h3>

          </div>

          <div className="rounded-2xl bg-indigo-50 p-6">

            <p className="text-sm font-semibold text-slate-500">
              Pending Approvals
            </p>

            <h3 className="mt-3 text-4xl font-black text-indigo-600">
              12
            </h3>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

      {/* Module Showcases */}
      {/* ================= MODULE SHOWCASES ================= */}

<section className="relative bg-gradient-to-b from-white via-slate-50 to-white py-28">

  {/* Background Grid */}
  <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f915_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f915_1px,transparent_1px)] bg-[size:80px_80px]" />

  {modules.map((m, i) => (
    <div
      key={m.name}
      className={`relative py-28 ${
        i !== modules.length - 1 ? "border-b border-slate-100" : ""
      }`}
    >
      <div
        className={`container relative grid items-center gap-24 lg:grid-cols-2 ${
          i % 2 ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        {/* LEFT CONTENT */}

        <div className="space-y-8">

          {/* Badge */}

          <div className="inline-flex items-center gap-4 rounded-full border border-slate-200 bg-white px-5 py-3 shadow-sm">

            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${m.bgColor}`}
            >
              <m.icon className={`h-6 w-6 ${m.textColor}`} />
            </div>

            <div>
              <p className={`text-xs font-bold uppercase tracking-widest ${m.textColor}`}>
                {m.badge}
              </p>

              <p className="font-semibold text-slate-700">
                {m.name}
              </p>
            </div>
          </div>

          {/* Heading */}

          <div>

            <h2 className="font-display text-5xl font-black tracking-tight text-slate-900">
              {m.tagline}
            </h2>

            <p className="mt-4 text-xl font-medium text-slate-600">
              {m.subtitle}
            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              {m.desc}
            </p>

          </div>

          {/* Features */}

          <div className="grid gap-4">

            {m.bullets.map((item) => (
              <div
                key={item}
                className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-full ${m.bgColor}`}
                >
                  <Check className={`h-4 w-4 ${m.textColor}`} />
                </div>

                <span className="font-medium text-slate-700">
                  {item}
                </span>
              </div>
            ))}

          </div>

          {/* Statistics */}

          <div className="grid grid-cols-3 gap-4 pt-4">

            {m.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className={`text-3xl font-black ${m.textColor}`}>
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="relative">

          {/* Glow */}

          <div
            className={`absolute -inset-10 rounded-[3rem] bg-gradient-to-r ${m.gradient} opacity-10 blur-[90px]`}
          />

          {/* Browser */}

          <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-[0_40px_100px_rgba(15,23,42,0.12)]">

            {/* Browser Header */}

            <div className="flex items-center justify-between border-b bg-slate-50 px-6 py-4">

              <div className="flex gap-2">

                <span className="h-3 w-3 rounded-full bg-red-300" />

                <span className="h-3 w-3 rounded-full bg-yellow-300" />

                <span className="h-3 w-3 rounded-full bg-green-300" />

              </div>

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
                LIVE MODULE
              </span>

            </div>

            {/* Dashboard */}

            <div className="space-y-8 p-8">

              <div>

                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  {m.mock.title}
                </p>

                <h3 className="mt-3 text-4xl font-black text-slate-900">
                  {m.mock.status}
                </h3>

                <p className={`mt-2 font-semibold ${m.textColor}`}>
                  {m.mock.progress}
                </p>

              </div>

              {/* Progress */}

              <div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-100">

                  <div
                    className={`h-full ${m.fillColor}`}
                    style={{
                      width: `${m.mock.progressValue}%`,
                    }}
                  />

                </div>

              </div>

              {/* Cards */}

              <div className="grid grid-cols-2 gap-4">

                {m.mock.cards.map((card) => (
                  <div
                    key={card}
                    className="rounded-2xl border border-slate-100 bg-slate-50 p-5 shadow-sm transition hover:shadow-md"
                  >
                    <p className="text-sm font-semibold text-slate-700">
                      {card}
                    </p>
                  </div>
                ))}

              </div>

              {/* KPI */}

              <div className="grid grid-cols-3 gap-3">

                <div className={`rounded-xl ${m.bgColor} p-4 text-center`}>
                  <p className={`text-2xl font-black ${m.textColor}`}>
                    98%
                  </p>

                  <p className="text-xs text-slate-500">
                    Efficiency
                  </p>

                </div>

                <div className={`rounded-xl ${m.bgColor} p-4 text-center`}>
                  <p className={`text-2xl font-black ${m.textColor}`}>
                    24×7
                  </p>

                  <p className="text-xs text-slate-500">
                    Cloud
                  </p>

                </div>

                <div className={`rounded-xl ${m.bgColor} p-4 text-center`}>
                  <p className={`text-2xl font-black ${m.textColor}`}>
                    AI
                  </p>

                  <p className="text-xs text-slate-500">
                    Insights
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  ))}

</section>

      {/* Final CTA */}
      {/* ================= FINAL CTA ================= */}

<section className="relative overflow-hidden bg-slate-950 py-28">

  {/* Background Glow */}
  <div className="absolute -top-40 left-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
  <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

  <div className="container relative z-10">

    <div className="rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-black p-10 shadow-2xl md:p-16">

      {/* Icon */}

      <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-500/10 border border-cyan-500/20">

        <ShieldCheck className="h-10 w-10 text-cyan-400" />

      </div>

      {/* Badge */}

      <div className="mb-8 flex justify-center">

        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2">

          <Zap className="h-4 w-4 text-cyan-400" />

          <span className="text-sm font-semibold text-cyan-300">

            Enterprise Ready Platform

          </span>

        </div>

      </div>

      {/* Heading */}

      <h2 className="mx-auto max-w-4xl text-center font-display text-4xl font-black leading-tight text-white md:text-6xl">

        Ready to Transform

        <span className="block bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-500 bg-clip-text text-transparent">

          Your Institution?

        </span>

      </h2>

      {/* Description */}

      <p className="mx-auto mt-8 max-w-3xl text-center text-lg leading-8 text-slate-300 md:text-xl">

        Join schools and colleges that have replaced manual processes with a
        modern cloud platform built for admissions, academics, attendance,
        finance, approvals and communication.

      </p>

      {/* Stats */}

      <div className="mt-16 grid grid-cols-2 gap-5 md:grid-cols-4">

        {[
          ["30+", "Modules"],
          ["99.9%", "Uptime"],
          ["24×7", "Support"],
          ["500+", "Institutions"],
        ].map(([value, label]) => (

          <div
            key={label}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur"
          >

            <h3 className="text-4xl font-black text-cyan-400">

              {value}

            </h3>

            <p className="mt-2 text-sm uppercase tracking-widest text-slate-400">

              {label}

            </p>

          </div>

        ))}

      </div>

      {/* Buttons */}

      <div className="mt-16 flex flex-col items-center justify-center gap-5 sm:flex-row">

        <Button
          asChild
          size="lg"
          className="h-14 rounded-2xl bg-cyan-600 px-10 text-lg font-bold text-white shadow-lg shadow-cyan-600/30 hover:bg-cyan-500"
        >
          <Link href="/demo">

            Book a Live Demo

            <ArrowRight className="ml-2 h-5 w-5" />

          </Link>
        </Button>

        <Button
          asChild
          variant="outline"
          size="lg"
          className="h-14 rounded-2xl border-white/20 bg-transparent px-10 text-lg font-bold text-white hover:bg-white hover:text-slate-900"
        >
          <Link href="/pricing">

            Explore Pricing

          </Link>
        </Button>

      </div>

      {/* Bottom Features */}

      <div className="mt-14 flex flex-wrap justify-center gap-8">

        {[
          "30-Minute Demo",
          "No Setup Cost",
          "Secure Cloud Platform",
          "Dedicated Support",
        ].map((item) => (

          <div
            key={item}
            className="flex items-center gap-2 text-slate-300"
          >

            <Check className="h-4 w-4 text-emerald-400" />

            <span className="text-sm font-medium">

              {item}

            </span>

          </div>

        ))}

      </div>

    </div>

  </div>

</section>
    </>
  );
}
