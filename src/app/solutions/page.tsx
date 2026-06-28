import Link from "next/link";
import {
  GraduationCap,
  Users,
  CreditCard,
  ClipboardCheck,
  BellRing,
  FileText,
  BarChart3,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  School,
  Building2,
  ShieldCheck,
} from "lucide-react";

const solutions = [
  {
    id: "student-management",
    icon: GraduationCap,
    title: "Student Management",
    description:
      "Manage admissions, attendance, academics and student lifecycle from one intelligent platform.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: "staff-management",
    icon: Users,
    title: "Staff Management",
    description:
      "Teacher management, HR, payroll, leave approvals and performance tracking.",
    color: "from-indigo-500 to-violet-600",
  },
  {
    id: "fee-management",
    icon: CreditCard,
    title: "Fee Management",
    description:
      "Collect fees online with automated reminders, invoices and detailed financial reports.",
    color: "from-emerald-500 to-green-600",
  },
  {
    id: "examination-system",
    icon: ClipboardCheck,
    title: "Examination System",
    description:
      "Create exams, publish report cards, grading and result analytics effortlessly.",
    color: "from-orange-500 to-red-500",
  },
  {
    id: "communication",
    icon: BellRing,
    title: "Communication Hub",
    description:
      "Instant SMS, Email, WhatsApp and Push Notifications for students and parents.",
    color: "from-pink-500 to-rose-600",
  },
  {
    id: "analytics-dashboard",
    icon: BarChart3,
    title: "Analytics Dashboard",
    description:
      "AI-powered dashboards with real-time insights for administrators and management.",
    color: "from-violet-500 to-fuchsia-600",
  },
];

const stats = [
  {
    icon: School,
    value: "1200+",
    label: "Institutions",
  },
  {
    icon: Users,
    value: "2M+",
    label: "Students",
  },
  {
    icon: Building2,
    value: "15+",
    label: "States",
  },
  {
    icon: ShieldCheck,
    value: "99.9%",
    label: "Uptime",
  },
];

export default function SolutionsPage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-blue-50 py-32">

        <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-cyan-300/20 blur-[150px]" />

        <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-blue-300/20 blur-[150px]" />

        <div className="container mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-4xl text-center">

            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white px-5 py-2 shadow-sm">

              <Sparkles className="h-4 w-4 text-cyan-600" />

              <span className="text-sm font-semibold text-cyan-700">
                KALNET ERP Solutions
              </span>

            </div>

            <h1 className="mt-8 text-6xl font-black leading-tight text-slate-900 lg:text-7xl">

              Everything Your

              <span className="block bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">

                Institution Needs

              </span>

            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-600">

              KALNET unifies admissions, academics, finance, HR,
              examinations, communication and analytics into one
              intelligent education ERP platform built specifically
              for Indian schools, colleges and universities.

            </p>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-5">

              <Link
                href="/book-demo"
                className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-cyan-300/40"
              >
                Book Free Demo
              </Link>

              <Link
                href="/contact"
                className="rounded-2xl border border-slate-300 bg-white px-8 py-4 text-lg font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600"
              >
                Talk to Sales
              </Link>

            </div>

          </div>

          {/* Stats */}

          <div className="mt-24 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

            {stats.map((item) => (

              <div
                key={item.label}
                className="rounded-3xl border border-white/70 bg-white/90 p-8 text-center shadow-xl backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:shadow-cyan-200/40"
              >

                <item.icon className="mx-auto h-10 w-10 text-cyan-600" />

                <h2 className="mt-5 bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-5xl font-black text-transparent">

                  {item.value}

                </h2>

                <p className="mt-3 font-semibold text-slate-600">

                  {item.label}

                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= SOLUTIONS OVERVIEW ================= */}

      <section className="py-28">

        <div className="container mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <span className="rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">
              Our Solutions
            </span>

            <h2 className="mt-6 text-5xl font-black text-slate-900">
              One Platform. Unlimited Possibilities.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Every module is seamlessly connected, enabling institutions
              to automate operations, improve collaboration and make
              smarter decisions with real-time insights.
            </p>

          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

{solutions.map((item) => (

  <Link
    key={item.id}
    href={`/solutions#${item.id}`}
    className="group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:border-cyan-200 hover:shadow-[0_30px_80px_rgba(6,182,212,.18)]"
  >

    {/* Background Glow */}

    <div
      className={`absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${item.color} opacity-10 blur-3xl transition duration-500 group-hover:opacity-20`}
    />

    {/* Icon */}

    <div
      className={`flex h-18 w-18 items-center justify-center rounded-3xl bg-gradient-to-r ${item.color} shadow-lg`}
    >

      <item.icon className="h-9 w-9 text-white" />

    </div>

    {/* Title */}

    <h3 className="mt-8 text-3xl font-bold text-slate-900 transition group-hover:text-cyan-600">

      {item.title}

    </h3>

    {/* Description */}

    <p className="mt-5 leading-8 text-slate-600">

      {item.description}

    </p>

    {/* Feature List */}

    <div className="mt-8 space-y-3">

      {[
        "Cloud Based",
        "AI Powered",
        "Real-Time Reports",
      ].map((feature) => (

        <div
          key={feature}
          className="flex items-center gap-3"
        >

          <CheckCircle2 className="h-5 w-5 text-emerald-500" />

          <span className="font-medium text-slate-700">
            {feature}
          </span>

        </div>

      ))}

    </div>

    {/* Footer */}

    <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6">

      <span className="font-semibold text-cyan-600">

        Explore Module

      </span>

      <div
        className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r ${item.color} transition duration-300 group-hover:translate-x-1`}
      >

        <ArrowRight className="h-5 w-5 text-white" />

      </div>

    </div>

  </Link>

))}

          </div>

        </div>

      </section>

      {/* ================= STUDENT MANAGEMENT ================= */}

      <section
        id="student-management"
        className="scroll-mt-28 bg-gradient-to-b from-slate-50 to-white py-32"
      >

        <div className="container mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-20 lg:grid-cols-2">

            {/* Left */}

            <div>

              <span className="rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">

                Student Management

              </span>

              <h2 className="mt-8 text-5xl font-black leading-tight text-slate-900">

                Complete Student Lifecycle

              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">

                From admission enquiry to graduation,
                KALNET digitizes every student journey with
                one centralized ERP platform.

              </p>

              <div className="mt-10 grid gap-5">

                {[
                  "Online Admissions",
                  "Attendance Management",
                  "Student Profiles",
                  "Parent Portal",
                  "ID Card Generation",
                  "Academic Records",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-4"
                  >

                    <CheckCircle2 className="h-6 w-6 text-emerald-500" />

                    <span className="text-lg font-medium text-slate-700">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

            </div>

            {/* Right */}

            <div className="relative">

              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-cyan-300/20 to-blue-400/20 blur-3xl" />

              <div className="relative rounded-[36px] border border-slate-200 bg-white p-10 shadow-[0_30px_90px_rgba(15,23,42,.08)]">

                <div className="flex items-center justify-between">

                  <h3 className="text-2xl font-bold">

                    Student Dashboard

                  </h3>

                  <GraduationCap className="h-10 w-10 text-cyan-600" />

                </div>

                <div className="mt-10 space-y-5">

                  <div className="rounded-2xl bg-cyan-50 p-5">

                    <div className="flex items-center justify-between">

                      <span>Total Students</span>

                      <span className="font-bold text-cyan-600">

                        12,540

                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-emerald-50 p-5">

                    <div className="flex items-center justify-between">

                      <span>Attendance</span>

                      <span className="font-bold text-emerald-600">

                        96%

                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-blue-50 p-5">

                    <div className="flex items-center justify-between">

                      <span>Admissions</span>

                      <span className="font-bold text-blue-600">

                        +24%

                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= STAFF MANAGEMENT ================= */}

      <section
        id="staff-management"
        className="scroll-mt-28 py-32"
      >

        <div className="container mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-20 lg:grid-cols-2">

            {/* Dashboard */}

            <div className="relative order-2 lg:order-1">

              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-indigo-300/20 to-violet-400/20 blur-3xl" />

              <div className="relative rounded-[36px] border border-slate-200 bg-white p-10 shadow-[0_30px_90px_rgba(15,23,42,.08)]">

                <div className="flex items-center justify-between">

                  <h3 className="text-2xl font-bold text-slate-900">
                    Staff Dashboard
                  </h3>

                  <Users className="h-10 w-10 text-indigo-600" />

                </div>

                <div className="mt-10 space-y-5">

                  <div className="rounded-2xl bg-indigo-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">
                        Total Employees
                      </span>

                      <span className="text-xl font-black text-indigo-600">
                        624
                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-emerald-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">
                        Attendance Today
                      </span>

                      <span className="text-xl font-black text-emerald-600">
                        98%
                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-violet-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">
                        Payroll Status
                      </span>

                      <span className="text-xl font-black text-violet-600">
                        Completed
                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* Content */}

            <div className="order-1 lg:order-2">

              <span className="rounded-full bg-indigo-100 px-5 py-2 text-sm font-semibold text-indigo-700">

                Staff Management

              </span>

              <h2 className="mt-8 text-5xl font-black leading-tight text-slate-900">

                Empower Your Faculty &
                Workforce

              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">

                Digitally manage teachers, non-teaching staff,
                HR operations, payroll, leave requests,
                attendance and performance through one
                intelligent dashboard.

              </p>

              <div className="mt-10 grid gap-5">

                {[
                  "Teacher Profiles",
                  "HR & Payroll",
                  "Leave Management",
                  "Attendance Tracking",
                  "Performance Evaluation",
                  "Department Management",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-4"
                  >

                    <CheckCircle2 className="h-6 w-6 text-emerald-500" />

                    <span className="text-lg font-medium text-slate-700">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

              <div className="mt-12 flex gap-5">

                <div className="rounded-2xl bg-slate-50 px-8 py-6">

                  <h3 className="text-4xl font-black text-indigo-600">

                    250+

                  </h3>

                  <p className="mt-2 text-slate-600">

                    Institutions

                  </p>

                </div>

                <div className="rounded-2xl bg-slate-50 px-8 py-6">

                  <h3 className="text-4xl font-black text-cyan-600">

                    50K+

                  </h3>

                  <p className="mt-2 text-slate-600">

                    Staff Managed

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= FEE MANAGEMENT ================= */}

      <section
        id="fee-management"
        className="scroll-mt-28 bg-gradient-to-b from-slate-50 to-white py-32"
      >

        <div className="container mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-20 lg:grid-cols-2">

            {/* Left */}

            <div>

              <span className="rounded-full bg-emerald-100 px-5 py-2 text-sm font-semibold text-emerald-700">

                Fee Management

              </span>

              <h2 className="mt-8 text-5xl font-black leading-tight text-slate-900">

                Smart Fee Collection
                <span className="block bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-transparent">

                  Without Manual Work

                </span>

              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">

                Automate fee collection, generate invoices, send payment
                reminders and monitor financial reports through one
                centralized dashboard.

              </p>

              <div className="mt-10 grid gap-5">

                {[
                  "Online Fee Collection",
                  "Automatic Receipts",
                  "Installment Management",
                  "Payment Gateway Integration",
                  "Due Date Notifications",
                  "Financial Reports",
                ].map((feature) => (

                  <div
                    key={feature}
                    className="flex items-center gap-4"
                  >

                    <CheckCircle2 className="h-6 w-6 text-emerald-500" />

                    <span className="text-lg font-medium text-slate-700">

                      {feature}

                    </span>

                  </div>

                ))}

              </div>

              <div className="mt-12 flex gap-5">

                <div className="rounded-2xl bg-emerald-50 px-8 py-6">

                  <h3 className="text-4xl font-black text-emerald-600">

                    ₹52Cr+

                  </h3>

                  <p className="mt-2 text-slate-600">

                    Fees Processed

                  </p>

                </div>

                <div className="rounded-2xl bg-cyan-50 px-8 py-6">

                  <h3 className="text-4xl font-black text-cyan-600">

                    99%

                  </h3>

                  <p className="mt-2 text-slate-600">

                    Collection Success

                  </p>

                </div>

              </div>

            </div>

            {/* Dashboard */}

            <div className="relative">

              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-emerald-300/20 to-green-400/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-white p-10 shadow-[0_30px_90px_rgba(15,23,42,.08)]">

                <div className="flex items-center justify-between">

                  <h3 className="text-2xl font-bold text-slate-900">

                    Finance Dashboard

                  </h3>

                  <CreditCard className="h-10 w-10 text-emerald-600" />

                </div>

                <div className="mt-10 space-y-5">

                  <div className="rounded-2xl bg-emerald-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">

                        Fees Collected

                      </span>

                      <span className="text-xl font-black text-emerald-600">

                        ₹12.8 Cr

                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-orange-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">

                        Pending Fees

                      </span>

                      <span className="text-xl font-black text-orange-500">

                        ₹32 L

                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-cyan-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">

                        Transactions Today

                      </span>

                      <span className="text-xl font-black text-cyan-600">

                        428

                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-violet-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">

                        Success Rate

                      </span>

                      <span className="text-xl font-black text-violet-600">

                        99.8%

                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= EXAMINATION SYSTEM ================= */}

      <section
        id="examination-system"
        className="scroll-mt-28 py-32"
      >

        <div className="container mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-20 lg:grid-cols-2">

            {/* Dashboard */}

            <div className="relative order-2 lg:order-1">

              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-orange-300/20 to-red-400/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-white p-10 shadow-[0_30px_90px_rgba(15,23,42,.08)]">

                <div className="flex items-center justify-between">

                  <h3 className="text-2xl font-bold text-slate-900">
                    Examination Dashboard
                  </h3>

                  <ClipboardCheck className="h-10 w-10 text-orange-600" />

                </div>

                <div className="mt-10 space-y-5">

                  <div className="rounded-2xl bg-orange-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">
                        Upcoming Exams
                      </span>

                      <span className="text-xl font-black text-orange-600">
                        18
                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-cyan-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">
                        Results Published
                      </span>

                      <span className="text-xl font-black text-cyan-600">
                        96%
                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-emerald-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">
                        Report Cards Generated
                      </span>

                      <span className="text-xl font-black text-emerald-600">
                        12,540
                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-violet-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">
                        Grade Accuracy
                      </span>

                      <span className="text-xl font-black text-violet-600">
                        100%
                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* Content */}

            <div className="order-1 lg:order-2">

              <span className="rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold text-orange-700">

                Examination System

              </span>

              <h2 className="mt-8 text-5xl font-black leading-tight text-slate-900">

                Smarter Exams.
                <span className="block bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">

                  Faster Results.

                </span>

              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">

                Conduct examinations digitally with automated mark entry,
                grading, report card generation and real-time academic
                performance analytics.

              </p>

              <div className="mt-10 grid gap-5">

                {[
                  "Exam Scheduling",
                  "Question Paper Planning",
                  "Marks Entry",
                  "Automatic Grade Calculation",
                  "Digital Report Cards",
                  "Result Analytics",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-4"
                  >

                    <CheckCircle2 className="h-6 w-6 text-emerald-500" />

                    <span className="text-lg font-medium text-slate-700">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

              <div className="mt-12 flex gap-5">

                <div className="rounded-2xl bg-orange-50 px-8 py-6">

                  <h3 className="text-4xl font-black text-orange-600">

                    50K+

                  </h3>

                  <p className="mt-2 text-slate-600">

                    Exams Managed

                  </p>

                </div>

                <div className="rounded-2xl bg-red-50 px-8 py-6">

                  <h3 className="text-4xl font-black text-red-500">

                    100%

                  </h3>

                  <p className="mt-2 text-slate-600">

                    Result Accuracy

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= COMMUNICATION HUB ================= */}

      <section
        id="communication"
        className="scroll-mt-28 bg-gradient-to-b from-slate-50 to-white py-32"
      >

        <div className="container mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-20 lg:grid-cols-2">

            {/* Left Content */}

            <div>

              <span className="rounded-full bg-pink-100 px-5 py-2 text-sm font-semibold text-pink-700">

                Communication Hub

              </span>

              <h2 className="mt-8 text-5xl font-black leading-tight text-slate-900">

                Stay Connected With
                <span className="block bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 bg-clip-text text-transparent">

                  Students & Parents

                </span>

              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">

                Instantly send announcements, attendance alerts,
                fee reminders, examination updates and emergency
                notifications through one unified communication platform.

              </p>

              <div className="mt-10 grid gap-5">

                {[
                  "SMS Notifications",
                  "WhatsApp Integration",
                  "Email Broadcast",
                  "Push Notifications",
                  "Parent Communication",
                  "Circular Management",
                ].map((feature) => (

                  <div
                    key={feature}
                    className="flex items-center gap-4"
                  >

                    <CheckCircle2 className="h-6 w-6 text-emerald-500" />

                    <span className="text-lg font-medium text-slate-700">

                      {feature}

                    </span>

                  </div>

                ))}

              </div>

              <div className="mt-12 flex gap-5">

                <div className="rounded-2xl bg-pink-50 px-8 py-6">

                  <h3 className="text-4xl font-black text-pink-600">

                    1.2M+

                  </h3>

                  <p className="mt-2 text-slate-600">

                    Messages Delivered

                  </p>

                </div>

                <div className="rounded-2xl bg-cyan-50 px-8 py-6">

                  <h3 className="text-4xl font-black text-cyan-600">

                    99.7%

                  </h3>

                  <p className="mt-2 text-slate-600">

                    Delivery Rate

                  </p>

                </div>

              </div>

            </div>

            {/* Dashboard */}

            <div className="relative">

              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-pink-300/20 to-rose-400/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-white p-10 shadow-[0_30px_90px_rgba(15,23,42,.08)]">

                <div className="flex items-center justify-between">

                  <h3 className="text-2xl font-bold text-slate-900">

                    Communication Dashboard

                  </h3>

                  <BellRing className="h-10 w-10 text-pink-600" />

                </div>

                <div className="mt-10 space-y-5">

                  <div className="rounded-2xl bg-pink-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">

                        SMS Sent Today

                      </span>

                      <span className="text-xl font-black text-pink-600">

                        8,452

                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-emerald-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">

                        WhatsApp Delivered

                      </span>

                      <span className="text-xl font-black text-emerald-600">

                        98.9%

                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-cyan-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">

                        Emails Sent

                      </span>

                      <span className="text-xl font-black text-cyan-600">

                        3,284

                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-violet-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">

                        Active Notifications

                      </span>

                      <span className="text-xl font-black text-violet-600">

                        42

                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= ANALYTICS DASHBOARD ================= */}

      <section
        id="analytics-dashboard"
        className="scroll-mt-28 py-32"
      >

        <div className="container mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-20 lg:grid-cols-2">

            {/* Dashboard */}

            <div className="relative order-2 lg:order-1">

              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-violet-300/20 to-fuchsia-400/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-white p-10 shadow-[0_30px_90px_rgba(15,23,42,.08)]">

                <div className="flex items-center justify-between">

                  <h3 className="text-2xl font-bold text-slate-900">
                    AI Analytics Dashboard
                  </h3>

                  <BarChart3 className="h-10 w-10 text-violet-600" />

                </div>

                <div className="mt-10 space-y-6">

                  <div className="rounded-2xl bg-violet-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">
                        Institution Performance
                      </span>

                      <span className="text-xl font-black text-violet-600">
                        96%
                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-cyan-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">
                        Student Growth
                      </span>

                      <span className="text-xl font-black text-cyan-600">
                        +28%
                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-emerald-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">
                        Fee Collection
                      </span>

                      <span className="text-xl font-black text-emerald-600">
                        ₹12.8 Cr
                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-orange-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-medium text-slate-600">
                        Attendance
                      </span>

                      <span className="text-xl font-black text-orange-500">
                        97%
                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* Content */}

            <div className="order-1 lg:order-2">

              <span className="rounded-full bg-violet-100 px-5 py-2 text-sm font-semibold text-violet-700">

                Analytics Dashboard

              </span>

              <h2 className="mt-8 text-5xl font-black leading-tight text-slate-900">

                Make Better Decisions
                <span className="block bg-gradient-to-r from-violet-500 to-fuchsia-600 bg-clip-text text-transparent">

                  With AI Insights

                </span>

              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">

                Access real-time dashboards, AI-generated reports,
                attendance trends, financial analytics and academic
                performance—all from one centralized platform.

              </p>

              <div className="mt-10 grid gap-5">

                {[
                  "AI Reports",
                  "Financial Analytics",
                  "Attendance Insights",
                  "Admission Trends",
                  "Custom Dashboards",
                  "Export Reports",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-4"
                  >

                    <CheckCircle2 className="h-6 w-6 text-emerald-500" />

                    <span className="text-lg font-medium text-slate-700">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= WHY KALNET ================= */}

      <section className="bg-slate-50 py-32">

        <div className="container mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <span className="rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">
              Why Choose KALNET
            </span>

            <h2 className="mt-6 text-5xl font-black text-slate-900">

              Trusted By Modern Educational Institutions

            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">

              Built with cutting-edge technology, KALNET helps
              schools, colleges and universities automate
              operations while improving educational outcomes.

            </p>

          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

            {[
              {
                title: "Cloud Based",
                desc: "Access anywhere, anytime with secure cloud infrastructure.",
              },
              {
                title: "AI Powered",
                desc: "Intelligent automation and predictive analytics.",
              },
              {
                title: "Highly Secure",
                desc: "Enterprise-grade security with encrypted data protection.",
              },
              {
                title: "24×7 Support",
                desc: "Dedicated implementation and technical support team.",
              },
            ].map((item) => (

              <div
                key={item.title}
                className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-lg transition duration-500 hover:-translate-y-3 hover:border-cyan-200 hover:shadow-[0_25px_70px_rgba(6,182,212,.18)]"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600">

                  <Sparkles className="h-8 w-8 text-white" />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">

                  {item.title}

                </h3>

                <p className="mt-5 leading-8 text-slate-600">

                  {item.desc}

                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="relative overflow-hidden bg-slate-950 py-32 text-white">

        {/* Background Glow */}

        <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[150px]" />

        <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-[150px]" />

        <div className="container relative mx-auto max-w-6xl px-6">

          <div className="mx-auto max-w-4xl text-center">

            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">

              Ready To Get Started?

            </span>

            <h2 className="mt-8 text-5xl font-black leading-tight lg:text-6xl">

              Transform Your Institution
              <span className="block bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">

                With KALNET ERP

              </span>

            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-300">

              Join thousands of schools, colleges and universities
              already simplifying admissions, academics, finance,
              communication and administration using KALNET.

            </p>

            {/* Buttons */}

            <div className="mt-14 flex flex-wrap items-center justify-center gap-5">

              <Link
                href="/demo"
                className="inline-flex items-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-9 py-4 text-lg font-semibold text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30"
              >
                Book Free Demo

                <ArrowRight className="ml-3 h-5 w-5" />

              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center rounded-2xl border border-white/20 bg-white/10 px-9 py-4 text-lg font-semibold backdrop-blur-md transition-all duration-300 hover:border-cyan-400 hover:bg-white/15"
              >
                Contact Sales
              </Link>

            </div>

            {/* Bottom Stats */}

            <div className="mt-20 grid gap-8 md:grid-cols-3">

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg">

                <h3 className="text-5xl font-black text-cyan-400">

                  1200+

                </h3>

                <p className="mt-3 text-lg text-slate-300">

                  Institutions Trust KALNET

                </p>

              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg">

                <h3 className="text-5xl font-black text-emerald-400">

                  2M+

                </h3>

                <p className="mt-3 text-lg text-slate-300">

                  Students Managed

                </p>

              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg">

                <h3 className="text-5xl font-black text-blue-400">

                  99.9%

                </h3>

                <p className="mt-3 text-lg text-slate-300">

                  Secure Cloud Uptime

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}