import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PicovaMark } from "@/components/brand/PicovaMark";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#050B1C] px-5 pt-28">
      <div className="max-w-lg text-center">
        <div className="mx-auto mb-6 inline-flex rounded-3xl border border-white/10 bg-[#08142B] p-5">
          <PicovaMark size={48} />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
          This route drifted off orbit.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
          The page you are looking for doesn&apos;t exist or has been moved.
          Head back to Picova Tech to explore our work and services.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#050B1C] transition-colors hover:bg-cyan"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
}
