"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageSquarePlus, Send, Star } from "lucide-react";
import { homeFaqs } from "@/data/faq";
import { reviewComposerSchema } from "@/lib/validation";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

export function TestimonialsFaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqCategory, setFaqCategory] = useState<string>("All");
  const faqCategories = ["All", "Web & eCommerce", "Software & Design", "Marketing", "Process"];
  const visibleFaqs =
    faqCategory === "All"
      ? homeFaqs.slice(0, 8)
      : homeFaqs.filter((f) => f.category === faqCategory);
  const [name, setName] = useState("");
  const [project, setProject] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [review, setReview] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [readyMsg, setReadyMsg] = useState<string | null>(null);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setReadyMsg(null);

    const parsed = reviewComposerSchema.safeParse({
      name,
      project,
      rating,
      review,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please complete all fields.");
      return;
    }

    const text = `Hello Picova Tech! Client Review:\nName: ${parsed.data.name}\nProject: ${parsed.data.project}\nRating: ${parsed.data.rating}/5\nReview: ${parsed.data.review}`;
    const url = buildWhatsAppUrl(text);
    setReadyMsg("Your review is formatted and ready to send on WhatsApp for team verification.");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#08142B] py-12 md:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Aligned header row locking form card and first FAQ divider onto exact same baseline */}
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              11 · Client Reviews
            </p>
            <h2 className="mt-4 text-balance font-display text-[clamp(1.85rem,3.2vw,2.7rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              How Was It Working With Us?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              We only publish verified client feedback after approval — no
              placeholder or fabricated quotes. If we&apos;ve collaborated with
              you, share your experience directly via WhatsApp.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="hidden lg:col-span-7 lg:block">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              12 · Frequently Asked
            </p>
            <h2 className="mt-4 text-balance font-display text-[clamp(1.85rem,3.2vw,2.7rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Clear Answers Before We Begin.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Quick answers to the most common questions about starting a
              project, collaboration, and post-launch support.
            </p>
          </Reveal>
        </div>

        <div className="mt-6 grid items-start gap-10 lg:mt-7 lg:grid-cols-12 lg:gap-12">
          {/* Honest Client Review Composer — ZERO fabricated testimonials */}
          <div className="lg:col-span-5">
            <Reveal>
              <form
                onSubmit={handleReviewSubmit}
                className="space-y-4 rounded-[1.75rem] border border-white/[0.09] bg-[#050B1C]/80 p-6 sm:p-7"
                noValidate
              >
                <div className="flex items-center gap-2.5 text-sm font-medium text-ink-soft">
                  <MessageSquarePlus className="h-4 w-4 text-cyan" />
                  <span>Submit a verified client review</span>
                </div>

                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-xs font-medium text-ink-muted"
                  >
                    Your name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#08142B] px-4 py-2.5 text-sm text-white placeholder:text-ink-dim focus:border-cyan focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-project"
                    className="block text-xs font-medium text-ink-muted"
                  >
                    Project
                  </label>
                  <input
                    id="review-project"
                    type="text"
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    placeholder="e.g., Website redesign, Storefront"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#08142B] px-4 py-2.5 text-sm text-white placeholder:text-ink-dim focus:border-cyan focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-ink-muted">
                    Rating
                  </span>
                  <div className="mt-2 flex items-center gap-1.5" role="group" aria-label="Rating out of 5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`${star} star${star > 1 ? "s" : ""}`}
                        aria-pressed={rating === star}
                        className="rounded-lg p-1.5 transition-transform hover:scale-110"
                      >
                        <Star
                          className={cn(
                            "h-5 w-5 transition-colors",
                            star <= rating
                              ? "fill-orange text-orange"
                              : "text-ink-dim"
                          )}
                        />
                      </button>
                    ))}
                    <span className="ml-2 font-mono text-xs text-ink-muted">
                      {rating} / 5
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-text"
                    className="block text-xs font-medium text-ink-muted"
                  >
                    Your review
                  </label>
                  <textarea
                    id="review-text"
                    rows={3}
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Share your honest experience working with Picova Tech..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-white/12 bg-[#08142B] px-4 py-2.5 text-sm text-white placeholder:text-ink-dim focus:border-cyan focus:outline-none"
                  />
                </div>

                {error ? (
                  <p className="text-xs text-[#FF8A8A]" role="alert">
                    {error}
                  </p>
                ) : null}

                {readyMsg ? (
                  <p className="text-xs text-teal" role="status">
                    {readyMsg}
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan/35 bg-cyan/12 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cyan/22"
                >
                  <Send className="h-4 w-4 text-cyan" />
                  <span>Continue on WhatsApp</span>
                </button>
                <p className="text-center text-[0.72rem] text-ink-dim">
                  WhatsApp opens with your review ready to send for approval.
                </p>
              </form>
            </Reveal>
          </div>

          {/* Accessible FAQ Accordion */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="mb-8 lg:hidden">
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
                  12 · Frequently Asked
                </p>
                <h2 className="mt-4 text-balance font-display text-[clamp(1.85rem,3.2vw,2.7rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                  Clear Answers Before We Begin.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  Quick answers to the most common questions about starting a
                  project, collaboration, and post-launch support.
                </p>
              </div>

              <div className="mb-5 flex flex-wrap gap-2">
                {faqCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFaqCategory(cat);
                      setOpenFaq(0);
                    }}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                      faqCategory === cat
                        ? "border-cyan/60 bg-cyan/14 text-white"
                        : "border-white/10 bg-white/[0.025] text-ink-muted hover:text-white"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {visibleFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-cyan"
                      >
                        <span className="font-display text-lg font-semibold text-white sm:text-xl">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-5 w-5 shrink-0 text-cyan transition-transform duration-300",
                            isOpen ? "rotate-180" : "rotate-0"
                          )}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 pr-8 text-sm leading-relaxed text-ink-muted sm:text-base">
                              {faq.answer}
                            </p>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
