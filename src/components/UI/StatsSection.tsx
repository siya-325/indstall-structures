import MotionWrapper from "@/components/motion/MotionWrapper";

export interface StatItem {
  value: string;
  label: string;
}

const defaultStats: StatItem[] = [
  { value: "1 LAKH+", label: "MTs Annual Capacity" },
  { value: "450+", label: "Projects Completed" },
];

interface StatsSectionProps {
  stats?: StatItem[];
}

export default function StatsSection({ stats = defaultStats }: StatsSectionProps) {
  return (
    <section className="w-full bg-[#F7F7F5] text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 pb-14 sm:pb-20 pt-4 sm:pt-6">
      <MotionWrapper className="max-w-8xl w-full">
        <div className="grid grid-cols-1 laptop:grid-cols-12 gap-8 items-start">
          {/* Empty Left Offset Column (Matches Screenshot Layout) */}
          <div className="hidden laptop:block laptop:col-span-4" />

          {/* Right Stats Container (8 Columns with 2 Equal Sub-Columns) */}
          <div className="laptop:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 laptop:gap-16">
            {stats.map((stat, index) => {
              const hasPlus = stat.value.endsWith("+");
              const numberVal = hasPlus ? stat.value.slice(0, -1) : stat.value;

              return (
                <div
                  key={stat.label + index}
                  className="motion-item-target flex flex-col border-t border-[#292C2D]/20 pt-4 sm:pt-5 text-left"
                >
                  <span className="text-3xl sm:text-4xl laptop:text-4xl desktop:text-5xl font-light text-[#292C2D] tracking-tight font-sans text-left">
                    {numberVal}
                    {hasPlus && <span className="text-[#C99F32] font-normal">+</span>}
                  </span>
                  <span className="mt-2 text-xs sm:text-sm laptop:text-base font-light text-[#414141] font-sans text-left">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </MotionWrapper>
    </section>
  );
}
