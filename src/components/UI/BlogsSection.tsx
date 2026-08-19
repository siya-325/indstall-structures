"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import MotionWrapper from "@/components/motion/MotionWrapper";
import { blogCategories, blogPosts } from "@/data/blogsData";

export default function BlogsSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "all" ||
        post.category.toLowerCase() === activeCategory.toLowerCase();

      const matchesSearch =
        searchQuery.trim() === "" ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section className="w-full bg-[#F7F7F5] text-[#292C2D] flex flex-col items-center px-6 sm:px-8 laptop:px-12 py-16 sm:py-24">
      <MotionWrapper className="max-w-8xl w-full space-y-12 sm:space-y-16" direction="up">
        {/* 1. HERO & SEARCH HEADER BLOCK (INSPIRED BY USER REFERENCE DESIGN) */}
        <div className="text-center space-y-6 sm:space-y-8 max-w-4xl mx-auto">
          {/* Eyebrow Badge Pill */}
          <div className="inline-flex items-center space-x-2 font-mono text-xs uppercase tracking-widest text-[#292C2D] bg-[#292C2D]/5 px-4 py-1.5 rounded-full border border-[#292C2D]/10 font-semibold">
            <svg
              className="w-3.5 h-3.5 text-[#292C2D]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            <span>INDSTAAL INDUSTRIAL KNOWLEDGE</span>
          </div>

          {/* Headline Title */}
          <h1 className="text-3xl sm:text-4xl laptop:text-5xl desktop:text-6xl font-light text-[#292C2D] tracking-tight leading-tight font-sans">
            Steel Engineering & Construction Insights
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg laptop:text-xl font-light text-[#414141] max-w-2xl mx-auto leading-relaxed font-sans">
            Expert technical guides, PEB design comparisons, and structural steel insights from INDSTAAL&apos;s engineering team.
          </p>

          {/* Interactive Search Input Bar */}
          <div className="relative max-w-xl mx-auto pt-2 flex items-center">
            <div className="absolute left-4 z-10 flex items-center justify-center text-[#414141]/60 pointer-events-none">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, guides, and engineering topics..."
              className="w-full bg-white border border-[#292C2D]/20 rounded-full pl-12 pr-12 py-3.5 text-sm sm:text-base font-sans text-[#292C2D] shadow-xs focus:outline-none focus:border-[#292C2D] focus:ring-1 focus:ring-[#292C2D] transition-all placeholder:text-[#414141]/50 leading-normal"
            />

            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 text-[#414141]/60 hover:text-[#292C2D] text-xs font-mono"
              >
                CLEAR
              </button>
            )}
          </div>

          {/* Centered Category Filter Pills */}
          <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 pt-2">
            {blogCategories.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-mono tracking-wider uppercase font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#292C2D] text-white shadow-xs"
                      : "bg-white text-[#414141] hover:bg-[#292C2D]/10 hover:text-[#292C2D] border border-[#292C2D]/10"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. BLOG POST CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 laptop:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="motion-item-target bg-white border border-[#292C2D]/12 rounded-xl overflow-hidden shadow-xs hover:border-[#292C2D]/35 hover:-translate-y-1 transition-all duration-300 flex flex-col group"
            >
              {/* Image Viewport */}
              <div className="relative aspect-[16/10] w-full bg-[#292C2D]/5 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />

                {/* Category Badge */}
                <div className="absolute top-3 left-3 bg-[#292C2D]/85 backdrop-blur-md text-white font-mono text-[0.65rem] uppercase tracking-widest px-2.5 py-1 rounded-md font-medium border border-white/10">
                  {post.category}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  {/* Meta Details: Date & Read Time */}
                  <div className="flex items-center space-x-3 font-mono text-xs text-[#414141]/70">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  {/* Title */}
                  <h2 className="font-sans text-xl font-light text-[#292C2D] tracking-tight leading-snug group-hover:text-[#000000] transition-colors">
                    <Link href={`/blog/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h2>

                  {/* Excerpt */}
                  <p className="font-sans text-sm font-light text-[#414141] leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                {/* Footer Action Link */}
                <div className="pt-3 border-t border-[#292C2D]/10 flex items-center justify-between text-xs font-mono text-[#292C2D]">
                  <span className="font-medium text-[#414141]">{post.author}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center space-x-1.5 font-semibold group-hover:translate-x-1 transition-transform duration-200"
                  >
                    <span>READ ARTICLE</span>
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Empty Search Fallback */}
        {filteredPosts.length === 0 && (
          <div className="py-20 text-center space-y-4">
            <p className="text-lg font-light text-[#414141]">
              No articles match your search query or category filter.
            </p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="px-6 py-2.5 bg-[#292C2D] text-white font-mono text-xs uppercase tracking-wider rounded-lg"
            >
              CLEAR ALL FILTERS
            </button>
          </div>
        )}
      </MotionWrapper>
    </section>
  );
}
