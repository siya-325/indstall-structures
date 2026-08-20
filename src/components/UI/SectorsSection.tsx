import {
  Plane,
  Cpu,
  Building2,
  ShoppingCart,
  Landmark,
  Palette,
  Utensils,
  FlaskConical,
  Car,
  FileText,
  Zap,
  Warehouse,
  Building,
  Server,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import MotionWrapper from "@/components/motion/MotionWrapper";

export interface SectorItem {
  id: string;
  name: string;
  icon: React.ElementType;
}

const sectorsList: SectorItem[] = [
  { id: "aviation", name: "Aviation", icon: Plane },
  { id: "electronics", name: "Electronics", icon: Cpu },
  { id: "cement", name: "Cement", icon: Building2 },
  { id: "ecommerce", name: "E-Commerce", icon: ShoppingCart },
  { id: "institutional", name: "Institutional Project", icon: Landmark },
  { id: "paints", name: "Paints", icon: Palette },
  { id: "food-process", name: "Food Process", icon: Utensils },
  { id: "pharma-chemical", name: "Pharmaceutical & Chemical", icon: FlaskConical },
  { id: "automotive", name: "Automotive", icon: Car },
  { id: "paper-plastic", name: "Paper & Plastic", icon: FileText },
  { id: "power", name: "Power", icon: Zap },
  { id: "warehousing", name: "Warehousing & Logistics", icon: Warehouse },
  { id: "commercial", name: "Commercial High Rise", icon: Building },
  { id: "data-centre", name: "Data Centre", icon: Server },
  { id: "fmcg", name: "FMCG", icon: ShoppingBag },
  { id: "lifestyle", name: "Lifestyle", icon: Sparkles },
];

export default function SectorsSection() {
  return (
    <section className="w-full bg-[#F7F7F5] text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 pt-6 sm:pt-8 pb-20 sm:pb-28 border-b border-[#292C2D]/10">
      <MotionWrapper className="max-w-8xl w-full space-y-12 sm:space-y-16" direction="up">
        {/* Section Headline */}
        <div>
          <h2 className="text-2xl sm:text-3xl laptop:text-4xl desktop:text-[42px] font-light text-[#292C2D] tracking-tight font-sans">
            Sectors we cater to
          </h2>
        </div>

        {/* 16-Item Icon Grid (8 cols on desktop, 4 on tablet, 3 on mobile) */}
        <div className="grid grid-cols-3 sm:grid-cols-4 laptop:grid-cols-8 gap-x-3 sm:gap-x-6 gap-y-7 sm:gap-y-12 items-start">
          {sectorsList.map((sector) => {
            const Icon = sector.icon;
            return (
              <div
                key={sector.id}
                className="flex flex-col items-center justify-center space-y-3.5 text-center"
              >
                {/* Flat Icon directly on section canvas */}
                <div className="flex items-center justify-center py-1">
                  <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-[#292C2D] stroke-[1.5]" />
                </div>

                {/* Sector Label */}
                <span className="text-xs sm:text-sm font-light text-[#292C2D] leading-tight font-sans tracking-tight">
                  {sector.name}
                </span>
              </div>
            );
          })}
        </div>
      </MotionWrapper>
    </section>
  );
}
