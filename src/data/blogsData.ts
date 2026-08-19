export interface BlogSection {
  heading?: string;
  paragraphs?: string[];
  listItems?: string[];
  quote?: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  featured?: boolean;
  sections: BlogSection[];
}

export interface BlogCategory {
  id: number;
  label: string;
  value: string;
}

export const blogCategories: BlogCategory[] = [
  { id: 1, label: "All", value: "all" },
  { id: 2, label: "PEB", value: "peb" },
  { id: 3, label: "Steel Fabrication", value: "steel-fabrication" },
  { id: 4, label: "Infrastructure", value: "infrastructure" },
  { id: 5, label: "Industry Insights", value: "industry-insights" },
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "why-peb-is-the-future-of-industrial-construction",
    title: "Why Pre-Engineered Buildings (PEB) Are the Future of Industrial Construction",
    excerpt: "Discover how Pre-Engineered Buildings are revolutionizing industrial construction with faster delivery, lower costs, and superior structural performance.",
    category: "peb",
    author: "Indstaal Team",
    authorRole: "Engineering Division",
    date: "2025-05-15",
    readTime: "6 min read",
    image: "/blog/peb.webp",
    tags: ["PEB", "Industrial Construction", "Steel Buildings"],
    featured: true,
    sections: [
      {
        paragraphs: [
          "The global landscape of industrial construction has shifted dramatically over the past decade. Traditional brick-and-mortar or standard cast-in-place concrete structures are increasingly being phased out in favor of faster, more efficient, and structurally superior Pre-Engineered Buildings (PEB).",
          "PEB systems are prefabricated structural components designed in a highly controlled factory environment and subsequently transported to the project site for assembly. This methodology ensures precise construction, optimal material utilization, and significantly reduced timelines."
        ]
      },
      {
        heading: "What Makes PEB the Smarter Choice?",
        paragraphs: [
          "Pre-Engineered Buildings are not simply about convenience; they offer a massive leap in structural integrity, cost efficiency, and design flexibility. Here are the core reasons why PEB systems are dominating the modern industrial sector:"
        ],
        listItems: [
          "Significant Cost Savings: Steel structures are calculated to direct structural requirements, eliminating excess weight and wasted material. This reduces raw material usage and foundational costs.",
          "Rapid Project Execution: Since elements are designed, cut, and welded in the factory, the on-site erection timeline is reduced by up to 50% compared to conventional concrete buildings.",
          "Design Scalability & Large Clear Spans: PEB structures easily support vast column-free areas, which is a major requirement for warehouse logistics, factories, and heavy manufacturing facilities.",
          "Unparalleled Durability: High-tensile steel frame structures are engineered to survive extreme weather events, earthquakes, and harsh industrial operations with minimal maintenance."
        ]
      },
      {
        heading: "A Technological Evolution in Civil Engineering",
        paragraphs: [
          "Modern PEB systems utilize state-of-the-art 3D CAD modeling and automated fabrication tools. The structural steel frames are calculated for optimal load transfer, allowing architects to plan massive spans without intermediate pillars."
        ],
        quote: "PEB represents a shift from labor-intensive manual construction to high-precision engineering and assembly."
      },
      {
        heading: "Environmental Sustainability & Energy Efficiency",
        paragraphs: [
          "Steel is 100% recyclable, making Pre-Engineered Buildings one of the greenest solutions for industrial construction. Additionally, PEB structures are highly compatible with solar panel installations, high-performance insulation layers, and energy-saving ventilation systems.",
          "As modern enterprises align with global green building standards, opting for PEB technology has become a cornerstone of sustainable industrial expansion."
        ]
      }
    ]
  },
  {
    id: 2,
    slug: "advantages-of-steel-fabrication-in-modern-warehousing",
    title: "Top 7 Advantages of Steel Fabrication in Modern Warehousing Solutions",
    excerpt: "Steel fabrication offers unmatched strength, flexibility, and longevity for warehouse construction. Explore the key benefits that make it the preferred choice.",
    category: "steel-fabrication",
    author: "Indstaal Team",
    authorRole: "Fabrication Division",
    date: "2025-04-28",
    readTime: "5 min read",
    image: "/blog/somay.webp",
    tags: ["Steel Fabrication", "Warehousing", "Industrial"],
    sections: [
      {
        paragraphs: [
          "As global supply chains expand, the demand for smart, large-scale, and durable warehousing solutions is at an all-time high. Modern warehouses must optimize spatial efficiency while maintaining the highest safety and load-bearing parameters.",
          "Precision structural steel fabrication plays a crucial role in achieving these design goals, allowing engineers to build highly customized warehouses tailored to high-density racking, cold storage, and heavy machinery operations."
        ]
      },
      {
        heading: "The Essential Benefits of Fabricated Steel Warehouses",
        paragraphs: [
          "Here are the top advantages of choosing fabricated steel components over standard civil structures for warehousing operations:"
        ],
        listItems: [
          "Maximum Spatial Efficiency: Custom-fabricated steel frames allow wider, taller, and completely unobstructed storage bays, ideal for advanced vertical racking systems.",
          "Speed of Installation: Prefabricated components fit together perfectly at the site, which leads to immediate execution of floor construction and electrical layouts.",
          "Seismic and Wind Resistance: Engineered steel exhibits excellent ductile properties, allowing it to absorb forces from seismic vibrations and high winds without structural failure.",
          "Pest and Fire Resistance: Unlike wood or traditional plaster finishes, industrial-grade structural steel is immune to pests, rot, and offers high thermal resilience.",
          "Long-term Durability: Coated with advanced anti-corrosive primers and industrial paints, fabricated steel remains structurally sound for decades under harsh conditions.",
          "Lower Insurance Costs: Due to steel's natural strength and flame-resistant properties, insurance premiums for steel warehouses are often significantly lower.",
          "Easy Disassembly & Relocation: Bolted steel structures can be disassembled, modified, or relocated with minimal loss of structural components."
        ]
      },
      {
        heading: "Ensuring Long-Term Performance",
        paragraphs: [
          "To get the most out of a steel warehouse, it is essential to work with a fabrication partner who adheres to strict quality controls. Pre-engineered frames must undergo ultrasonic weld tests, paint thickness measurements, and strict dimension checks prior to site delivery."
        ]
      }
    ]
  },
  {
    id: 3,
    slug: "peb-vs-conventional-construction-complete-comparison",
    title: "PEB vs. Conventional Construction: A Complete Cost & Time Comparison",
    excerpt: "An in-depth comparison between Pre-Engineered Building systems and traditional RCC construction — covering cost, timeline, durability, and scalability.",
    category: "peb",
    author: "Indstaal Team",
    authorRole: "Project Management",
    date: "2025-04-10",
    readTime: "8 min read",
    image: "/blog/peb.webp",
    tags: ["PEB", "RCC", "Cost Comparison", "Construction"],
    sections: [
      {
        paragraphs: [
          "For any industrialist or developer embarking on a new project, selecting the construction methodology is the first major milestone. The choice usually boils down to Pre-Engineered Buildings (PEB) versus conventional Reinforced Cement Concrete (RCC) structures.",
          "This comprehensive comparison provides a side-by-side analysis of key metrics—cost, timeframe, foundation requirements, flexibility, and longevity—to help you make an informed choice."
        ]
      },
      {
        heading: "Comparing the Two Methodologies",
        paragraphs: [
          "Let's break down how these two approaches match up against each other across critical project parameters:"
        ],
        listItems: [
          "Timeline: PEB projects are typically completed in about 40-50% less time than RCC projects. The parallelism of foundation laying on-site and structure manufacturing in-factory is a massive advantage.",
          "Weight and Foundation: Steel is lighter than concrete relative to load capacity. As a result, PEB foundations require less concrete and deep piling, lowering initial civil expenses.",
          "Cost Predictability: Steel construction costs are highly predictable as they are fabricated under controlled factory environments. RCC projects frequently suffer from raw material price fluctuations (cement, aggregates, steel bars).",
          "Expansion Flexibility: Extending a PEB is highly straightforward: you bolt on additional bays or frames. In contrast, altering an RCC frame requires complex demolition, beam calculations, and expensive reinforcing."
        ],
        quote: "PEB systems allow businesses to generate revenue sooner due to accelerated project timelines, improving overall ROI."
      },
      {
        heading: "The Bottom Line",
        paragraphs: [
          "While RCC may still find uses in multi-story residential blocks or high-rise office towers, PEB is the undisputed leader for industrial plants, warehouses, cold storage, and logistics facilities."
        ]
      }
    ]
  }
];
