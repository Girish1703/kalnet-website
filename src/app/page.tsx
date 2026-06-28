import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  Sparkles,
  Zap,
  Users2,
  Shield,
  School,
  Building2,
  BrainCircuit,
  Database,
  BarChart3,
  BellRing,
  Globe,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KALNET — The Digital Backbone for Schools and Colleges",
  description:
    "India's next-generation AI powered School ERP for schools, colleges and educational institutions.",
};

export const features = [
  {
    icon: ClipboardCheck,
    title: "Intelligent Approvals",
    desc: "Automate leave requests, fee concessions, admissions and administrative approvals with complete transparency and audit trails.",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: GraduationCap,
    title: "Unified Student Portal",
    desc: "Attendance, homework, report cards, fee payments, notices and parent communication — everything from one secure login.",
    bgColor: "bg-indigo-50",
    textColor: "text-indigo-600",
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    icon: LayoutDashboard,
    title: "Principal Dashboard",
    desc: "Monitor admissions, revenue, attendance, staff performance and institutional growth through live dashboards.",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-600",
    gradient: "from-emerald-500 to-green-500",
  },
  {
    icon: BrainCircuit,
    title: "AI Automation",
    desc: "Reduce repetitive administrative work using intelligent workflows and smart institutional insights.",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Database,
    title: "Centralized Records",
    desc: "Manage students, teachers, admissions, fees, examinations and HR securely from one cloud platform.",
    bgColor: "bg-orange-50",
    textColor: "text-orange-600",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: BellRing,
    title: "Instant Communication",
    desc: "WhatsApp, Email and SMS notifications ensure parents and staff are always informed in real time.",
    bgColor: "bg-teal-50",
    textColor: "text-teal-600",
    gradient: "from-teal-500 to-cyan-500",
  },
];

export const stats = [
  {
    value: "500+",
    label: "Institutions",
    icon: School,
  },
  {
    value: "1.2M+",
    label: "Students",
    icon: Users2,
  },
  {
    value: "18K+",
    label: "Teachers",
    icon: GraduationCap,
  },
  {
    value: "99.98%",
    label: "Platform Uptime",
    icon: Shield,
  },
  {
    value: "40+",
    label: "Cities",
    icon: Globe,
  },
  {
    value: "24×7",
    label: "Support",
    icon: Lock,
  },
];

export const schools = [
  "Delhi Public School",
  "Kendriya Vidyalaya",
  "Narayana Schools",
  "Chinmaya Vidyalaya",
  "Ryan International",
  "Podar International",
  "Vibgyor High",
  "St. Mary's School",
  "The Heritage School",
  "DAV Public School",
  "Army Public School",
  "Orchid International",
  "Bhavan's Public School",
  "Little Flower School",
  "Bharati Vidyapeeth",
  "Cambridge International",
  "EuroSchool",
  "Delhi World Public School",
  "Mount Litera Zee School",
  "Global Indian School",
  "Oxford Public School",
  "Sanskriti School",
  "Greenwood High",
  "Sri Chaitanya",
];

export default function Home(){
  return (
    <>
    {/* ================= HERO SECTION ================= */}
<section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 pt-24 pb-40 md:pt-32 md:pb-48">

  {/* Background */}
  <div className="absolute inset-0">
    <div className="absolute -left-44 top-20 h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[140px]" />
    <div className="absolute -right-44 top-10 h-[520px] w-[520px] rounded-full bg-blue-600/10 blur-[140px]" />
    <div className="absolute bottom-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[160px]" />
  </div>

  <div className="container relative z-10">

    {/* Badge */}

    <div className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-5 py-2 text-sm font-semibold text-cyan-700 shadow-sm">

      <Sparkles className="h-4 w-4" />

      Trusted by 500+ Educational Institutions

    </div>

    {/* Heading */}

    <div className="mx-auto max-w-6xl text-center">

      <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight text-slate-900 md:text-7xl lg:text-[88px]">

        Build the Future

        <br />

        of

        <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">

          {" "}Education.

        </span>

      </h1>

      <p className="mx-auto mt-10 max-w-3xl text-xl leading-9 text-slate-600 md:text-2xl">

        KALNET unifies admissions, attendance, academics, finance,

        approvals, communication, and analytics into one intelligent

        cloud platform designed exclusively for schools, colleges,

        and educational institutions.

      </p>

    </div>

    {/* CTA */}

    <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">

      <Button

        asChild

        size="lg"

        className="h-16 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 px-10 text-lg font-bold shadow-xl shadow-cyan-500/30 hover:scale-105 transition-all"

      >

        <Link href="/demo">

          Book Free Demo

          <ArrowRight className="ml-2 h-5 w-5" />

        </Link>

      </Button>

      <Button

        asChild

        size="lg"

        variant="outline"

        className="h-16 rounded-2xl border-slate-300 bg-white px-10 text-lg font-bold hover:border-cyan-500 hover:text-cyan-600"

      >

        <Link href="/product">

          Explore Platform

        </Link>

      </Button>

    </div>

    {/* Trust Row */}

    <div className="mt-10 flex flex-wrap items-center justify-center gap-8">

      {[
        "No Setup Fee",
        "2 Week Deployment",
        "24×7 Support",
        "99.98% Uptime",
      ].map((item) => (

        <div

          key={item}

          className="flex items-center gap-2"

        >

          <CheckCircle2 className="h-5 w-5 text-emerald-500" />

          <span className="text-sm font-semibold text-slate-600">

            {item}

          </span>

        </div>

      ))}

    </div>

    {/* Floating Dashboard */}

    <div className="relative mx-auto mt-28 max-w-7xl px-40">

      {/* ================= Floating Cards ================= */}

{/* Left Floating Card */}
<div className="absolute -left-36 top-1/2 hidden -translate-y-1/2 xl:block z-30 animate-[float_6s_ease-in-out_infinite]">

  {/* Glow */}
  <div className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-cyan-400/25 to-emerald-400/20 blur-3xl" />

  <div className="relative w-64 rounded-[32px] border border-cyan-100/70 bg-white/95 p-7 backdrop-blur-2xl shadow-[0_35px_90px_rgba(6,182,212,0.18)] transition-all duration-500 hover:-translate-y-3 hover:scale-105">

    <p className="text-xs font-black uppercase tracking-[0.25em] text-slate-400">
      Today's Attendance
    </p>

    <h3 className="mt-5 text-6xl font-black text-cyan-600">
      98.7%
    </h3>

    {/* Mini Progress */}
    <div className="mt-7 h-2 overflow-hidden rounded-full bg-cyan-100">
      <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500" />
    </div>

    {/* Badge */}
    <div className="mt-6 flex items-center justify-center gap-2 rounded-full bg-emerald-50 py-3">

      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />

      <span className="font-bold text-emerald-600">
        Healthy
      </span>

    </div>

  </div>

</div>



{/* Right Floating Card */}
<div className="absolute -right-40 top-1/2 hidden -translate-y-1/2 xl:block z-30 animate-[float_7s_ease-in-out_infinite]">

  {/* Glow */}
  <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-indigo-500/20 to-cyan-500/15 blur-2xl" />

  <div className="relative w-56 rounded-[28px] border border-indigo-100/70 bg-white/95 p-5 backdrop-blur-xl shadow-[0_25px_60px_rgba(79,70,229,0.15)] transition-all duration-500 hover:-translate-y-2 hover:scale-105">

    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-400">
      Monthly Revenue
    </p>

    <h3 className="mt-3 text-5xl font-black text-indigo-600">
      ₹18.2L
    </h3>

    {/* Mini Chart */}
    <div className="mt-5 flex h-14 items-end justify-between gap-1.5">

      {[28, 42, 35, 58, 48, 72].map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-full bg-gradient-to-t from-indigo-500 to-cyan-400"
          style={{ height: `${h}%` }}
        />
      ))}

    </div>

    {/* Growth Badge */}
    <div className="mt-5 flex items-center justify-center gap-2 rounded-full bg-cyan-50 py-2">

      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />

      <span className="text-sm font-bold text-cyan-700">
        +18% Growth
      </span>

    </div>

  </div>

</div>

      {/* Dashboard */}

      <div className="overflow-hidden rounded-[38px] border border-slate-200 bg-white shadow-[0_50px_120px_rgba(15,23,42,0.15)]">

        <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-8 py-5">

          <div className="h-3 w-3 rounded-full bg-red-300" />

          <div className="h-3 w-3 rounded-full bg-yellow-300" />

          <div className="h-3 w-3 rounded-full bg-green-300" />

          <span className="ml-5 text-xs font-bold uppercase tracking-[0.3em] text-slate-400">

            dashboard.kalnet.co

          </span>

        </div>

        <div className="grid gap-6 p-8 md:grid-cols-4">

          {[
            {
              title: "Students",
              value: "12,486",
              color: "text-cyan-600",
            },
            {
              title: "Teachers",
              value: "684",
              color: "text-indigo-600",
            },
            {
              title: "Pending Approvals",
              value: "08",
              color: "text-orange-600",
            },
            {
              title: "Monthly Revenue",
              value: "₹18.2L",
              color: "text-emerald-600",
            },
          ].map((card) => (

            <div

              key={card.title}

              className="rounded-3xl border border-slate-100 bg-slate-50 p-7 transition-all hover:-translate-y-2 hover:bg-white hover:shadow-xl"

            >

              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">

                {card.title}

              </p>

              <h3 className={`mt-4 text-5xl font-black ${card.color}`}>

                {card.value}

              </h3>

            </div>

          ))}

        </div>

      </div>

    </div>

  </div>

</section>
{/* ================= PREMIUM DASHBOARD ================= */}

<div className="relative mx-auto mt-24 max-w-6xl">

  {/* Glow */}

  <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-indigo-500/20 blur-[80px]" />

{/* Floating Attendance Card */}
<div className="absolute right-full mr-10 top-1/2 hidden -translate-y-1/2 2xl:block z-30">

  {/* Glow */}
  <div className="absolute inset-0 rounded-[38px] bg-gradient-to-br from-cyan-500/30 to-emerald-400/20 blur-3xl" />

  <div className="relative w-64 rounded-[34px] border border-cyan-100/70 bg-white/95 p-7 backdrop-blur-2xl shadow-[0_35px_90px_rgba(6,182,212,0.18)] transition-all duration-500 hover:-translate-y-3 hover:scale-105">

    <p className="text-xs font-black uppercase tracking-[0.25em] text-slate-400">
      Today's Attendance
    </p>

    <h3 className="mt-5 text-6xl font-black text-cyan-600">
      98.7%
    </h3>

    {/* Mini Area Chart */}
    <div className="relative mt-8 h-20">

      <svg
        viewBox="0 0 220 80"
        className="h-full w-full"
        fill="none"
      >
        <path
          d="M0 60 C20 55 35 40 55 45 C75 50 95 20 120 28 C145 35 165 12 190 20 C205 25 215 15 220 10"
          stroke="#06B6D4"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M0 80 L0 60 C20 55 35 40 55 45 C75 50 95 20 120 28 C145 35 165 12 190 20 C205 25 215 15 220 10 L220 80 Z"
          fill="url(#attendanceGradient)"
        />

        <defs>
          <linearGradient
            id="attendanceGradient"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

    </div>

    {/* Status Badge */}
    <div className="mt-7 flex items-center justify-center gap-2 rounded-full bg-emerald-50 py-3">

      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />

      <span className="font-bold text-emerald-600">
        Healthy Attendance
      </span>

    </div>

  </div>

</div>

{/* Floating Revenue Card */}
<div className="absolute left-full ml-10 top-1/2 hidden -translate-y-1/2 2xl:block z-30">

  {/* Glow */}
  <div className="absolute inset-0 rounded-[38px] bg-gradient-to-br from-indigo-500/30 to-cyan-500/20 blur-3xl" />

  <div className="relative w-64 rounded-[34px] border border-indigo-100/70 bg-white/95 p-7 backdrop-blur-2xl shadow-[0_35px_90px_rgba(79,70,229,0.18)] transition-all duration-500 hover:-translate-y-3 hover:scale-105">

    <p className="text-xs font-black uppercase tracking-[0.25em] text-slate-400">
      Monthly Revenue
    </p>

    <h3 className="mt-5 text-6xl font-black text-indigo-600">
      ₹18.4L
    </h3>

    <div className="mt-8 flex h-20 items-end justify-between gap-2">
      {[25, 40, 35, 55, 48, 70].map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-full bg-gradient-to-t from-indigo-500 to-cyan-400"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>

    <div className="mt-7 flex items-center justify-center gap-2 rounded-full bg-emerald-50 py-3">
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
      <span className="font-bold text-emerald-600">
        ↑ 18% Growth
      </span>
    </div>

  </div>

</div>

  {/* Main Dashboard */}

  <div className="relative overflow-hidden rounded-[38px] border border-slate-200 bg-white shadow-[0_45px_120px_rgba(15,23,42,0.18)]">

    {/* Browser Header */}

    <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-8 py-5">

      <div className="flex items-center gap-2">

        <span className="h-3 w-3 rounded-full bg-red-400" />

        <span className="h-3 w-3 rounded-full bg-yellow-400" />

        <span className="h-3 w-3 rounded-full bg-green-400" />

      </div>

      <span className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400">

        dashboard.kalnet.co

      </span>

      <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-600">

        ● LIVE

      </div>

    </div>

    {/* Dashboard Body */}

    <div className="grid gap-6 p-8 lg:grid-cols-4">

      {/* KPI */}

      <div className="rounded-3xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-white p-6 transition hover:-translate-y-2 hover:shadow-xl">

        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">

          Attendance

        </p>

        <h2 className="mt-3 text-5xl font-black text-cyan-600">

          94.8%

        </h2>

        <div className="mt-5 h-2 rounded-full bg-cyan-100">

          <div className="h-2 w-[95%] rounded-full bg-cyan-500" />

        </div>

      </div>

      {/* KPI */}

      <div className="rounded-3xl border border-rose-100 bg-gradient-to-br from-rose-50 to-white p-6 transition hover:-translate-y-2 hover:shadow-xl">

        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">

          Pending Approvals

        </p>

        <h2 className="mt-3 text-5xl font-black text-rose-600">

          08

        </h2>

        <div className="mt-5 flex gap-2">

          <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-600">

            Urgent

          </span>

        </div>

      </div>

      {/* KPI */}

      <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-6 transition hover:-translate-y-2 hover:shadow-xl">

        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">

          Monthly Revenue

        </p>

        <h2 className="mt-3 text-5xl font-black text-indigo-600">

          ₹12.4L

        </h2>

        <div className="mt-5 h-2 rounded-full bg-indigo-100">

          <div className="h-2 w-[82%] rounded-full bg-indigo-500" />

        </div>

      </div>

      {/* Live Activity */}

      <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-6">

        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">

          Live Activity

        </p>

        <div className="mt-5 space-y-4">

          <div className="flex items-center justify-between">

            <span className="text-sm text-slate-600">

              Fee Paid

            </span>

            <span className="font-bold text-emerald-600">

              ₹45,000

            </span>

          </div>

          <div className="flex items-center justify-between">

            <span className="text-sm text-slate-600">

              Leave Approved

            </span>

            <span className="font-bold text-cyan-600">

              Done

            </span>

          </div>

          <div className="flex items-center justify-between">

            <span className="text-sm text-slate-600">

              New Admission

            </span>

            <span className="font-bold text-indigo-600">

              +12

            </span>

          </div>

        </div>

      </div>

    </div>

    {/* Bottom Notifications */}

    <div className="border-t border-slate-100 bg-slate-50 px-8 py-5">

      <div className="grid gap-4 md:grid-cols-3">

        <div className="rounded-xl bg-white p-4 shadow-sm">

          🔔 Principal approved Leave Request

        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">

          💳 Monthly Fee Collection Updated

        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">

          📊 Attendance synced successfully

        </div>

      </div>

    </div>

  </div>

</div>
{/* ================= TRUSTED INSTITUTIONS ================= */}

<section className="relative overflow-hidden border-y border-slate-100 bg-white py-20">

  <div className="container text-center">

    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-100 bg-cyan-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-cyan-700">

      <Shield className="h-4 w-4" />

      Trusted Across India

    </div>

    <h2 className="mt-6 font-display text-4xl font-black text-slate-900 md:text-5xl">
      Powering Modern Educational Institutions
    </h2>

    <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
      KALNET empowers schools, colleges and universities with a unified
      digital ecosystem built for administrators, teachers, students and
      parents.
    </p>

  </div>

  {/* Statistics */}

  <div className="container mt-14">

    <div className="grid gap-6 md:grid-cols-4">

      {[
        ["500+", "Institutions"],
        ["1.2M+", "Students"],
        ["18K+", "Teachers"],
        ["99.98%", "Uptime"],
      ].map(([number, label]) => (

        <div
          key={label}
          className="rounded-3xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-8 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
        >
          <h3 className="text-5xl font-black text-cyan-600">
            {number}
          </h3>

          <p className="mt-3 font-semibold text-slate-600">
            {label}
          </p>

        </div>

      ))}

    </div>

  </div>

  {/* Infinite Marquee */}

  <div className="relative mt-16 overflow-hidden">

    <div className="absolute left-0 top-0 z-20 h-full w-40 bg-gradient-to-r from-white to-transparent" />

    <div className="absolute right-0 top-0 z-20 h-full w-40 bg-gradient-to-l from-white to-transparent" />

    <div className="flex w-max animate-[marquee_35s_linear_infinite] gap-8">

      {[...schools, ...schools].map((school, index) => (

        <div
          key={index}
          className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-7 py-4 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl"
        >

          <GraduationCap className="h-5 w-5 text-cyan-600" />

          <span className="whitespace-nowrap font-semibold text-slate-700">

            {school}

          </span>

        </div>

      ))}

    </div>

  </div>

</section>



{/* ================= COMPLETE ECOSYSTEM ================= */}

<section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white py-28">

  <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-cyan-500/5 blur-[120px]" />

  <div className="absolute -right-40 bottom-20 h-[420px] w-[420px] rounded-full bg-blue-600/5 blur-[120px]" />

  <div className="container relative z-10">

    <div className="mx-auto max-w-3xl text-center">

      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-100 bg-cyan-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-cyan-700">

        <Sparkles className="h-4 w-4" />

        Complete School ERP

      </div>

      <h2 className="mt-6 font-display text-5xl font-black tracking-tight text-slate-900">

        Everything Your Institution Needs

      </h2>

      <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">

        From admissions to alumni, KALNET manages every academic and
        administrative workflow inside one intelligent cloud platform.

      </p>

    </div>

    <div className="mt-20 grid gap-8 lg:grid-cols-3">

      {features.map((feature) => (

        <div
          key={feature.title}
          className="group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-10 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:border-cyan-200 hover:shadow-2xl"
        >

          <div
            className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${feature.gradient}`}
          />

          <div
            className={`flex h-16 w-16 items-center justify-center rounded-2xl ${feature.bgColor} ${feature.textColor} transition-all duration-500 group-hover:scale-110`}
          >

            <feature.icon className="h-8 w-8" />

          </div>

          <h3 className="mt-8 font-display text-3xl font-bold text-slate-900">

            {feature.title}

          </h3>

          <p className="mt-5 leading-8 text-slate-600">

            {feature.desc}

          </p>

          <ul className="mt-8 space-y-4">

            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              <span className="text-slate-700">
                Cloud Native Infrastructure
              </span>
            </li>

            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              <span className="text-slate-700">
                Mobile & Web Access
              </span>
            </li>

            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              <span className="text-slate-700">
                AI Powered Analytics
              </span>
            </li>

          </ul>

          <Button
            asChild
            className="mt-10 rounded-xl bg-slate-900 hover:bg-cyan-600"
          >

            <Link href="/product">

              Learn More

              <ArrowRight className="ml-2 h-4 w-4" />

            </Link>

          </Button>

        </div>

      ))}

    </div>

  </div>

</section>
{/* ================= WHY KALNET ================= */}

<section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-28">

  <div className="absolute -left-52 top-10 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[150px]" />

  <div className="absolute -right-52 bottom-10 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[150px]" />

  <div className="container relative z-10 grid items-center gap-20 lg:grid-cols-2">

    {/* LEFT */}

    <div>

      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-100 bg-cyan-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-cyan-700">

        <Sparkles className="h-4 w-4" />

        Why Institutions Choose KALNET

      </div>

      <h2 className="mt-8 font-display text-5xl font-black leading-tight text-slate-900">

        Built for the

        <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">

          {" "}Future of Education

        </span>

      </h2>

      <p className="mt-8 text-xl leading-9 text-slate-600">

        KALNET combines admissions, academics, finance, HR, examinations,
        communication and institutional analytics into one secure cloud
        platform built specifically for schools and colleges.

      </p>

      {/* Feature List */}

      <div className="mt-12 space-y-8">

        {[
          {
            icon: Shield,
            title: "Enterprise Security",
            desc: "AES-256 encryption with role-based access and daily backups.",
          },
          {
            icon: Users2,
            title: "Built with Educators",
            desc: "Designed after collaborating with principals, teachers and administrators.",
          },
          {
            icon: Zap,
            title: "Go Live in Weeks",
            desc: "Rapid onboarding with dedicated migration and implementation support.",
          },
          {
            icon: CheckCircle2,
            title: "Complete Automation",
            desc: "Admissions, attendance, fees, examinations and approvals in one platform.",
          },
        ].map((item) => (

          <div
            key={item.title}
            className="group flex gap-5 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-cyan-200 hover:shadow-xl"
          >

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg">

              <item.icon className="h-7 w-7" />

            </div>

            <div>

              <h3 className="text-xl font-bold text-slate-900">

                {item.title}

              </h3>

              <p className="mt-2 leading-7 text-slate-600">

                {item.desc}

              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

    {/* RIGHT */}

    <div className="relative">

      <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-r from-cyan-500/20 to-blue-600/20 blur-[70px]" />

      <div className="relative rounded-[40px] border border-white/60 bg-white/90 p-10 shadow-[0_40px_120px_rgba(15,23,42,0.15)] backdrop-blur-xl">

        {/* Stats */}

        <div className="grid grid-cols-2 gap-5">

          {[
            ["500+", "Institutions"],
            ["1.2M+", "Students"],
            ["18K+", "Teachers"],
            ["99.98%", "Uptime"],
          ].map(([number, label]) => (

            <div
              key={label}
              className="rounded-3xl bg-gradient-to-br from-slate-50 to-white p-6 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
            >

              <h3 className="text-4xl font-black text-cyan-600">

                {number}

              </h3>

              <p className="mt-2 font-medium text-slate-500">

                {label}

              </p>

            </div>

          ))}

        </div>

        {/* Testimonial */}

        <div className="mt-10 rounded-[30px] border border-cyan-100 bg-gradient-to-br from-cyan-50 to-white p-8">

          <div className="mb-6 flex gap-1 text-yellow-400">

            ⭐⭐⭐⭐⭐

          </div>

          <p className="text-lg italic leading-9 text-slate-700">

            "KALNET completely transformed our institution. Administrative
            workload reduced by more than 60%, approvals became instant,
            and parents finally have one place for everything."

          </p>

          <div className="mt-8 flex items-center gap-4">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-2xl font-black text-white">

              A

            </div>

            <div>

              <h4 className="font-bold text-slate-900">

                Dr. Aravind Hegde

              </h4>

              <p className="text-sm text-slate-500">

                Director • Institutional Excellence

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>
{/* ================= FINAL CTA ================= */}

<section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-32 text-white">

  {/* Background Glow */}

  <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[140px]" />

  <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]" />

  <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

  <div className="container relative z-10">

    <div className="mx-auto max-w-6xl overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-12 backdrop-blur-xl shadow-[0_40px_120px_rgba(0,0,0,0.45)] md:p-16">

      {/* Badge */}

      <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-300">

        <Sparkles className="h-4 w-4" />

        Future Ready School ERP

      </div>

      {/* Heading */}

      <h2 className="mx-auto mt-8 max-w-5xl text-center font-display text-5xl font-black leading-tight md:text-7xl">

        Ready to Build the

        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">

          {" "}Future of Education?

        </span>

      </h2>

      <p className="mx-auto mt-8 max-w-3xl text-center text-xl leading-9 text-slate-300">

        Join hundreds of educational institutions already using KALNET to
        simplify admissions, automate operations, improve communication and
        make data-driven decisions every day.

      </p>

      {/* Stats */}

      <div className="mt-16 grid gap-6 md:grid-cols-4">

        {[
          ["500+", "Schools"],
          ["1.2M+", "Students"],
          ["18K+", "Teachers"],
          ["99.98%", "Uptime"],
        ].map(([number, label]) => (

          <div
            key={label}
            className="rounded-3xl border border-white/10 bg-white/5 p-7 text-center transition-all duration-300 hover:-translate-y-2 hover:bg-white/10"
          >

            <h3 className="text-5xl font-black text-cyan-400">

              {number}

            </h3>

            <p className="mt-3 font-medium text-slate-300">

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
          className="h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-10 text-lg font-bold shadow-xl shadow-cyan-500/30 transition-all hover:scale-105"
        >

          <Link href="/demo">

            Book Free Demo

            <ArrowRight className="ml-2 h-5 w-5" />

          </Link>

        </Button>

        <Button
          asChild
          size="lg"
          variant="outline"
          className="h-16 rounded-2xl border-white/20 bg-white/5 px-10 text-lg font-bold text-white backdrop-blur-xl hover:bg-white/10"
        >

          <Link href="/pricing">

            View Pricing

          </Link>

        </Button>

      </div>

      {/* Bottom Features */}

      <div className="mt-16 flex flex-wrap items-center justify-center gap-8 border-t border-white/10 pt-10">

        {[
          "No Setup Charges",
          "Free Data Migration",
          "24×7 Support",
          "Cloud Hosted",
          "Mobile App",
          "Lifetime Updates",
        ].map((item) => (

          <div
            key={item}
            className="flex items-center gap-2"
          >

            <CheckCircle2 className="h-5 w-5 text-emerald-400" />

            <span className="font-medium text-slate-300">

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