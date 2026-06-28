import Link from "next/link";
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock3,
  Building2,
  Globe,
  ShieldCheck,
  Headphones,
  CalendarCheck,
  Users,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const contactCards = [
  {
    icon: Phone,
    title: "Call Sales",
    value: "+91 98765 43210",
    description: "Talk to our ERP experts",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@kalnet.co",
    description: "Response within 2 hours",
    color: "from-indigo-500 to-violet-600",
  },
  {
    icon: MapPin,
    title: "Head Office",
    value: "Pune, Maharashtra",
    description: "Visit our headquarters",
    color: "from-emerald-500 to-green-600",
  },
  {
    icon: Clock3,
    title: "Support",
    value: "24 × 7",
    description: "Always available",
    color: "from-orange-500 to-red-500",
  },
];

const offices = [
  {
    city: "Pune HQ",
    address: "Alandi, Pune, Maharashtra",
    phone: "+91 98765 43210",
    email: "pune@kalnet.co",
  },
  {
    city: "Mumbai Office",
    address: "Andheri East, Mumbai",
    phone: "+91 98765 43211",
    email: "mumbai@kalnet.co",
  },
  {
    city: "Bengaluru Office",
    address: "Electronic City, Bengaluru",
    phone: "+91 98765 43212",
    email: "bangalore@kalnet.co",
  },
];

const stats = [
  {
    number: "1200+",
    label: "Institutions",
  },
  {
    number: "1.2M+",
    label: "Students",
  },
  {
    number: "250+",
    label: "Partners",
  },
  {
    number: "99.9%",
    label: "Customer Satisfaction",
  },
];

const timeline = [
  {
    step: "01",
    title: "Share Your Requirement",
  },
  {
    step: "02",
    title: "Product Consultation",
  },
  {
    step: "03",
    title: "Live Demo",
  },
  {
    step: "04",
    title: "Implementation",
  },
];

const faqs = [
  {
    question: "How long does implementation take?",
    answer:
      "Most institutions are onboarded within 2–4 weeks depending on size and data migration.",
  },
  {
    question: "Do you provide training?",
    answer:
      "Yes. We provide complete onboarding, documentation and live training sessions.",
  },
  {
    question: "Can KALNET integrate with existing software?",
    answer:
      "Yes. Our APIs support integrations with payment gateways, SMS, email, ERP systems and more.",
  },
  {
    question: "Is customer support available after deployment?",
    answer:
      "Absolutely. Our dedicated support team is available 24×7 for assistance.",
  },
];

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Secure Platform",
  },
  {
    icon: Headphones,
    title: "24×7 Support",
  },
  {
    icon: Globe,
    title: "Cloud Based",
  },
  {
    icon: Building2,
    title: "Trusted by Institutions",
  },
  {
    icon: Users,
    title: "Dedicated Success Team",
  },
  {
    icon: CalendarCheck,
    title: "Quick Deployment",
  },
];

export default function ContactPage(){
  return(
  <main>
  {/* ================= HERO ================= */}

<section className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-blue-50 py-32">

  {/* Background Glow */}

  <div className="absolute -left-28 top-0 h-[420px] w-[420px] rounded-full bg-cyan-400/20 blur-[140px]" />

  <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-blue-500/20 blur-[140px]" />

  <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[180px]" />

  <div className="container relative mx-auto max-w-7xl px-6">

    {/* Badge */}

    <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-cyan-200 bg-white/90 px-6 py-2 shadow-lg backdrop-blur-xl">

      <Sparkles className="h-5 w-5 text-cyan-600" />

      <span className="font-semibold text-cyan-700">
        Contact the KALNET Team
      </span>

    </div>

    {/* Heading */}

    <div className="mx-auto mt-10 max-w-5xl text-center">

      <h1 className="text-5xl font-black leading-tight text-slate-900 md:text-7xl">

        Let's Build the

        <br />

        <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">

          Future of Education

        </span>

      </h1>

      <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-600">

        Whether you're looking for a product demo, implementation support,
        partnership opportunities or have general questions,
        our experts are here to help.

      </p>

    </div>

    {/* CTA */}

    <div className="mt-12 flex flex-wrap justify-center gap-5">

      <Link
        href="/demo"
        className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-300"
      >
        Book Free Demo
      </Link>

      <Link
        href="/pricing"
        className="rounded-2xl border border-slate-300 bg-white px-8 py-4 text-lg font-semibold text-slate-700 transition-all duration-300 hover:border-cyan-500 hover:text-cyan-600"
      >
        View Pricing
      </Link>

    </div>

    {/* Statistics */}

    <div className="mt-24 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

      {stats.map((item) => (

        <div
          key={item.label}
          className="group relative overflow-hidden rounded-[30px] border border-white/70 bg-white/90 p-8 text-center shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-cyan-200/50"
        >

          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-100 blur-3xl opacity-70" />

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

{/* ================= CONTACT SECTION ================= */}

<section className="relative py-28">

  <div className="absolute left-0 top-32 h-80 w-80 rounded-full bg-cyan-100 blur-[140px]" />

  <div className="container mx-auto max-w-7xl px-6">

    <div className="grid gap-14 lg:grid-cols-[420px_1fr]">

      {/* ================= LEFT SIDE ================= */}

      <div>

        <span className="rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">
          Contact Information
        </span>

        <h2 className="mt-6 text-5xl font-black text-slate-900">

          We're Ready
          <br />
          To Help

        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-600">

          Speak with our ERP specialists to learn how KALNET can
          transform your institution.

        </p>

        {/* Contact Cards */}

        <div className="mt-10 space-y-5">

          {contactCards.map((card) => (

            <div
              key={card.title}
              className="group flex items-center gap-5 rounded-[28px] border border-slate-200 bg-white p-6 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(6,182,212,.18)]"
            >

              <div
                className={`flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-r ${card.color}`}
              >

                <card.icon className="h-8 w-8 text-white" />

              </div>

              <div>

                <p className="text-sm font-semibold uppercase tracking-widest text-slate-400">

                  {card.title}

                </p>

                <h3 className="mt-1 text-xl font-bold text-slate-900">

                  {card.value}

                </h3>

                <p className="mt-1 text-slate-500">

                  {card.description}

                </p>

              </div>

            </div>

          ))}

        </div>

        {/* Trust Badges */}

        <div className="mt-12 grid grid-cols-2 gap-4">

          {trustItems.map((item) => (

            <div
              key={item.title}
              className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4"
            >

              <item.icon className="h-5 w-5 text-cyan-600" />

              <span className="text-sm font-semibold text-slate-700">

                {item.title}

              </span>

            </div>

          ))}

        </div>

      </div>

      {/* ================= CONTACT FORM ================= */}

      <div className="relative">

        <div className="absolute inset-0 rounded-[42px] bg-gradient-to-br from-cyan-400/20 to-blue-500/20 blur-3xl" />

        <div className="relative rounded-[40px] border border-slate-200 bg-white p-10 shadow-[0_35px_90px_rgba(15,23,42,.08)]">

          <h3 className="text-3xl font-black text-slate-900">

            Request a Demo

          </h3>

          <p className="mt-3 text-slate-500">

            Fill out the form and our team will contact you shortly.

          </p>

          <form className="mt-10 space-y-6">

            <div className="grid gap-6 md:grid-cols-2">

              <input
                type="text"
                placeholder="Full Name"
                className="rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-cyan-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-cyan-500"
              />

            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <input
                type="tel"
                placeholder="Phone Number"
                className="rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-cyan-500"
              />

              <input
                type="text"
                placeholder="Institution Name"
                className="rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-cyan-500"
              />

            </div>

            <select className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-cyan-500">

              <option>Select Institution Type</option>
              <option>School</option>
              <option>College</option>
              <option>University</option>
              <option>Coaching Institute</option>

            </select>

            <textarea
              rows={6}
              placeholder="Tell us about your requirements..."
              className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-cyan-500"
            />

            <button
              type="submit"
              className="flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 py-5 text-lg font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-300"
            >

              Send Message

              <ArrowRight className="ml-3 h-5 w-5" />

            </button>

          </form>

        </div>

      </div>

    </div>

  </div>

</section>

{/* ================= OFFICE LOCATIONS ================= */}

<section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-28">

  <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-cyan-200/20 blur-[140px]" />

  <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-blue-300/20 blur-[150px]" />

  <div className="container mx-auto max-w-7xl px-6">

    <div className="mx-auto max-w-3xl text-center">

      <span className="rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">

        Our Presence

      </span>

      <h2 className="mt-6 text-5xl font-black text-slate-900">

        Visit Our Offices

      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">

        Meet our experts, schedule in-person consultations, or connect with
        the nearest KALNET office across India.

      </p>

    </div>

    <div className="mt-20 grid gap-8 lg:grid-cols-3">

      {offices.map((office) => (

        <div
          key={office.city}
          className="group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_90px_rgba(6,182,212,.18)]"
        >

          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyan-100 blur-3xl opacity-60" />

          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600">

            <Building2 className="h-8 w-8 text-white" />

          </div>

          <h3 className="mt-8 text-3xl font-black text-slate-900">

            {office.city}

          </h3>

          <div className="mt-8 space-y-5">

            <div className="flex gap-3">

              <MapPin className="mt-1 h-5 w-5 text-cyan-600" />

              <span className="leading-7 text-slate-600">

                {office.address}

              </span>

            </div>

            <div className="flex gap-3">

              <Phone className="mt-1 h-5 w-5 text-cyan-600" />

              <span className="text-slate-700">

                {office.phone}

              </span>

            </div>

            <div className="flex gap-3">

              <Mail className="mt-1 h-5 w-5 text-cyan-600" />

              <span className="text-slate-700">

                {office.email}

              </span>

            </div>

          </div>

          <button className="mt-10 flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white transition hover:scale-105">

            Get Directions

            <ArrowRight className="h-5 w-5" />

          </button>

        </div>

      ))}

    </div>

  </div>

</section>

{/* ================= GOOGLE MAP ================= */}

<section className="pb-28">

  <div className="container mx-auto max-w-7xl px-6">

    <div className="overflow-hidden rounded-[36px] border border-slate-200 shadow-xl">

      <iframe
        src="https://www.google.com/maps?q=Pune&output=embed"
        className="h-[500px] w-full"
        loading="lazy"
      />

    </div>

  </div>

</section>

{/* ================= HOW WE WORK ================= */}

<section className="relative overflow-hidden py-28">

  <div className="container mx-auto max-w-7xl px-6">

    <div className="mx-auto max-w-3xl text-center">

      <span className="rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">

        Our Process

      </span>

      <h2 className="mt-6 text-5xl font-black text-slate-900">

        From Inquiry To Implementation

      </h2>

      <p className="mt-6 text-lg text-slate-600">

        Our experts guide you through every stage to ensure a smooth
        onboarding experience.

      </p>

    </div>

    <div className="relative mt-24 grid gap-10 md:grid-cols-4">

      <div className="absolute left-0 right-0 top-10 hidden h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 md:block" />

      {timeline.map((item) => (

        <div
          key={item.step}
          className="relative text-center"
        >

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-3xl font-black text-white shadow-xl">

            {item.step}

          </div>

          <h3 className="mt-8 text-2xl font-bold text-slate-900">

            {item.title}

          </h3>

          <p className="mt-3 text-slate-600 leading-7">

            Our dedicated implementation team works closely with your
            institution to ensure a seamless digital transformation.

          </p>

        </div>

      ))}

    </div>

  </div>

</section>

{/* ================= FAQ ================= */}

<section className="relative overflow-hidden bg-slate-50 py-28">

  <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-200/20 blur-[150px]" />

  <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-200/20 blur-[150px]" />

  <div className="container mx-auto max-w-7xl px-6">

    <div className="mx-auto max-w-3xl text-center">

      <span className="rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">

        Frequently Asked Questions

      </span>

      <h2 className="mt-6 text-5xl font-black text-slate-900">

        Everything You Need To Know

      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">

        Find answers to the most common questions about KALNET ERP,
        implementation and support.

      </p>

    </div>

    <div className="mx-auto mt-20 max-w-5xl space-y-6">

      {faqs.map((faq) => (

        <div
          key={faq.question}
          className="group rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_20px_60px_rgba(6,182,212,.15)]"
        >

          <div className="flex items-start justify-between gap-5">

            <div>

              <h3 className="text-2xl font-bold text-slate-900">

                {faq.question}

              </h3>

              <p className="mt-4 leading-8 text-slate-600">

                {faq.answer}

              </p>

            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-100 transition group-hover:rotate-45">

              <ArrowRight className="h-5 w-5 text-cyan-600" />

            </div>

          </div>

        </div>

      ))}

    </div>

  </div>

</section>

{/* ================= WHY KALNET ================= */}

<section className="py-28">

  <div className="container mx-auto max-w-7xl px-6">

    <div className="mx-auto max-w-3xl text-center">

      <span className="rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">

        Why Choose KALNET

      </span>

      <h2 className="mt-6 text-5xl font-black text-slate-900">

        Trusted By Educational Institutions

      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">

        We help institutions simplify operations, improve communication,
        automate administration and deliver better educational experiences.

      </p>

    </div>

    <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

      {trustItems.map((item) => (

        <div
          key={item.title}
          className="group relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_80px_rgba(6,182,212,.16)]"
        >

          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-100 blur-3xl opacity-60" />

          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600">

            <item.icon className="h-8 w-8 text-white" />

          </div>

          <h3 className="mt-8 text-2xl font-bold text-slate-900">

            {item.title}

          </h3>

          <p className="mt-4 leading-8 text-slate-600">

            Delivering secure, scalable and intelligent ERP solutions
            designed specifically for educational institutions.

          </p>

        </div>

      ))}

    </div>

    {/* Bottom Stats */}

    <div className="mt-24 rounded-[40px] bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 p-12 text-white">

      <div className="grid gap-10 text-center md:grid-cols-4">

        <div>

          <h2 className="text-5xl font-black">

            1200+

          </h2>

          <p className="mt-2 text-cyan-100">

            Institutions

          </p>

        </div>

        <div>

          <h2 className="text-5xl font-black">

            1.2M+

          </h2>

          <p className="mt-2 text-cyan-100">

            Students

          </p>

        </div>

        <div>

          <h2 className="text-5xl font-black">

            250+

          </h2>

          <p className="mt-2 text-cyan-100">

            Partners

          </p>

        </div>

        <div>

          <h2 className="text-5xl font-black">

            99.9%

          </h2>

          <p className="mt-2 text-cyan-100">

            Customer Satisfaction

          </p>

        </div>

      </div>

    </div>

  </div>

</section>

{/* ================= FINAL CTA ================= */}

<section className="relative overflow-hidden py-32">

  {/* Background Glow */}

  <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-[180px]" />

  <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-[150px]" />

  <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-400/20 blur-[180px]" />

  <div className="container relative mx-auto max-w-6xl px-6">

    <div className="overflow-hidden rounded-[48px] bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900 p-16 shadow-[0_40px_120px_rgba(15,23,42,.25)]">

      {/* Decorative Circles */}

      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative text-center">

        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-6 py-2 text-sm font-semibold text-cyan-300">

          <Sparkles className="h-4 w-4" />

          Let's Build Something Amazing

        </span>

        <h2 className="mt-8 text-5xl font-black leading-tight text-white md:text-6xl">

          Ready To Transform

          <br />

          Your Institution?

        </h2>

        <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-300">

          Join thousands of schools, colleges and universities that trust
          KALNET to simplify operations, improve communication and
          accelerate digital transformation.

        </p>

        {/* Buttons */}

        <div className="mt-14 flex flex-wrap justify-center gap-5">

          <Link
            href="/demo"
            className="group inline-flex items-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-9 py-5 text-lg font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30"
          >
            Schedule Free Demo

            <ArrowRight className="ml-3 h-5 w-5 transition group-hover:translate-x-1" />

          </Link>

          <Link
            href="/pricing"
            className="rounded-2xl border border-white/20 bg-white/10 px-9 py-5 text-lg font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white hover:text-slate-900"
          >
            Explore Pricing
          </Link>

        </div>

        {/* Bottom Info */}

        <div className="mt-14 flex flex-wrap justify-center gap-10 text-sm text-slate-300">

          <div className="flex items-center gap-2">

            <CheckCircle2 className="h-5 w-5 text-emerald-400" />

            Free Product Demo

          </div>

          <div className="flex items-center gap-2">

            <CheckCircle2 className="h-5 w-5 text-emerald-400" />

            No Setup Charges

          </div>

          <div className="flex items-center gap-2">

            <CheckCircle2 className="h-5 w-5 text-emerald-400" />

            24×7 Expert Support

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

</main>
  );
}