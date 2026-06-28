import Link from "next/link";
import {
  School,
  GraduationCap,
  Building2,
  BookOpen,
  Globe,
  MonitorSmartphone,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const industries = [
  {
    icon: School,
    badge: "Most Popular",
    title: "Schools",
    description:
      "Complete ERP for primary, secondary and higher secondary schools with intelligent automation.",
    features: [
      "Smart Admissions",
      "Digital Attendance",
      "Fee Collection",
      "Parent App",
      "Transport",
      "Examination",
    ],
    stats: "2,500+ Schools",
    color: "from-cyan-500 via-sky-500 to-blue-600",
    glow: "shadow-cyan-500/25",
    bg: "from-cyan-50 to-white",
  },

  {
    icon: GraduationCap,
    badge: "Higher Education",
    title: "Colleges",
    description:
      "Manage academics, examinations, NAAC workflows and complete student lifecycle in one platform.",
    features: [
      "Academic Records",
      "Timetable",
      "Examinations",
      "Student Portal",
      "Library",
      "Placement Cell",
    ],
    stats: "650+ Colleges",
    color: "from-indigo-500 via-violet-500 to-purple-600",
    glow: "shadow-indigo-500/25",
    bg: "from-indigo-50 to-white",
  },

  {
    icon: Building2,
    badge: "Enterprise",
    title: "Universities",
    description:
      "Scalable ERP designed for multi-campus universities with centralized governance.",
    features: [
      "Research",
      "Departments",
      "Hostel",
      "Finance",
      "HRMS",
      "Analytics",
    ],
    stats: "120+ Universities",
    color: "from-emerald-500 via-green-500 to-teal-600",
    glow: "shadow-emerald-500/25",
    bg: "from-emerald-50 to-white",
  },

  {
    icon: BookOpen,
    badge: "Fast Growing",
    title: "Coaching Institutes",
    description:
      "Simplify coaching operations with batch scheduling, online learning and performance tracking.",
    features: [
      "Batch Scheduling",
      "Online Classes",
      "Attendance",
      "Mock Tests",
      "Payments",
      "Performance Reports",
    ],
    stats: "900+ Institutes",
    color: "from-orange-500 via-amber-500 to-red-500",
    glow: "shadow-orange-500/25",
    bg: "from-orange-50 to-white",
  },

  {
    icon: Globe,
    badge: "Multi Campus",
    title: "Educational Trusts",
    description:
      "Centralized management platform for multiple institutions under one organization.",
    features: [
      "Central Dashboard",
      "Finance",
      "Analytics",
      "Reports",
      "Approval Flow",
      "User Roles",
    ],
    stats: "180+ Trusts",
    color: "from-pink-500 via-rose-500 to-red-500",
    glow: "shadow-pink-500/25",
    bg: "from-pink-50 to-white",
  },

  {
    icon: MonitorSmartphone,
    badge: "Digital First",
    title: "Online Learning",
    description:
      "Power modern hybrid education with virtual classrooms and AI-driven learning tools.",
    features: [
      "Live Classes",
      "Assignments",
      "Certificates",
      "Progress Tracking",
      "Video Library",
      "Student Chat",
    ],
    stats: "1M+ Learners",
    color: "from-violet-500 via-fuchsia-500 to-purple-600",
    glow: "shadow-violet-500/25",
    bg: "from-violet-50 to-white",
  },
];

export default function IndustriesPage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-blue-50 py-28">

        {/* Background Blur */}
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-300/20 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-indigo-300/20 blur-[120px]" />

        <div className="relative container mx-auto max-w-7xl px-6 text-center">

          <span className="inline-flex rounded-full border border-cyan-200 bg-cyan-100/80 px-5 py-2 text-sm font-semibold text-cyan-700">
            🚀 Industries We Empower
          </span>

          <h1 className="mx-auto mt-8 max-w-5xl text-6xl font-black leading-tight text-slate-900">

            One Intelligent ERP Platform
            <br />

            for Every
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
              {" "}Educational Institution
            </span>

          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-600">
            From schools and colleges to universities, coaching institutes and
            educational trusts, KALNET helps automate operations, simplify
            administration and deliver a modern digital learning experience.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">

            <div className="rounded-2xl bg-white px-6 py-4 shadow-lg">
              <h3 className="text-3xl font-black text-cyan-600">3500+</h3>
              <p className="text-sm text-slate-500">Institutions</p>
            </div>

            <div className="rounded-2xl bg-white px-6 py-4 shadow-lg">
              <h3 className="text-3xl font-black text-indigo-600">1M+</h3>
              <p className="text-sm text-slate-500">Students</p>
            </div>

            <div className="rounded-2xl bg-white px-6 py-4 shadow-lg">
              <h3 className="text-3xl font-black text-emerald-600">99.9%</h3>
              <p className="text-sm text-slate-500">Platform Uptime</p>
            </div>

          </div>

        </div>

      </section>

      {/* ================= INDUSTRY CARDS ================= */}

      <section className="relative py-28">

        <div className="container mx-auto max-w-7xl px-6">

          <div className="mb-16 text-center">

            <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-semibold text-slate-600">
              Tailored Solutions
            </span>

            <h2 className="mt-5 text-5xl font-black text-slate-900">
              Built Around Your Institution
            </h2>

          </div>

          <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">

            {industries.map((industry) => (
              <div
                key={industry.title}
                className={`group relative overflow-hidden rounded-[34px] border border-slate-200 bg-gradient-to-br ${industry.bg} p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl`}
              >

                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br from-white/40 to-transparent blur-2xl" />

                <div className="flex items-center justify-between">

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${industry.color} shadow-xl ${industry.glow}`}
                  >
                    <industry.icon className="h-8 w-8 text-white" />
                  </div>

                  <span className="rounded-full bg-white px-4 py-1 text-xs font-bold text-slate-600 shadow">
                    {industry.badge}
                  </span>

                </div>

                <h3 className="mt-8 text-3xl font-black text-slate-900">
                  {industry.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {industry.description}
                </p>

                <div className="mt-6 inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
                  {industry.stats}
                </div>

                <div className="mt-8 grid grid-cols-2 gap-3">

                  {industry.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 rounded-xl bg-white/80 px-3 py-3 shadow-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />

                      <span className="text-sm font-medium text-slate-700">
                        {feature}
                      </span>

                    </div>
                  ))}

                </div>

                <Link
                  href="/demo"
                  className="mt-8 inline-flex items-center font-semibold text-cyan-600 transition group-hover:translate-x-1"
                >
                  Learn More

                  <ArrowRight className="ml-2 h-5 w-5" />

                </Link>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="relative overflow-hidden bg-slate-950 py-28 text-white">

        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[140px]" />

        <div className="relative container mx-auto max-w-5xl px-6 text-center">

          <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">
            Start Your Digital Transformation
          </span>

          <h2 className="mt-8 text-5xl font-black">
            Ready to Transform
            <br />
            Your Institution?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Join thousands of educational institutions already using KALNET to
            simplify administration, improve collaboration and deliver better
            learning experiences.
          </p>

          <Link
            href="/demo"
            className="mt-10 inline-flex items-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl transition hover:scale-105"
          >
            Book Free Demo

            <ArrowRight className="ml-3 h-5 w-5" />

          </Link>

        </div>

      </section>

    </main>
  );
}