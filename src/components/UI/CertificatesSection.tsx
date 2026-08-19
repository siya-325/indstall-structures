import Image from "next/image";
import MotionWrapper from "@/components/motion/MotionWrapper";

export interface CertificateItem {
  id: number;
  title: string;
  category: string;
  imageSrc: string;
}

const defaultCertificates: CertificateItem[] = [
  {
    id: 1,
    title: "ISO 9001:2015 Quality Management System Certificate",
    category: "QUALITY MANAGEMENT",
    imageSrc: "/certificates/certificate-1.webp",
  },
  {
    id: 2,
    title: "National Small Industries Corporation (NSIC) Registration",
    category: "GOVERNMENT REGISTRATION",
    imageSrc: "/certificates/certificate-2.webp",
  },
  {
    id: 3,
    title: "INDSTAAL Structural Steel Fabrication Quality Certificate",
    category: "STRUCTURAL QUALITY",
    imageSrc: "/certificates/certificate-3.webp",
  },
  {
    id: 4,
    title: "Safety and Compliance Certification for PEB Manufacturing",
    category: "SAFETY & COMPLIANCE",
    imageSrc: "/certificates/certificate-4.webp",
  },
];

interface CertificatesSectionProps {
  heading?: string;
  certificates?: CertificateItem[];
}

export default function CertificatesSection({
  heading = "Standards built on compliance, precision and trust.",
  certificates = defaultCertificates,
}: CertificatesSectionProps) {
  return (
    <section className="w-full bg-white text-[#292C2D] flex items-center justify-center px-6 sm:px-8 laptop:px-12 py-20 sm:py-28 border-t border-[#292C2D]/10">
      <MotionWrapper className="max-w-8xl w-full space-y-10 sm:space-y-12" direction="up">
        {/* Section Header (Heading Only - Refined Size) */}
        <div className="max-w-4xl">
          <h2 className="text-2xl sm:text-3xl laptop:text-4xl desktop:text-[42px] font-light text-[#292C2D] tracking-tight leading-snug font-sans">
            {heading}
          </h2>
        </div>

        {/* Certificates Grid (1 Column Mobile with max-w-[320px] for readability, 2 Columns Tablet, 4 Columns Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 laptop:grid-cols-4 gap-6 sm:gap-8">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="motion-item-target bg-white border border-[#292C2D]/15 rounded-xl p-4 flex flex-col justify-center items-center shadow-xs hover:border-[#292C2D]/40 transition-all duration-300 group max-w-[320px] sm:max-w-none w-full mx-auto"
            >
              {/* Certificate Document Visual */}
              <div className="relative w-full aspect-[3/4] min-h-[300px] sm:min-h-0 rounded-lg overflow-hidden flex items-center justify-center">
                <Image
                  src={cert.imageSrc}
                  alt={cert.title}
                  fill
                  className="object-contain group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
          ))}
        </div>
      </MotionWrapper>
    </section>
  );
}
