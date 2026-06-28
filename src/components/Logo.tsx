import Link from "next/link";

interface LogoProps {
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="KALNET"
      className={`group flex items-center gap-3 ${className}`}
    >
      {/* Logo Icon */}
      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 via-sky-500 to-blue-600 shadow-lg shadow-cyan-500/20 transition-all duration-300 group-hover:scale-105">

        <div className="absolute inset-0 rounded-xl bg-white/10" />

        <span className="relative text-base font-bold tracking-tight text-white">
          K
        </span>
      </div>

      {/* Brand Name */}
      <div className="flex items-center">

        <span className="text-[28px] font-semibold tracking-[-0.04em] text-slate-900 transition-colors duration-300 group-hover:text-cyan-600">
          KALNET
        </span>

      </div>
    </Link>
  );
}