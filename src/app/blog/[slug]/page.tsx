import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MotionWrapper from "@/components/motion/MotionWrapper";
import { blogPosts } from "@/data/blogsData";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: `${post.title} | INDSTAAL Industrial Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== slug);

  return (
    <main className="w-full bg-white text-[#292C2D]">
      {/* 1. ARCELORMITTAL EDITORIAL HERO HEADER (MATCHING USER REFERENCE SCREENSHOT) */}
      <section className="w-full bg-[#3b3e3f] text-white pt-28 sm:pt-36 pb-12 sm:pb-16 px-6 sm:px-8 laptop:px-12">
        <MotionWrapper className="max-w-8xl mx-auto w-full" direction="up">
          {/* 2-Column Split (Bottom-Aligned): Left Title, Back Link & Metadata, Right Rounded Image Card */}
          <div className="grid grid-cols-1 laptop:grid-cols-12 gap-8 laptop:gap-12 items-end">
            {/* Left Column: Back Link + Metadata & Title (7 out of 12 columns, Bottom-Aligned) */}
            <div className="laptop:col-span-7 space-y-4 sm:space-y-6">
              {/* Breadcrumb Back Link (Placed inside left column bottom flow) */}
              <div>
                <Link
                  href="/blog"
                  className="inline-flex items-center space-x-2 font-mono text-xs uppercase tracking-widest text-white/75 hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7 7-7" />
                  </svg>
                  <span>Back to Insights</span>
                </Link>
              </div>

              {/* Clean Metadata Line (No Category, No Yellow) */}
              <div className="font-mono text-xs sm:text-sm text-white/70 tracking-widest uppercase flex items-center space-x-3">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>

              {/* Headline Title */}
              <h1 className="text-3xl sm:text-4xl laptop:text-5xl desktop:text-[46px] font-light text-white tracking-tight leading-tight font-sans">
                {post.title}
              </h1>

              {/* Author Tag (No Yellow) */}
              <div className="pt-2 flex items-center space-x-3 font-mono text-xs text-white/70">
                <span className="uppercase tracking-wider font-medium">BY {post.author.toUpperCase()}</span>
                <span>•</span>
                <span>{post.authorRole}</span>
              </div>
            </div>

            {/* Right Column: High-Res Rounded Featured Image Card (5 out of 12 columns) */}
            <div className="laptop:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-white/5 border border-white/10 group">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                priority
              />
            </div>
          </div>
        </MotionWrapper>
      </section>

      {/* 2. ARTICLE BODY CONTENT & RELATED POSTS SIDEBAR SECTION */}
      <section className="w-full bg-white text-[#292C2D] py-16 sm:py-24 px-6 sm:px-8 laptop:px-12">
        <MotionWrapper className="max-w-8xl mx-auto w-full" direction="up">
          <div className="grid grid-cols-1 laptop:grid-cols-12 gap-12 laptop:gap-16 items-start">
            {/* LEFT MAIN COLUMN: ARTICLE CONTENT (8 out of 12 columns) */}
            <div className="laptop:col-span-8 space-y-10 sm:space-y-12">
              {/* Excerpt Callout Block */}
              <div className="text-xl sm:text-2xl font-light text-[#292C2D] leading-relaxed border-l-2 border-[#C99F32] pl-6 py-1 font-sans">
                {post.excerpt}
              </div>

              {/* Detailed Content Sections */}
              <div className="space-y-10 text-base sm:text-lg font-light text-[#414141] leading-relaxed font-sans pt-2">
                {post.sections.map((section, idx) => (
                  <div key={idx} className="space-y-4">
                    {section.heading && (
                      <h2 className="text-2xl sm:text-3xl font-light text-[#292C2D] tracking-tight pt-4 font-sans">
                        {section.heading}
                      </h2>
                    )}

                    {section.paragraphs &&
                      section.paragraphs.map((p, pIdx) => <p key={pIdx}>{p}</p>)}

                    {section.quote && (
                      <blockquote className="my-8 p-8 bg-[#F7F7F5] border-l-4 border-[#292C2D] rounded-r-xl italic font-serif text-xl text-[#292C2D] leading-relaxed">
                        &ldquo;{section.quote}&rdquo;
                      </blockquote>
                    )}

                    {section.listItems && (
                      <ul className="space-y-3.5 pl-6 list-disc marker:text-[#C99F32]">
                        {section.listItems.map((item, itemIdx) => (
                          <li key={itemIdx}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {/* Footer Tags */}
              <div className="pt-8 border-t border-[#292C2D]/15 flex items-center flex-wrap gap-2">
                <span className="font-mono text-xs text-[#414141] uppercase tracking-wider font-semibold mr-2">
                  ARTICLE TAGS:
                </span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#F7F7F5] text-[#292C2D] font-mono text-xs px-3.5 py-1.5 rounded-md border border-[#292C2D]/10"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* RIGHT SIDEBAR COLUMN: RECENT ARTICLES CARD (4 out of 12 columns) */}
            <aside className="laptop:col-span-4 sticky top-28">
              <div className="bg-white border border-[#292C2D]/12 rounded-2xl p-6 sm:p-7 shadow-xs space-y-6">
                {/* Section Header */}
                <div className="border-b border-[#292C2D]/12 pb-4">
                  <h3 className="font-sans text-lg font-bold uppercase tracking-wider text-[#292C2D]">
                    RECENT ARTICLES
                  </h3>
                </div>

                {/* Article List Items (Horizontal Thumbnail + Content Layout) */}
                <div className="space-y-6">
                  {relatedPosts.map((rel) => (
                    <article key={rel.id} className="flex items-start space-x-4 group">
                      {/* Square Left Thumbnail Image */}
                      <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-lg overflow-hidden bg-[#292C2D]/5 shrink-0 border border-[#292C2D]/10">
                        <Image
                          src={rel.image}
                          alt={rel.title}
                          fill
                          className="object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                        />
                      </div>

                      {/* Right Title & Date */}
                      <div className="flex-1 space-y-1.5 min-w-0">
                        <h4 className="font-sans text-sm sm:text-base font-medium text-[#292C2D] group-hover:text-black line-clamp-2 leading-snug">
                          <Link href={`/blog/${rel.slug}`} className="hover:underline">
                            {rel.title}
                          </Link>
                        </h4>

                        <p className="font-mono text-xs text-[#414141]/70">
                          {rel.date}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </MotionWrapper>
      </section>
    </main>
  );
}