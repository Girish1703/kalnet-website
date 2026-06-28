import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Sparkles,
  MapPin,
  Mail,
  Linkedin,
  ShieldCheck,
  Globe,
  Users,
  CalendarCheck,
  Headphones,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About KALNET | Digital Backbone for Education",
  description:
    "Learn about KALNET, our mission, vision and commitment to transforming educational institutions through modern technology.",
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* ====================================================== */}
      {/* HERO SECTION */}
      {/* ====================================================== */}

      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-white py-28">

        {/* Grid Background */}

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:70px_70px] opacity-25" />

        {/* Glow */}

        <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-cyan-400/20 blur-[140px]" />

        <div className="absolute right-0 top-10 h-[420px] w-[420px] rounded-full bg-blue-500/20 blur-[150px]" />

        <div className="container relative z-10 mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-5xl text-center">

            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-5 py-2 text-sm font-semibold text-cyan-700">

              <Sparkles className="h-4 w-4" />

              About KALNET

            </span>

            <h1 className="mt-8 text-5xl font-black leading-tight tracking-tight text-slate-900 md:text-6xl lg:text-7xl">

              Building the Future of

              <span className="mt-2 block bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">

                Educational Management

              </span>

            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-600">

              KALNET empowers schools, colleges and universities with one
              intelligent platform that streamlines administration,
              automates workflows and enhances collaboration between
              students, teachers, parents and administrators.

            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">

              <Button
                asChild
                size="lg"
                className="rounded-xl px-8 shadow-lg"
              >
                <Link href="/demo">
                  Book a Demo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button
                variant="outline"
                asChild
                size="lg"
                className="rounded-xl"
              >
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>

            </div>

            {/* Stats */}

            <div className="mt-20 grid gap-6 md:grid-cols-4">

              {[
                {
                  number: "1200+",
                  label: "Institutions",
                },
                {
                  number: "250K+",
                  label: "Students",
                },
                {
                  number: "18+",
                  label: "States",
                },
                {
                  number: "99.9%",
                  label: "Satisfaction",
                },
              ].map((item) => (

                <div
                  key={item.label}
                  className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-lg backdrop-blur transition duration-300 hover:-translate-y-2 hover:shadow-xl"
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

        </div>

      </section>

      {/* ====================================================== */}
      {/* OUR STORY */}
      {/* ====================================================== */}

      <section className="relative py-28">

        <div className="absolute inset-0 bg-gradient-to-b from-white via-cyan-50/30 to-white" />

        <div className="container relative mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-20 lg:grid-cols-2">

            {/* Left */}

            <div>

              <span className="inline-flex items-center rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">

                Our Story

              </span>

              <h2 className="mt-6 text-5xl font-black leading-tight text-slate-900">

                Software that

                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">

                  {" "}finally fits education.

                </span>

              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">

                KALNET was built with one simple belief —
                educational institutions deserve software designed
                around the way they actually work, not generic ERP
                systems adapted later.

              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">

                We spent years understanding the daily challenges of
                schools, colleges and universities. From admissions
                and attendance to finance, academics, HR and student
                communication, everything should work together inside
                one intelligent ecosystem.

              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">

                Today, KALNET helps institutions digitize operations,
                save administrative time, improve transparency and
                deliver better educational experiences for every
                stakeholder.

              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <div className="rounded-2xl border border-cyan-100 bg-cyan-50 px-5 py-4">

                  <p className="text-sm font-semibold text-cyan-700">
                    Established
                  </p>

                  <h4 className="mt-1 text-2xl font-black text-slate-900">
                    2020
                  </h4>

                </div>

                <div className="rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4">

                  <p className="text-sm font-semibold text-blue-700">
                    Headquarters
                  </p>

                  <h4 className="mt-1 text-2xl font-black text-slate-900">
                    Hyderabad
                  </h4>

                </div>

              </div>

            </div>

            {/* Right */}

            <div className="relative">

              {/* Glow */}

              <div className="absolute -right-10 -top-10 h-80 w-80 rounded-full bg-cyan-400/20 blur-[120px]" />

              <div className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_30px_80px_rgba(15,23,42,.08)]">

                {/* Top */}

                <div className="border-b border-slate-100 bg-gradient-to-r from-cyan-500 to-blue-600 p-8 text-white">

                  <h3 className="text-3xl font-black">

                    Why Institutions Choose KALNET

                  </h3>

                  <p className="mt-3 text-cyan-100">

                    Built exclusively for education with modern cloud
                    technology.

                  </p>

                </div>

                {/* Content */}

                <div className="space-y-6 p-8">

                  {[
                    {
                      icon: ShieldCheck,
                      title: "Enterprise Security",
                      text: "Cloud infrastructure with secure data protection.",
                    },
                    {
                      icon: Users,
                      title: "Student-Centric",
                      text: "Designed for students, teachers, parents and management.",
                    },
                    {
                      icon: Globe,
                      title: "Scalable Platform",
                      text: "Supports institutions of every size and structure.",
                    },
                    {
                      icon: CalendarCheck,
                      title: "Smart Automation",
                      text: "Automates repetitive administrative processes.",
                    },
                    {
                      icon: Headphones,
                      title: "Dedicated Support",
                      text: "Expert onboarding and continuous assistance.",
                    },
                  ].map((item) => (

                    <div
                      key={item.title}
                      className="group flex items-start gap-5 rounded-2xl p-4 transition hover:bg-slate-50"
                    >

                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600">

                        <item.icon className="h-7 w-7 text-white" />

                      </div>

                      <div>

                        <h4 className="text-lg font-bold text-slate-900">

                          {item.title}

                        </h4>

                        <p className="mt-2 leading-7 text-slate-600">

                          {item.text}

                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ====================================================== */}
      {/* JOURNEY TIMELINE */}
      {/* ====================================================== */}

      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-32">

        {/* Background */}

        <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-cyan-300/20 blur-[150px]" />

        <div className="absolute right-0 bottom-20 h-80 w-80 rounded-full bg-blue-300/20 blur-[150px]" />

        <div className="container relative mx-auto max-w-7xl px-6">

          {/* Heading */}

          <div className="mx-auto max-w-3xl text-center">

            <span className="inline-flex items-center rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">

              Our Journey

            </span>

            <h2 className="mt-6 text-5xl font-black text-slate-900">

              Growing Together With

              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">

                {" "}Education

              </span>

            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">

              Every milestone reflects our commitment to helping educational
              institutions embrace digital transformation with confidence.

            </p>

          </div>

          {/* Timeline */}

          <div className="relative mt-24">

            {/* Center Line */}

            <div className="absolute left-1/2 hidden h-full w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-500 via-sky-500 to-blue-600 lg:block" />

            {[
              {
                year: "2020",
                title: "The Beginning",
                text: "Started with a vision to simplify educational administration using cloud technology.",
              },
              {
                year: "2021",
                title: "First Institutions",
                text: "Successfully deployed ERP solutions for schools and colleges across multiple campuses.",
              },
              {
                year: "2023",
                title: "Rapid Expansion",
                text: "Expanded services across India with AI-powered automation and analytics.",
              },
              {
                year: "Today",
                title: "Leading Innovation",
                text: "Supporting educational institutions with scalable, secure and intelligent ERP solutions.",
              },
            ].map((item, index) => (

              <div
                key={item.year}
                className={`relative mb-16 flex items-center ${
                  index % 2 === 0
                    ? "lg:flex-row"
                    : "lg:flex-row-reverse"
                }`}
              >

                {/* Card */}

                <div className="w-full lg:w-1/2">

                  <div
                    className={`rounded-[30px] border border-slate-200 bg-white p-8 shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-[0_25px_70px_rgba(6,182,212,.18)]
                    ${index % 2 === 0 ? "lg:mr-14" : "lg:ml-14"}`}
                  >

                    <span className="inline-flex rounded-full bg-cyan-100 px-4 py-1 text-sm font-bold text-cyan-700">

                      {item.year}

                    </span>

                    <h3 className="mt-5 text-3xl font-bold text-slate-900">

                      {item.title}

                    </h3>

                    <p className="mt-5 leading-8 text-slate-600">

                      {item.text}

                    </p>

                  </div>

                </div>

                {/* Circle */}

                <div className="absolute left-1/2 hidden -translate-x-1/2 lg:flex">

                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-8 border-white bg-gradient-to-r from-cyan-500 to-blue-600 shadow-xl">

                    <div className="h-4 w-4 rounded-full bg-white" />

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ====================================================== */}
      {/* MISSION • VISION • VALUES */}
      {/* ====================================================== */}

      <section className="relative overflow-hidden py-32">

        {/* Background Glow */}

        <div className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-cyan-300/20 blur-[150px]" />

        <div className="absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-blue-300/20 blur-[150px]" />

        <div className="container relative mx-auto max-w-7xl px-6">

          {/* Heading */}

          <div className="mx-auto max-w-3xl text-center">

            <span className="inline-flex rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">

              Mission & Vision

            </span>

            <h2 className="mt-6 text-5xl font-black text-slate-900">

              Driven By Innovation,

              <span className="block bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">

                Inspired By Education

              </span>

            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">

              Our purpose is to empower every educational institution with
              technology that is secure, scalable and easy to use.

            </p>

          </div>

          {/* Mission & Vision */}

          <div className="mt-20 grid gap-8 lg:grid-cols-2">

            {/* Mission */}

            <div className="group relative overflow-hidden rounded-[36px] border border-slate-200 bg-white p-10 shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(6,182,212,.18)]">

              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600">

                <Globe className="h-10 w-10 text-white" />

              </div>

              <h3 className="mt-8 text-4xl font-black text-slate-900">

                Our Mission

              </h3>

              <p className="mt-6 text-lg leading-9 text-slate-600">

                To simplify educational management by providing intelligent
                cloud-based ERP solutions that automate operations, improve
                communication and enable institutions to focus on delivering
                exceptional learning experiences.

              </p>

            </div>

            {/* Vision */}

            <div className="group relative overflow-hidden rounded-[36px] border border-slate-200 bg-white p-10 shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(37,99,235,.18)]">

              <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-blue-400/20 blur-3xl" />

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-r from-indigo-500 to-violet-600">

                <Sparkles className="h-10 w-10 text-white" />

              </div>

              <h3 className="mt-8 text-4xl font-black text-slate-900">

                Our Vision

              </h3>

              <p className="mt-6 text-lg leading-9 text-slate-600">

                To become India's most trusted Education ERP platform,
                transforming schools, colleges and universities through
                innovation, AI-driven insights and future-ready technology.

              </p>

            </div>

          </div>

          {/* Core Values */}

          <div className="mt-24">

            <div className="text-center">

              <h2 className="text-5xl font-black text-slate-900">

                Our Core Values

              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">

                These values define every product, every decision and every
                relationship we build.

              </p>

            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

              {[
                {
                  emoji: "🚀",
                  title: "Innovation",
                  text: "Building smarter solutions through continuous research and technology.",
                },
                {
                  emoji: "🤝",
                  title: "Integrity",
                  text: "Creating long-lasting partnerships built on trust and transparency.",
                },
                {
                  emoji: "🎯",
                  title: "Customer Success",
                  text: "Every feature is designed around the real needs of institutions.",
                },
                {
                  emoji: "⭐",
                  title: "Excellence",
                  text: "Delivering high-quality products, support and implementation services.",
                },
              ].map((value) => (

                <div
                  key={value.title}
                  className="group rounded-[30px] border border-slate-200 bg-white p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:border-cyan-200 hover:shadow-[0_25px_70px_rgba(6,182,212,.16)]"
                >

                  <div className="flex h-18 w-18 items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 text-4xl">

                    {value.emoji}

                  </div>

                  <h3 className="mt-8 text-2xl font-bold text-slate-900">

                    {value.title}

                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">

                    {value.text}

                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* ====================================================== */}
      {/* WHY CHOOSE KALNET */}
      {/* ====================================================== */}

      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-32">

        {/* Background Glow */}

        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-300/20 blur-[170px]" />

        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-300/20 blur-[170px]" />

        <div className="container relative mx-auto max-w-7xl px-6">

          {/* Heading */}

          <div className="mx-auto max-w-3xl text-center">

            <span className="inline-flex rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">

              Why Choose KALNET

            </span>

            <h2 className="mt-6 text-5xl font-black text-slate-900">

              More Than An ERP,

              <span className="block bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">

                Your Digital Transformation Partner

              </span>

            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">

              We don't simply provide software. We partner with institutions
              to modernize operations, improve collaboration and build
              future-ready campuses.

            </p>

          </div>

          {/* Feature Cards */}

          <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {[
              {
                icon: ShieldCheck,
                title: "Enterprise Security",
                text: "Industry-standard security with encrypted cloud infrastructure and role-based access.",
                color: "from-cyan-500 to-blue-600",
              },
              {
                icon: Users,
                title: "Unified Platform",
                text: "Students, faculty, parents and administrators connected through one intelligent ecosystem.",
                color: "from-indigo-500 to-violet-600",
              },
              {
                icon: Globe,
                title: "Cloud First",
                text: "Access your institution securely from anywhere, anytime across all devices.",
                color: "from-emerald-500 to-green-600",
              },
              {
                icon: CalendarCheck,
                title: "Smart Automation",
                text: "Reduce manual work by automating attendance, fees, exams and administration.",
                color: "from-orange-500 to-red-500",
              },
              {
                icon: Sparkles,
                title: "AI Powered Insights",
                text: "Interactive dashboards and intelligent analytics help management make smarter decisions.",
                color: "from-pink-500 to-rose-500",
              },
              {
                icon: Headphones,
                title: "24×7 Support",
                text: "Dedicated implementation experts and continuous customer success assistance.",
                color: "from-sky-500 to-cyan-600",
              },
            ].map((feature) => (

              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-[34px] border border-slate-200 bg-white p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:border-cyan-200 hover:shadow-[0_35px_90px_rgba(6,182,212,.18)]"
              >

                <div
                  className={`absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br ${feature.color} opacity-10 blur-3xl`}
                />

                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-r ${feature.color}`}
                >

                  <feature.icon className="h-10 w-10 text-white" />

                </div>

                <h3 className="mt-8 text-3xl font-black text-slate-900">

                  {feature.title}

                </h3>

                <p className="mt-5 leading-8 text-slate-600">

                  {feature.text}

                </p>

                <div className="mt-8 flex items-center gap-2 font-semibold text-cyan-600">

                  Learn More

                  <ArrowRight className="h-5 w-5 transition duration-300 group-hover:translate-x-1" />

                </div>

              </div>

            ))}

          </div>

          {/* Statistics */}

          <div className="mt-24 overflow-hidden rounded-[42px] bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 p-12 text-white shadow-[0_35px_90px_rgba(6,182,212,.25)]">

            <div className="grid gap-10 text-center md:grid-cols-4">

              <div>

                <h2 className="text-5xl font-black">

                  1200+

                </h2>

                <p className="mt-3 text-cyan-100">

                  Educational Institutions

                </p>

              </div>

              <div>

                <h2 className="text-5xl font-black">

                  250K+

                </h2>

                <p className="mt-3 text-cyan-100">

                  Students Managed

                </p>

              </div>

              <div>

                <h2 className="text-5xl font-black">

                  18+

                </h2>

                <p className="mt-3 text-cyan-100">

                  States Across India

                </p>

              </div>

              <div>

                <h2 className="text-5xl font-black">

                  99.9%

                </h2>

                <p className="mt-3 text-cyan-100">

                  Customer Satisfaction

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ====================================================== */}
      {/* LEADERSHIP */}
      {/* ====================================================== */}

      <section className="relative overflow-hidden py-32">

        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-cyan-300/20 blur-[170px]" />

        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-blue-300/20 blur-[170px]" />

        <div className="container relative mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <span className="inline-flex rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">

              Leadership

            </span>

            <h2 className="mt-6 text-5xl font-black text-slate-900">

              Powered By People,

              <span className="block bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">

                Driven By Innovation

              </span>

            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">

              Behind every successful implementation is a passionate team of
              technology experts, education specialists and customer success
              professionals dedicated to transforming institutions.

            </p>

          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-2">

            {/* Left Card */}

            <div className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-white p-10 shadow-[0_25px_80px_rgba(15,23,42,.08)]">

              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-400/15 blur-3xl" />

              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 text-5xl font-black text-white">

                K

              </div>

              <h3 className="mt-8 text-4xl font-black text-slate-900">

                KALNET Team

              </h3>

              <p className="mt-6 leading-8 text-slate-600">

                Our multidisciplinary team combines deep expertise in
                education, enterprise software, AI and cloud technologies
                to build products that genuinely solve institutional
                challenges.

              </p>

              <div className="mt-10 grid grid-cols-2 gap-5">

                <div className="rounded-2xl bg-slate-50 p-5">

                  <h4 className="text-3xl font-black text-cyan-600">

                    250+

                  </h4>

                  <p className="mt-2 text-slate-600">

                    Experts

                  </p>

                </div>

                <div className="rounded-2xl bg-slate-50 p-5">

                  <h4 className="text-3xl font-black text-blue-600">

                    24×7

                  </h4>

                  <p className="mt-2 text-slate-600">

                    Support

                  </p>

                </div>

                <div className="rounded-2xl bg-slate-50 p-5">

                  <h4 className="text-3xl font-black text-indigo-600">

                    1200+

                  </h4>

                  <p className="mt-2 text-slate-600">

                    Institutions

                  </p>

                </div>

                <div className="rounded-2xl bg-slate-50 p-5">

                  <h4 className="text-3xl font-black text-emerald-600">

                    99.9%

                  </h4>

                  <p className="mt-2 text-slate-600">

                    Satisfaction

                  </p>

                </div>

              </div>

            </div>

            {/* Right */}

            <div className="flex flex-col justify-center">

              <h3 className="text-4xl font-black text-slate-900">

                Building Long-Term Partnerships

              </h3>

              <p className="mt-6 text-lg leading-9 text-slate-600">

                We believe technology should simplify education—not complicate
                it. That's why every KALNET implementation is backed by
                experienced consultants, dedicated onboarding specialists and
                continuous product innovation.

              </p>

              <div className="mt-10 space-y-5">

                {[
                  "Dedicated implementation specialists",
                  "AI-powered innovation",
                  "Enterprise-grade security",
                  "Continuous product improvements",
                  "Trusted by educational institutions",
                  "Customer-first support philosophy",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-cyan-200 hover:shadow-lg"
                  >

                    <CheckCircle2 className="h-6 w-6 text-cyan-600" />

                    <span className="font-semibold text-slate-700">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ====================================================== */}
      {/* FINAL CTA */}
      {/* ====================================================== */}

      <section className="relative overflow-hidden py-32">

        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-[180px]" />

        <div className="container relative mx-auto max-w-6xl px-6">

          <div className="overflow-hidden rounded-[48px] bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900 p-16 text-center shadow-[0_40px_120px_rgba(15,23,42,.25)]">

            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-6 py-2 text-sm font-semibold text-cyan-300">

              <Sparkles className="h-4 w-4" />

              Ready To Experience KALNET?

            </span>

            <h2 className="mt-8 text-5xl font-black text-white md:text-6xl">

              Let's Transform

              <br />

              Your Institution Together

            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-300">

              Discover how KALNET can simplify operations, improve collaboration
              and accelerate digital transformation across your institution.

            </p>

            <div className="mt-14 flex flex-wrap justify-center gap-5">

              <Button
                asChild
                className="h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-9 text-lg font-bold shadow-xl hover:scale-105"
              >
                <Link href="/demo">

                  Book Free Demo

                  <ArrowRight className="ml-2 h-5 w-5" />

                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-14 rounded-2xl border-white/20 bg-white/10 px-9 text-lg font-semibold text-white backdrop-blur hover:bg-white hover:text-slate-900"
              >
                <Link href="/contact">

                  Contact Us

                </Link>
              </Button>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}