import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
  Building2,
  Globe,
  TrendingUp,
  ShieldCheck,
  Users,
} from "lucide-react";

const partnerStats = [
  {
    number: "250+",
    label: "Implementation Partners",
  },
  {
    number: "18+",
    label: "States Covered",
  },
  {
    number: "1200+",
    label: "Institutions",
  },
  {
    number: "99.9%",
    label: "Customer Satisfaction",
  },
];

const partnerTypes = [
  {
    icon: Building2,
    title: "Implementation Partner",
    description:
      "Deploy, customize and implement KALNET ERP for educational institutions.",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    icon: Globe,
    title: "Technology Partner",
    description:
      "Integrate advanced technologies, AI tools and cloud infrastructure.",
    gradient: "from-indigo-500 to-violet-600",
  },
  {
    icon: TrendingUp,
    title: "Channel Partner",
    description:
      "Promote KALNET solutions and expand business opportunities together.",
    gradient: "from-emerald-500 to-green-600",
  },
  {
    icon: ShieldCheck,
    title: "Strategic Partner",
    description:
      "Collaborate on enterprise education transformation projects.",
    gradient: "from-orange-500 to-red-500",
  },
];

export default function PartnersPage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-blue-50 py-32">

        {/* Background Glow */}

        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-300/20 blur-[140px]" />

        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-400/20 blur-[160px]" />

        <div className="container mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-4xl text-center">

            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white px-6 py-2 shadow-sm">

              <Handshake className="h-5 w-5 text-cyan-600" />

              <span className="text-sm font-semibold text-cyan-700">
                Partner With KALNET
              </span>

            </div>

            <h1 className="mt-8 text-6xl font-black leading-tight text-slate-900">

              Grow Together.

              <br />

              <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">

                Build The Future Of Education

              </span>

            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-600">

              Join our growing partner ecosystem and deliver next-generation
              ERP, AI and Digital Transformation solutions to schools,
              colleges and universities across India.

            </p>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-5">

              <Link
                href="/contact"
                className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl transition hover:-translate-y-1 hover:shadow-cyan-300/40"
              >
                Become a Partner
              </Link>

              <Link
                href="/demo"
                className="rounded-2xl border border-slate-300 bg-white px-8 py-4 text-lg font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600"
              >
                Schedule Demo
              </Link>

            </div>

          </div>

          {/* Stats */}

          <div className="mt-24 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

            {partnerStats.map((item) => (

              <div
                key={item.label}
                className="rounded-3xl border border-white/70 bg-white/90 p-8 text-center shadow-xl backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:shadow-cyan-200/40"
              >

                <h2 className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-5xl font-black text-transparent">

                  {item.number}

                </h2>

                <p className="mt-3 font-semibold text-slate-600">

                  {item.label}

                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= PARTNER TYPES ================= */}

      <section className="py-28">

        <div className="container mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <span className="rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">
              Partnership Programs
            </span>

            <h2 className="mt-6 text-5xl font-black text-slate-900">

              Choose Your Partnership Journey

            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">

              Whether you're a technology company, consulting firm or
              implementation expert, KALNET has a partnership model designed
              for your business.

            </p>

          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-2">

            {partnerTypes.map((partner) => (
              <div
                key={partner.title}
                className="group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-10 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_80px_rgba(6,182,212,.20)]"
              >

                <div
                  className={`absolute right-0 top-0 h-40 w-40 rounded-full bg-gradient-to-br ${partner.gradient} opacity-10 blur-3xl`}
                />

                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-r ${partner.gradient}`}
                >

                  <partner.icon className="h-10 w-10 text-white" />

                </div>

                <h3 className="mt-8 text-3xl font-bold text-slate-900">

                  {partner.title}

                </h3>

                <p className="mt-5 leading-8 text-slate-600">

                  {partner.description}

                </p>

                <div className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-600">

                  Learn More

                  <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================= BENEFITS ================= */}

      <section className="relative overflow-hidden bg-slate-50 py-28">

        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-300/20 blur-[120px]" />

        <div className="container mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <span className="rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">
              Partner Benefits
            </span>

            <h2 className="mt-6 text-5xl font-black text-slate-900">
              Why Businesses Choose KALNET
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Build long-term relationships with educational institutions while
              growing your own business through our partner ecosystem.
            </p>

          </div>

          <div className="mt-20 grid gap-8 lg:grid-cols-2">

            <div className="space-y-6">

              {[
                "Recurring Revenue Opportunities",
                "Dedicated Technical Support",
                "Sales & Marketing Assistance",
                "Partner Certification Program",
                "Priority Product Training",
                "Access to Beta Features",
              ].map((item) => (

                <div
                  key={item}
                  className="group flex items-center gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100">

                    <CheckCircle2 className="h-7 w-7 text-cyan-600" />

                  </div>

                  <div>

                    <h3 className="text-xl font-bold text-slate-900">
                      {item}
                    </h3>

                    <p className="mt-1 text-slate-500">
                      Empower your business with exclusive KALNET resources.
                    </p>

                  </div>

                </div>

              ))}

            </div>

            {/* Right Illustration Card */}

            <div className="relative">

              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-cyan-400/20 to-blue-500/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-[40px] border border-slate-200 bg-white p-10 shadow-[0_30px_90px_rgba(15,23,42,.08)]">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
                      Partner Success
                    </p>

                    <h3 className="mt-3 text-4xl font-black text-slate-900">
                      Grow Faster
                    </h3>

                  </div>

                  <Users className="h-14 w-14 text-cyan-500" />

                </div>

                <div className="mt-10 space-y-6">

                  <div className="rounded-2xl bg-slate-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-semibold text-slate-600">
                        Active Partners
                      </span>

                      <span className="text-2xl font-black text-cyan-600">
                        250+
                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-slate-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-semibold text-slate-600">
                        Annual Growth
                      </span>

                      <span className="text-2xl font-black text-emerald-500">
                        +38%
                      </span>

                    </div>

                  </div>

                  <div className="rounded-2xl bg-slate-50 p-5">

                    <div className="flex items-center justify-between">

                      <span className="font-semibold text-slate-600">
                        Customer Satisfaction
                      </span>

                      <span className="text-2xl font-black text-indigo-600">
                        99.9%
                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= PROCESS ================= */}

      <section className="py-28">

        <div className="container mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <span className="rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">
              Partnership Process
            </span>

            <h2 className="mt-6 text-5xl font-black text-slate-900">
              Become a Partner in 4 Steps
            </h2>

          </div>

          <div className="relative mt-24 grid gap-10 md:grid-cols-4">

            <div className="absolute left-0 right-0 top-10 hidden h-1 bg-gradient-to-r from-cyan-500 to-blue-600 md:block" />

            {[
              "Apply",
              "Discussion",
              "Certification",
              "Launch",
            ].map((step, index) => (

              <div
                key={step}
                className="relative text-center"
              >

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-3xl font-black text-white shadow-xl">

                  {index + 1}

                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">

                  {step}

                </h3>

                <p className="mt-3 text-slate-600">

                  Simple onboarding with dedicated guidance from our team.

                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-28 text-white">

        {/* Background Glow */}

        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-[130px]" />

        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-blue-500/20 blur-[130px]" />

        <div className="container relative mx-auto max-w-6xl px-6">

          <div className="mx-auto max-w-4xl text-center">

            <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">
              🚀 Join the KALNET Partner Network
            </span>

            <h2 className="mt-8 text-5xl font-black leading-tight">

              Let's Build The Future

              <br />

              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                Together
              </span>

            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-300">

              Become a trusted KALNET partner and help educational institutions
              transform their digital journey while expanding your own business
              with industry-leading ERP solutions.

            </p>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-5">

              <Link
                href="/contact"
                className="inline-flex items-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/40"
              >
                Become a Partner

                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>

              <Link
                href="/demo"
                className="rounded-2xl border border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Book Free Demo
              </Link>

            </div>

          </div>

          {/* Bottom Stats */}

          <div className="mt-24 grid gap-6 md:grid-cols-4">

            {[
              {
                value: "250+",
                label: "Partners",
              },
              {
                value: "1200+",
                label: "Institutions",
              },
              {
                value: "99.9%",
                label: "Success Rate",
              },
              {
                value: "24×7",
                label: "Partner Support",
              },
            ].map((item) => (

              <div
                key={item.label}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/30"
              >

                <h3 className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-4xl font-black text-transparent">

                  {item.value}

                </h3>

                <p className="mt-3 text-slate-300">

                  {item.label}

                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

    </main>
  );
}