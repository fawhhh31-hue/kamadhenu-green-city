import React from "react";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { JOURNAL_ARTICLES } from "@/data/properties";

export default function JournalPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E6] text-[#292720]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-sans tracking-[0.2em] text-[#495744] uppercase mb-3">
            The Kamadhenu Monograph
          </p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#292720] font-normal">
            Architecture, Landscape &amp; Slow Living
          </h1>
          <p className="mt-4 font-serif italic text-2xl text-[#495744]">
            Essays on natural materials, biophilic courtyards, and enduring
            residential craft.
          </p>
        </div>

        <Divider withLeaf className="mb-14" />

        <div className="space-y-16">
          {JOURNAL_ARTICLES.map((article, idx) => (
            <article
              key={article.slug}
              id={article.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-[#E6DCCB]/50 border border-[#D8C7AC] p-6 sm:p-8"
            >
              <div
                className={`lg:col-span-6 relative aspect-[16/10] rounded-xl overflow-hidden ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-3">
                  <Badge tone="terracotta">{article.category}</Badge>
                  <span className="text-xs font-sans text-[#495744]">
                    {article.date} &middot; {article.readTime}
                  </span>
                </div>
                <h2 className="font-display text-3xl text-[#292720] leading-snug">
                  {article.title}
                </h2>
                <p className="text-base text-[#292720]/80 leading-relaxed">
                  {article.excerpt}
                </p>
                <p className="font-serif italic text-lg text-[#34483B]">
                  When architecture honors its topography, every window becomes a
                  living botanical study.
                </p>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
