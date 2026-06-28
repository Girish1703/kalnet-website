"use client";

import Link from "next/link";
import {
  Check,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Shield,
  Headset,
  Building2,
  Zap,
  Globe,
  MessageSquare,
  GraduationCap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";



// Metadata cannot be in a client component, so we move it or use a separate layout.
// Since this is page.tsx and I'm adding "use client", I'll remove the metadata export 
// and the user can add it to a layout.tsx if they need it for SEO.

const tiers = [
  {
    name: "Starter",
    price: "2,999",
    cadence: "/month",
    description:
      "Perfect for small schools starting their digital journey.",
    cta: "Get Started",
    icon: "🚀",
    badge: "New",
    highlighted: false,
    features: [
      "Student Management",
      "Attendance",
      "Fee Management",
      "500 Students",
      "Email Support",
      "Mobile App",
    ],
  },

  {
    name: "Pilot Plan",
    price: "8,000",
    cadence: "/month",
    description:
      "Experience the complete ERP before long-term commitment.",
    cta: "Start Pilot",
    icon: "⭐",
    badge: "Best Value",
    highlighted: false,
    features: [
      "Everything in Starter",
      "3 Premium Modules",
      "1000 Students",
      "Priority Support",
      "Analytics Dashboard",
      "Free Onboarding",
    ],
  },

  {
    name: "Professional",
    price: "15,000",
    cadence: "/month",
    description:
      "Designed for growing institutions with advanced automation.",
    cta: "Book Demo",
    icon: "👑",
    badge: "Most Popular",
    highlighted: true,
    features: [
      "Unlimited Students",
      "All Modules",
      "AI Reports",
      "WhatsApp Integration",
      "Dedicated Manager",
      "24×7 Support",
    ],
  },

  {
    name: "Enterprise",
    price: "Custom",
    cadence: "",
    description:
      "Custom deployment for universities and multi-campus institutions.",
    cta: "Contact Sales",
    icon: "🏢",
    badge: "Enterprise",
    highlighted: false,
    features: [
      "Everything Included",
      "Unlimited Campuses",
      "Custom Integrations",
      "API Access",
      "Dedicated Team",
      "SLA Support",
    ],
  },
];

const faqs = [
  {
    q: "Is there any hidden setup or implementation fee?",
    a: "No. Our pricing is completely transparent. The subscription includes implementation, cloud hosting, maintenance, software updates, security patches, and ongoing support with no hidden charges.",
  },
  {
    q: "Can we migrate our existing ERP or Excel data?",
    a: "Yes. Our implementation team securely migrates your existing student records, staff details, attendance, fee information, and academic data with minimal downtime and complete data validation.",
  },
  {
    q: "Do you provide onboarding and staff training?",
    a: "Absolutely. Every institution receives guided onboarding, administrator setup, teacher training sessions, and user documentation to ensure a smooth transition to KALNET.",
  },
  {
    q: "Is KALNET suitable for schools of all sizes?",
    a: "Yes. Whether you're managing a small school, a large K-12 institution, or a multi-campus university, KALNET scales effortlessly with your organization.",
  },
  {
    q: "Can we customize modules according to our institution?",
    a: "Yes. Enterprise customers can request custom workflows, reports, integrations, branding, approval processes, and specialized modules tailored to their operational requirements.",
  },
  {
    q: "How secure is our institutional data?",
    a: "Security is our highest priority. KALNET uses encrypted data transmission, secure cloud infrastructure, automated backups, role-based access control, audit logs, and enterprise-grade security practices.",
  },
  {
    q: "What support is included with each plan?",
    a: "Starter plans include email support, Professional plans receive priority support, and Enterprise customers are assigned a dedicated Customer Success Manager with 24×7 assistance.",
  },
  {
    q: "Can we upgrade or downgrade our subscription later?",
    a: "Yes. You can change your subscription at any time as your institution grows. Our team ensures a seamless transition without affecting your existing data or users.",
  },
  {
    q: "Do you offer API integrations?",
    a: "Yes. Professional and Enterprise plans include API access for integrations with payment gateways, biometric devices, LMS platforms, accounting software, and third-party services.",
  },
  {
    q: "Can we try KALNET before purchasing?",
    a: "Yes. We offer personalized product demonstrations and pilot deployments so your management team can evaluate the platform before making a long-term commitment.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="absolute top-0 left-1/2 -z-10 h-[1000px] w-[1000px] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#6366f1]/10 via-[#a855f7]/5 to-transparent opacity-40" />
        </div>
        
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-medium animate-in fade-in slide-in-from-bottom-2 duration-700">
              <Sparkles className="h-4 w-4" />
              <span>Transparent INR Pricing</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 font-display">
              Simple plans for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">every institution.</span>
            </h1>
            <p className="text-lg text-slate-600 md:text-xl leading-relaxed">
              Scale your school's digital presence with a flat-fee model. No per-student charges, no hidden costs.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="pb-24 -mt-12">
  <div className="container mx-auto px-4">
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 max-w-7xl mx-auto items-stretch">
      {tiers.map((tier) => (
        <div
          key={tier.name}
          className={`relative flex flex-col rounded-[2rem] border p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
  tier.highlighted
    ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white border-slate-700 ring-1 ring-cyan-400/20 scale-[1.02] shadow-[0_20px_60px_rgba(37,99,235,0.35)]"
    : tier.name === "Starter"
    ? "bg-gradient-to-br from-cyan-50 via-white to-cyan-100 border-cyan-200 shadow-lg hover:shadow-cyan-200/50"
    : tier.name === "Professional"
    ? "bg-gradient-to-br from-violet-50 via-white to-purple-100 border-violet-200 shadow-lg hover:shadow-violet-200/50"
    : tier.name === "Enterprise"
    ? "bg-gradient-to-br from-emerald-50 via-white to-green-100 border-emerald-200 shadow-lg hover:shadow-emerald-200/50"
    : "bg-gradient-to-br from-slate-50 via-white to-slate-100 border-slate-200 shadow-lg"
}`}
        >
          {/* Badge */}
          {tier.badge && (
  <div
    className={`absolute -top-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wider ${
      tier.highlighted
        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg"
        : tier.name === "Starter"
        ? "bg-cyan-100 text-cyan-700 border border-cyan-200"
        : tier.name === "Professional"
        ? "bg-violet-100 text-violet-700 border border-violet-200"
        : tier.name === "Enterprise"
        ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
        : "bg-slate-100 text-slate-700 border border-slate-200"
    }`}
  >
    {tier.badge}
  </div>
)}

          {/* Plan */}
          <div className="mb-6">
            <h3 className="font-display text-2xl font-bold">
              {tier.name}
            </h3>

            <p
              className={`mt-3 text-sm leading-6 ${
                tier.highlighted
                  ? "text-slate-400"
                  : "text-slate-500"
              }`}
            >
              {tier.description}
            </p>
          </div>

          {/* Price */}
          <div className="mb-6 flex items-end gap-2">
            <span className="text-4xl font-extrabold tracking-tight xl:text-5xl">
              ₹{tier.price}
            </span>

            <span
              className={`pb-1 text-sm ${
                tier.highlighted
                  ? "text-slate-400"
                  : "text-slate-500"
              }`}
            >
              {tier.cadence}
            </span>
          </div>

          {/* CTA */}
          <Button
            asChild
            size="lg"
            className={`h-12 w-full rounded-xl text-base font-semibold transition-all duration-300 hover:scale-[1.02] ${
  tier.highlighted
    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500"
    : tier.name === "Starter"
    ? "bg-cyan-600 text-white hover:bg-cyan-700"
    : tier.name === "Professional"
    ? "bg-violet-600 text-white hover:bg-violet-700"
    : tier.name === "Enterprise"
    ? "bg-emerald-600 text-white hover:bg-emerald-700"
    : "bg-slate-900 text-white hover:bg-slate-800"
}`}
          >
            <Link href="/demo">
              {tier.cta}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>

          <div
            className={`my-8 h-px ${
              tier.highlighted
                ? "bg-white/10"
                : "bg-slate-200"
            }`}
          />

          {/* Features */}
          <ul className="flex-grow space-y-4">
            {tier.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3"
              >
                <div
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                    tier.highlighted
                      ? "bg-indigo-500/20 text-indigo-400"
                      : "bg-emerald-100 text-emerald-600"
                  }`}
                >
                  <Check
                    className="h-3.5 w-3.5"
                    strokeWidth={3}
                  />
                </div>

                <span
                  className={`text-sm leading-6 ${
                    tier.highlighted
                      ? "text-slate-300"
                      : "text-slate-600"
                  }`}
                >
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* FAQ Section */}
      {/* ================= FAQ ================= */}
<section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-28">

  {/* Background */}
  <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[140px]" />
  <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-[150px]" />

  <div className="container relative z-10 max-w-6xl">

    {/* Heading */}

    <div className="mb-20 text-center">

      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-xl shadow-cyan-500/30">
        <HelpCircle className="h-8 w-8" />
      </div>

      <h2 className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
        Frequently Asked
        <span className="block bg-gradient-to-r from-cyan-600 to-indigo-600 bg-clip-text text-transparent">
          Questions
        </span>
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        Everything you need to know about pricing, onboarding,
        implementation and support.
      </p>

    </div>

    <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">

      {/* FAQ */}

      <div className="rounded-[2.5rem] border border-white bg-white/70 p-8 shadow-2xl backdrop-blur-xl">

        <Accordion
          type="single"
          collapsible
          className="space-y-5"
        >
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 transition-all duration-300 hover:border-cyan-200 hover:shadow-lg"
            >
              <AccordionTrigger className="py-6 text-left text-lg font-bold text-slate-900 hover:no-underline">

                {faq.q}

              </AccordionTrigger>

              <AccordionContent className="pb-6 text-base leading-8 text-slate-600">

                {faq.a}

              </AccordionContent>

            </AccordionItem>
          ))}
        </Accordion>

      </div>

      {/* Side Card */}

      <div className="animate-float-card rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-white shadow-[0_40px_120px_rgba(0,0,0,.35)]">

        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/10 backdrop-blur">
          <HelpCircle className="h-8 w-8 text-cyan-400" />
        </div>

        <h3 className="text-3xl font-black">
          Need Personal Assistance?
        </h3>

        <p className="mt-6 leading-8 text-slate-300">
          Our product specialists are available to guide you through
          implementation, pricing, migration, and onboarding.
        </p>

        <div className="mt-10 space-y-4">

          <Button
            asChild
            size="lg"
            className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500"
          >
            <Link href="/demo">
              Schedule a Demo
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full rounded-xl border-white/20 bg-white/10 text-white hover:bg-white hover:text-slate-900"
          >
            <a href="mailto:hello@kalnet.co">
              Email Support
            </a>
          </Button>

        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">

          <p className="text-sm text-slate-400">
            Average response time
          </p>

          <h4 className="mt-2 text-3xl font-black text-cyan-400">
            &lt; 2 Hours
          </h4>

          <p className="mt-2 text-sm text-slate-400">
            Monday – Saturday
          </p>

        </div>

      </div>

    </div>

  </div>

</section>

      {/* Final Note */}
      {/* ================= Pricing Footer ================= */}
{/* ================= Premium Footer ================= */}
<footer className="relative overflow-hidden border-t border-slate-200 bg-slate-50 py-20">

  <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
  <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-[120px]" />

  <div className="container mx-auto max-w-7xl px-4">

    {/* Cards */}

    <div className="grid gap-6 md:grid-cols-3">

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-600">
          <Shield className="h-7 w-7" />
        </div>

        <h3 className="text-xl font-bold text-slate-900">
          Transparent Pricing
        </h3>

        <p className="mt-4 text-slate-600">
          No hidden charges. All plans include onboarding support and prices
          are inclusive of GST.
        </p>

      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
          <Headset className="h-7 w-7" />
        </div>

        <h3 className="text-xl font-bold text-slate-900">
          Dedicated Support
        </h3>

        <p className="mt-4 text-slate-600">
          Our team helps you from onboarding to deployment with fast and
          reliable support.
        </p>

      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
          <Building2 className="h-7 w-7" />
        </div>

        <h3 className="text-xl font-bold text-slate-900">
          Enterprise Ready
        </h3>

        <p className="mt-4 text-slate-600">
          Custom deployment, dedicated account managers and enterprise-grade
          security for large institutions.
        </p>

      </div>

    </div>

    {/* CTA */}

    <div className="mt-16 rounded-[2.5rem] bg-gradient-to-r from-cyan-600 to-indigo-700 p-10 text-center text-white">

      <h2 className="text-4xl font-bold">
        Ready to Modernize Your Institution?
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg text-cyan-100">
        Join schools and colleges across India using KALNET to simplify
        administration and improve efficiency.
      </p>

      <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

        <Button
          asChild
          size="lg"
          className="rounded-xl bg-white px-8 text-slate-900 hover:bg-slate-100"
        >
          <Link href="/demo">
            Schedule a Demo
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>

        <Button
          asChild
          variant="outline"
          size="lg"
          className="rounded-xl border-white bg-transparent px-8 text-white hover:bg-white hover:text-slate-900"
        >
          <Link href="/contact">
            Contact Sales
          </Link>
        </Button>

      </div>

    </div>

    {/* Bottom */}

    <div className="mt-12 border-t border-slate-200 pt-8 text-center">

      <p className="text-sm text-slate-500">
        © 2026 KALNET Technologies. All rights reserved.
      </p>

    </div>

  </div>

</footer>
    </div>
  );
}
