import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import MotionWrapper from "@/components/motion/MotionWrapper";
import { blogPosts } from "@/data/blogsData";

export default function BlogSection() {
  const featuredPost = blogPosts.find((p) => p.featured) || blogPosts[0];
  const secondaryPosts = blogPosts.filter((p) => p.id !== featuredPost.id).slice(0, 2);

  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-20 sm:py-28 border-t border-[#292C2D]/10">
      <MotionWrapper className="max-w-8xl w-full space-y-10 sm:space-y-14">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl laptop:text-4xl desktop:text-5xl font-light text-[#292C2D] tracking-tight font-sans">
            Perspectives on heavy steel engineering.
          </h2>

          {/* Desktop ONLY View All Button */}
          <Link
            href="/blog"
            className="hidden laptop:inline-flex group items-center space-x-2 border border-[#292C2D]/30 hover:border-[#292C2D] bg-transparent hover:bg-white text-[#292C2D] font-mono text-xs laptop:text-sm tracking-widest uppercase py-2.5 px-6 rounded-md transition-all duration-200 w-fit"
          >
            <span>VIEW ALL</span>
            <ArrowUpRight className="w-4 h-4 text-[#292C2D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>
        </div>

        {/* ArcelorMittal Flat Editorial Grid */}
        <div className="grid grid-cols-1 laptop:grid-cols-12 gap-8 laptop:gap-12 items-start">
          {/* Left Main Featured Item (5 out of 12 columns) */}
          {featuredPost && (
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="laptop:col-span-5 group flex flex-col space-y-4 laptop:mr-10 pb-8 laptop:pb-0 border-b border-[#292C2D]/15 laptop:border-b-0"
            >
              <div className="relative w-full aspect-[16/9.5] sm:aspect-[16/10] rounded-md overflow-hidden bg-[#292C2D]/5">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center space-x-2 font-mono text-[10px] sm:text-xs tracking-widest uppercase text-[#707070] font-medium">
                  <span className="text-[#C99F32] font-semibold">FEATURED</span>
                  <span>•</span>
                  <span>{featuredPost.date}</span>
                </div>

                <h3 className="text-xl sm:text-2xl desktop:text-3xl font-light text-[#292C2D] group-hover:text-black transition-colors leading-snug font-sans">
                  {featuredPost.title}
                </h3>
              </div>
            </Link>
          )}

          {/* Right Secondary Articles Column (7 out of 12 columns) */}
          <div className="laptop:col-span-7 flex flex-col space-y-10 sm:space-y-14">
            {secondaryPosts.map((post, idx) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className={`group flex flex-col sm:flex-row gap-6 sm:gap-8 items-start ${
                  idx > 0 ? "border-t border-[#292C2D]/15 pt-8" : ""
                }`}
              >
                <div className="relative w-full sm:w-64 aspect-[16/10] rounded-md overflow-hidden bg-[#292C2D]/5 shrink-0">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    sizes="(max-width: 640px) 100vw, 260px"
                  />
                </div>

                <div className="flex flex-col space-y-2.5">
                  <span className="font-mono text-[10px] sm:text-xs tracking-widest uppercase text-[#707070] font-medium block">
                    {post.date}
                  </span>

                  <h4 className="text-lg sm:text-2xl desktop:text-3xl font-light text-[#292C2D] group-hover:text-black transition-colors leading-snug font-sans">
                    {post.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet ONLY View All Button Centered at Bottom */}
        <div className="flex laptop:hidden justify-center pt-4 sm:pt-6 w-full">
          <Link
            href="/blog"
            className="group inline-flex items-center space-x-2 border border-[#292C2D]/30 hover:border-[#292C2D] bg-transparent hover:bg-white text-[#292C2D] font-mono text-xs tracking-widest uppercase py-2.5 px-6 rounded-md transition-all duration-200"
          >
            <span>VIEW ALL</span>
            <ArrowUpRight className="w-4 h-4 text-[#292C2D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>
        </div>
      </MotionWrapper>
    </section>
  );
}
