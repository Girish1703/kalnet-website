"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";

const links = [
  {
    href: "/solutions",
    label: "Solutions",
    dropdown: true,
  },
  {
    href: "/industries",
    label: "Industries",
    dropdown: false,
  },
  {
    href: "/resources",
    label: "Resources",
    dropdown: true,
  },

  // Original Links
  {
    href: "/product",
    label: "Product",
    dropdown: false,
  },
  {
    href: "/pricing",
    label: "Pricing",
    dropdown: false,
  },
  {
    href: "/about",
    label: "About",
    dropdown: false,
  },

  // New Links
  {
    href: "/contact",
    label: "Contact",
    dropdown: false,
  },
  {
    href: "/partners",
    label: "Partners",
    dropdown: false,
  },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const openDropdown = (name: string) => {
    setActiveDropdown(name);
  };

const closeDropdown = () => {
  setTimeout(() => {
    setActiveDropdown(null);
  }, 180);
};

  return (
    <>
      <header className="fixed inset-x-0 top-6 z-50 flex justify-center px-4">
        <nav className="w-full max-w-7xl rounded-full border border-slate-200/70 bg-white/95 backdrop-blur-xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] transition-all duration-300">

          <div className="flex h-[74px] items-center justify-between px-8 lg:px-10">

            {/* Logo */}
            <Logo />

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">

  {links.map((link) => (

    <div
      key={link.href}
      className="relative"
      onMouseEnter={() => setActiveDropdown(link.label)}
      onMouseLeave={() => setActiveDropdown(null)}
    >

      {link.dropdown ? (

        <button
          className={`group relative flex items-center gap-1 text-[14px] font-medium transition-all duration-300 ${
            pathname === link.href
              ? "text-slate-900"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {link.label}

          <ChevronDown
            className={`h-4 w-4 transition duration-300 ${
              activeDropdown === link.label
                ? "rotate-180"
                : ""
            }`}
          />

          <span
            className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-cyan-500 transition-all duration-300 ${
              pathname === link.href
                ? "w-full"
                : "w-0 group-hover:w-full"
            }`}
          />
        </button>

      ) : (

        <Link
          href={link.href}
          className={`group relative flex items-center gap-1 text-[14px] font-medium transition-all duration-300 ${
            pathname === link.href
              ? "text-slate-900"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {link.label}

          <span
            className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-cyan-500 transition-all duration-300 ${
              pathname === link.href
                ? "w-full"
                : "w-0 group-hover:w-full"
            }`}
          />
        </Link>

      )}


      {/* Solutions Dropdown */}
{/* ================= SOLUTIONS DROPDOWN ================= */}

{link.label === "Solutions" && (
  <div
    className="absolute left-1/2 top-full z-50 pt-3"
    style={{ transform: "translateX(-28%)" }}
    onMouseEnter={() => openDropdown("Solutions")}
    onMouseLeave={closeDropdown}
  >
    {activeDropdown === "Solutions" && (

      <div className="w-[380px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.12)] animate-in fade-in zoom-in-95 duration-200">

        {/* Header */}

        <div className="bg-gradient-to-r from-cyan-50 to-white px-5 py-4">

          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-cyan-600">
            SOLUTIONS
          </p>

          <h3 className="mt-1 text-lg font-bold text-slate-900">
            Everything Your Institution Needs
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Complete ERP modules for schools and colleges.
          </p>

        </div>

        {/* Menu */}

        <div className="p-2">

          <Link
            href="/solutions#student-management"
            scroll={true}
            onClick={closeDropdown}
            className="flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-cyan-50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100">
              🎓
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Student Management
              </h4>

              <p className="text-xs text-slate-500">
                Admissions & Attendance
              </p>
            </div>
          </Link>

          <Link
            href="/solutions#staff-management"
            scroll={true}
            onClick={closeDropdown}
            className="mt-1 flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-indigo-50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100">
              👨‍🏫
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Staff Management
              </h4>

              <p className="text-xs text-slate-500">
                Teachers, HR & Payroll
              </p>
            </div>
          </Link>

          <Link
            href="/solutions#fee-management"
            scroll={true}
            onClick={closeDropdown}
            className="mt-1 flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-emerald-50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
              💳
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Fee Management
              </h4>

              <p className="text-xs text-slate-500">
                Online Payments
              </p>
            </div>
          </Link>

          <Link
            href="/solutions#examination-system"
            scroll={true}
            onClick={closeDropdown}
            className="mt-1 flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-orange-50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100">
              📚
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Examination System
              </h4>

              <p className="text-xs text-slate-500">
                Marks & Report Cards
              </p>
            </div>
          </Link>

          <Link
            href="/solutions#communication"
            scroll={true}
            onClick={closeDropdown}
            className="mt-1 flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-pink-50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100">
              📢
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Communication
              </h4>

              <p className="text-xs text-slate-500">
                SMS, Email & WhatsApp
              </p>
            </div>
          </Link>

          <Link
            href="/solutions#analytics-dashboard"
            scroll={true}
            onClick={closeDropdown}
            className="mt-1 flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-violet-50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100">
              📊
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Analytics Dashboard
              </h4>

              <p className="text-xs text-slate-500">
                Reports & AI Insights
              </p>
            </div>
          </Link>

        </div>

        {/* Footer */}

        <div className="border-t border-slate-100 bg-slate-50 p-3">

          <Link
            href="/solutions"
            onClick={closeDropdown}
            className="block rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-2.5 text-center text-sm font-semibold text-white transition hover:scale-[1.02]"
          >
            View All Solutions →
          </Link>

        </div>

      </div>

    )}
  </div>
)}

      {/* Resources Dropdown */}
{/* Resources Dropdown */}
{link.label === "Resources" && (
  <div
    className="absolute left-1/2 top-full z-50"
    style={{ transform: "translateX(-30%)" }}
    onMouseEnter={() => openDropdown("Resources")}
    onMouseLeave={closeDropdown}
  >
    {activeDropdown === "Resources" && (
      <div className="w-[320px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.12)] animate-in fade-in zoom-in-95 duration-200">

        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-50 to-white px-5 py-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-cyan-600">
            Resources
          </p>

          <h3 className="mt-1 text-lg font-bold text-slate-900">
            Learn & Explore
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Guides, blogs, downloads & case studies.
          </p>
        </div>

        {/* Menu */}
        <div className="p-2">

          <Link
            href="/resources#blog"
            onClick={closeDropdown}
            className="flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-cyan-50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100">
              📰
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Blog
              </h4>

              <p className="text-xs text-slate-500">
                News & updates
              </p>
            </div>
          </Link>

          <Link
            href="/resources#documentation"
            onClick={closeDropdown}
            className="mt-1 flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-indigo-50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100">
              📘
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Documentation
              </h4>

              <p className="text-xs text-slate-500">
                Developer guides
              </p>
            </div>
          </Link>

          <Link
            href="/resources#case-studies"
            onClick={closeDropdown}
            className="mt-1 flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-emerald-50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
              🎓
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Case Studies
              </h4>

              <p className="text-xs text-slate-500">
                Customer stories
              </p>
            </div>
          </Link>

          <Link
            href="/resources#downloads"
            onClick={closeDropdown}
            className="mt-1 flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-orange-50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100">
              📥
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Downloads
              </h4>

              <p className="text-xs text-slate-500">
                PDFs & brochures
              </p>
            </div>
          </Link>

        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 bg-slate-50 p-3">
          <Link
            href="/resources"
            onClick={closeDropdown}
            className="block rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-2.5 text-center text-sm font-semibold text-white transition hover:scale-[1.02]"
          >
            Explore Resources →
          </Link>
        </div>

      </div>
    )}
  </div>
)}

    </div>

  ))}

</div>

            {/* CTA */}
            <div className="hidden lg:block">
              <Button
                asChild
                className="group h-11 rounded-full bg-gradient-to-r from-cyan-500 to-sky-500 px-7 text-sm font-semibold text-white shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link
                  href="/demo"
                  className="flex items-center gap-2"
                >
                  Book a Demo

                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            {/* Mobile Button */}
            <button
              onClick={() => setOpen(!open)}
              className="rounded-lg p-2 transition hover:bg-slate-100 lg:hidden"
            >
              {open ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>

          </div>

          {/* Mobile Menu */}

          {open && (
            <div className="border-t border-slate-200 bg-white lg:hidden">

              <div className="space-y-2 p-5">

                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                      pathname === link.href
                        ? "bg-cyan-50 text-cyan-600"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <span>{link.label}</span>

                    {link.dropdown && (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Link>
                ))}

                <Button
                  asChild
                  className="mt-4 h-11 w-full rounded-full bg-gradient-to-r from-cyan-500 to-sky-500 text-white"
                >
                  <Link
                    href="/demo"
                    onClick={() => setOpen(false)}
                  >
                    Book a Demo
                  </Link>
                </Button>

              </div>

            </div>
          )}

        </nav>
      </header>

      {/* Spacer */}
      <div className="h-28" />
    </>
  );
};