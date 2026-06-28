import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Download,
  Video,
  HelpCircle,
  Newspaper,
  Briefcase,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function ResourcesPage() {
  const resources = [
    {
      icon: BookOpen,
      title: "Documentation",
      desc: "Complete product documentation, setup guides and integrations.",
      href:"/resources#documentation",
    },
    {
      icon: Newspaper,
      title: "Blog",
      desc: "Latest educational technology insights and company updates.",
      href: "/resources#blogsection",
    },
    {
      icon: Briefcase,
      title: "Case Studies",
      desc: "Discover how institutions are transforming with KALNET.",
      href:"/resources#case-studies",
    },
    {
      icon: Download,
      title: "Downloads",
      desc: "Brochures, presentations, datasheets and product PDFs.",
      href:"/resources#downloads",
    },
    {
      icon: Video,
      title: "Webinars",
      desc: "Watch product demos, webinars and onboarding videos.",
      href: "/webinars",
    },
    {
      icon: HelpCircle,
      title: "Help Center",
      desc: "Frequently asked questions and customer support.",
      href: "/contact",
    },
  ];

  return (
    <>
      {/* Hero */}

      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 py-28">

        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-[120px]" />

        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="container relative">

          <div className="mx-auto max-w-4xl text-center">

            <span className="rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">
              Resource Center
            </span>

            <h1 className="mt-8 text-5xl font-black text-slate-900 md:text-7xl">
              Everything You Need
              <br />
              to Succeed with
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                {" "}KALNET
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-600">
              Documentation, guides, case studies, webinars,
              downloads and support resources designed to help
              institutions get the most from KALNET.
            </p>

            <div className="mt-10 flex justify-center gap-5">

              <Button asChild size="lg">
                <Link href="/demo">
                  Book Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>

              <Button variant="outline" asChild size="lg">
                <Link href="/contact">
                  Contact Sales
                </Link>
              </Button>

            </div>

          </div>

        </div>

      </section>

      {/* Resource Cards */}

      <section className="bg-white py-24">

        <div className="container">

          <div className="mx-auto max-w-2xl text-center">

            <h2 className="text-4xl font-black">
              Explore Resources
            </h2>

            <p className="mt-4 text-slate-600">
              Learn, deploy and grow your institution faster.
            </p>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {resources.map((item) => (

              <Link
                href={item.href}
                key={item.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:border-cyan-200 hover:shadow-xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 transition group-hover:bg-cyan-600 group-hover:text-white">

                  <item.icon className="h-8 w-8" />

                </div>

                <h3 className="mt-6 text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.desc}
                </p>

                <div className="mt-8 flex items-center font-semibold text-cyan-600">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>

{/* Blog Section*/}
      <section
  id="blog"
  className="bg-slate-50 py-24 scroll-mt-28"
>
  <div className="container">

    <div className="max-w-3xl">

      <span className="rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700">
        BLOG
      </span>

      <h2 className="mt-6 text-5xl font-black">
        Latest Insights & Articles
      </h2>

      <p className="mt-6 text-lg text-slate-600">
        Stay updated with educational technology trends,
        AI innovations, digital transformation stories,
        and product updates from KALNET.
      </p>

    </div>

    <div className="mt-16 grid gap-8 lg:grid-cols-3">

      {[
        "Digital Transformation in Schools",
        "How AI is Changing Education",
        "Top ERP Features Every School Needs"
      ].map((blog) => (

        <div
          key={blog}
          className="rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
        >

          <BookOpen className="h-10 w-10 text-cyan-600" />

          <h3 className="mt-6 text-2xl font-bold">
            {blog}
          </h3>

          <p className="mt-4 text-slate-600">
            Read expert articles about school management,
            automation and educational innovation.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex items-center font-semibold text-cyan-600"
          >
            Read Article
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>

        </div>

      ))}

    </div>

  </div>
</section>

{/* Documentation Section*/}

<section
  id="documentation"
  className="py-24 scroll-mt-28"
>
  <div className="container">

    <div className="max-w-3xl">

      <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
        DOCUMENTATION
      </span>

      <h2 className="mt-6 text-5xl font-black">
        Developer & Product Documentation
      </h2>

      <p className="mt-6 text-lg text-slate-600">
        Setup guides, API documentation,
        onboarding manuals and integration tutorials.
      </p>

    </div>

    <div className="mt-16 grid gap-6 md:grid-cols-2">

      {[
        "Getting Started",
        "Installation Guide",
        "API Reference",
        "System Requirements"
      ].map((item) => (

        <div
          key={item}
          className="rounded-2xl border bg-white p-8 shadow-sm hover:border-cyan-300 hover:shadow-lg"
        >

          <FileText className="h-10 w-10 text-cyan-600" />

          <h3 className="mt-5 text-2xl font-bold">
            {item}
          </h3>

          <p className="mt-3 text-slate-600">
            Complete documentation to deploy and configure KALNET.
          </p>

        </div>

      ))}

    </div>

  </div>
</section>

{/* Case Studies Section */}

<section
  id="case-studies"
  className="bg-slate-50 py-24 scroll-mt-28"
>
  <div className="container">

    <div className="max-w-3xl">

      <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
        CASE STUDIES
      </span>

      <h2 className="mt-6 text-5xl font-black">
        Success Stories
      </h2>

      <p className="mt-6 text-lg text-slate-600">
        Discover how schools and universities
        improved operations using KALNET ERP.
      </p>

    </div>

    <div className="mt-16 grid gap-8 lg:grid-cols-3">

      {[
        "School ERP Implementation",
        "University Digital Transformation",
        "College Automation"
      ].map((study) => (

        <div
          key={study}
          className="rounded-3xl bg-white p-8 shadow-lg"
        >

          <Briefcase className="h-10 w-10 text-cyan-600" />

          <h3 className="mt-5 text-2xl font-bold">
            {study}
          </h3>

          <p className="mt-4 text-slate-600">
            Learn how institutions reduced manual work,
            increased efficiency and improved student experience.
          </p>

        </div>

      ))}

    </div>

  </div>
</section>

{/* Download Section*/}

<section
  id="downloads"
  className="py-24 scroll-mt-28"
>
  <div className="container">

    <div className="max-w-3xl">

      <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
        DOWNLOADS
      </span>

      <h2 className="mt-6 text-5xl font-black">
        Download Resources
      </h2>

      <p className="mt-6 text-lg text-slate-600">
        Product brochures, company profile,
        implementation guides and presentation decks.
      </p>

    </div>

    <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

      {[
        "Product Brochure",
        "Company Profile",
        "Implementation Guide",
        "Pricing PDF"
      ].map((file) => (

        <div
          key={file}
          className="rounded-2xl border bg-white p-8 text-center shadow-sm hover:border-cyan-300 hover:shadow-lg"
        >

          <Download className="mx-auto h-12 w-12 text-cyan-600" />

          <h3 className="mt-5 text-xl font-bold">
            {file}
          </h3>

          <Button className="mt-6 w-full">
            Download
          </Button>

        </div>

      ))}

    </div>

  </div>
</section>

      {/* CTA */}

      <section className="bg-slate-950 py-28 text-white">

        <div className="container text-center">

          <h2 className="text-5xl font-black">
            Need More Help?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            Our education technology experts are ready to help you
            deploy KALNET successfully.
          </p>

          <Button
            asChild
            size="lg"
            className="mt-10"
          >
            <Link href="/book-demo">
              Talk to an Expert
            </Link>
          </Button>

        </div>

      </section>
    </>
  );
}