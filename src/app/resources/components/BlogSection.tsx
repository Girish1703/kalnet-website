import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

const blogs = [
  {
    title: "Digital Transformation in Schools",
    category: "Technology",
    date: "June 2026",
    readTime: "5 min read",
    description:
      "Discover how modern ERP platforms are transforming school administration, admissions, attendance and communication.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800",
  },
  {
    title: "Why Every College Needs Smart ERP",
    category: "Education",
    date: "June 2026",
    readTime: "6 min read",
    description:
      "Learn how colleges improve efficiency with digital workflows, online fee collection and centralized academic management.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800",
  },
  {
    title: "Artificial Intelligence in Education",
    category: "AI",
    date: "May 2026",
    readTime: "7 min read",
    description:
      "Explore how AI-powered analytics, automation and personalized learning are shaping the future of education.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
  },
];

export default function BlogSection() {
  return (
    <section
      id="blog"
      className="bg-gradient-to-b from-slate-50 to-white py-28 scroll-mt-28"
    >
      <div className="container mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">
            BLOG
          </span>

          <h2 className="mt-6 text-5xl font-black text-slate-900">
            Latest Insights & Articles
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Read expert articles, educational trends, AI innovations,
            product updates and best practices for schools, colleges
            and universities.
          </p>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {blogs.map((blog) => (
            <article
              key={blog.title}
              className="group overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >

              <div className="overflow-hidden">

                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-110"
                />

              </div>

              <div className="p-8">

                <span className="rounded-full bg-cyan-50 px-4 py-1 text-xs font-semibold text-cyan-700">
                  {blog.category}
                </span>

                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  {blog.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {blog.description}
                </p>

                <div className="mt-6 flex items-center gap-5 text-sm text-slate-500">

                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {blog.date}
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {blog.readTime}
                  </div>

                </div>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center font-semibold text-cyan-600 transition group-hover:gap-3"
                >
                  Read Article

                  <ArrowRight className="ml-2 h-4 w-4" />

                </Link>

              </div>

            </article>
          ))}

        </div>

        <div className="mt-16 text-center">

          <Link
            href="/resources"
            className="inline-flex items-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:scale-105"
          >
            View All Articles

            <ArrowRight className="ml-3 h-5 w-5" />

          </Link>

        </div>

      </div>
    </section>
  );
}