import type { Metadata } from "next";
import "./globals.css";

import { Providers } from "@/components/providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Cursor from "@/components/Cursor";

export const metadata: Metadata = {
  title: "KALNET — The Digital Backbone for Schools and Colleges",
  description:
    "School management software built for Indian principals. Unified approvals, student portal, and admin dashboard. Book a free 30-minute demo.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased font-inter">
        <Providers>

          {/* Custom Cursor */}
          <Cursor />

          <div className="flex min-h-screen flex-col">

            {/* Navbar */}
            <Navbar />

            {/* Page Content */}
            <main className="flex-1">
              {children}
            </main>

            {/* Footer */}
            <Footer />

          </div>

        </Providers>
      </body>
    </html>
  );
}