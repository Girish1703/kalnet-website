import Link from "next/link";
import {
  Mail,
  Instagram,
  Linkedin,
  Twitter,
  Globe,
} from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#07090F] text-white">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />
        <div className="absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-[180px]" />
      </div>

      <div className="relative container mx-auto px-6 pt-20 pb-10">
        {/* Top Section */}
        <div className="grid gap-16 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          {/* Left */}
          <div>
            <h2 className="text-5xl font-black tracking-tight">
              KALNET
            </h2>

            <p className="mt-6 max-w-md text-[16px] leading-8 text-slate-400">
              Next-generation AI-powered Software platform serving
              schools, colleges and institutions with comprehensive
              management solutions.
            </p>

            {/* Social */}
            <div className="mt-8 flex gap-4">
              {[
                <Twitter key={1} size={18} />,
                <Linkedin key={2} size={18} />,
                <Instagram key={3} size={18} />,
                <Globe key={4} size={18} />,
              ].map((icon, index) => (
                <button
                  key={index}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-500/20"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-400" />
              <h4 className="text-sm font-bold uppercase tracking-widest">
                Company
              </h4>
            </div>

            <ul className="space-y-5 text-slate-400">
              <li>
                <Link
                  href="/about"
                  className="transition hover:text-cyan-400"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/partners"
                  className="transition hover:text-cyan-400"
                >
                  Partners
                </Link>
              </li>

              <li>
                <Link
                  href="/careers"
                  className="transition hover:text-cyan-400"
                >
                  Careers
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-cyan-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-violet-400" />
              <h4 className="text-sm font-bold uppercase tracking-widest">
                Resources
              </h4>
            </div>

            <ul className="space-y-5 text-slate-400">
              <li>
                <Link
                  href="/industries"
                  className="transition hover:text-cyan-400"
                >
                  All Industries
                </Link>
              </li>

              <li>
                <Link
                  href="/demo"
                  className="transition hover:text-cyan-400"
                >
                  Request Demo
                </Link>
              </li>

              <li>
                <Link
                  href="/blogs"
                  className="transition hover:text-cyan-400"
                >
                  Blogs
                </Link>
              </li>

              <li>
                <Link
                  href="/privacy"
                  className="transition hover:text-cyan-400"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  href="/terms"
                  className="transition hover:text-cyan-400"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-blue-400" />
              <h4 className="text-sm font-bold uppercase tracking-widest">
                Contact
              </h4>
            </div>

            <div className="flex items-start gap-3 text-slate-400">
              <Mail
                size={18}
                className="mt-1 text-cyan-400"
              />

              <a
                href="mailto:hello@kalnet.co"
                className="transition hover:text-cyan-400"
              >
                hello@kalnet.co
              </a>
            </div>
          </div>
        </div>

        {/* Huge Watermark */}
        <div className="pointer-events-none select-none text-center">
          <h1 className="mt-24 text-[170px] font-black leading-none tracking-tight text-white/[0.05] xl:text-[260px]">
            KALNET
          </h1>
        </div>

        {/* Bottom */}
        <div className="mt-6 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-6 text-sm text-slate-500 md:flex-row">
            <p>
              © {new Date().getFullYear()} KALNET Pvt. Ltd.
              All rights reserved.
            </p>

            <div className="flex gap-8">
              <Link
                href="/privacy"
                className="hover:text-cyan-400"
              >
                Privacy
              </Link>

              <Link
                href="/terms"
                className="hover:text-cyan-400"
              >
                Terms
              </Link>

              <Link
                href="/sitemap"
                className="hover:text-cyan-400"
              >
                Sitemap
              </Link>
            </div>

            <p>
              Made with{" "}
              <span className="text-red-500">♥</span> in India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};