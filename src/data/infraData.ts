export interface InfraFacility {
  id: number;
  name: string;
  capacityTitle: string;
  description: string;
  badge: string;
}

export const infraFacilities: InfraFacility[] = [
  {
    id: 1,
    name: "001 Sachana Plant",
    capacityTitle: "EQUIPPED MANUFACTURING CAPACITY: 60,000 MT / ANNUM",
    description:
      "This plant is equipped with advanced press & forming machines and structural processing tools for seamless, high-volume PEB manufacturing.",
    badge: "60,000 MT / YR",
  },
  {
    id: 2,
    name: "002 Kadi Plant",
    capacityTitle: "EQUIPPED MANUFACTURING CAPACITY: 30,000 MT / ANNUM",
    description:
      "This plant is equipped with advanced welding systems and CNC fabrication & shearing solutions for precision structural steel manufacturing.",
    badge: "30,000 MT / YR",
  },
  {
    id: 3,
    name: "003 Kadi Plant 2",
    capacityTitle: "EQUIPPED MANUFACTURING CAPACITY: 20,000 MT / ANNUM",
    description:
      "This plant is equipped with high-tonnage welders and automated beam lines for heavy steel bridge girders and turnkey delivery excellence across India.",
    badge: "20,000 MT / YR",
  },
  {
    id: 4,
    name: "004 Corporate Office",
    capacityTitle: "SKILLED DESIGN PROFESSIONALS WITH EXPERTISE IN STEEL ARCHITECTURE",
    description:
      "Our head office is powered by skilled design professionals, structural engineers, and experienced management staff ensuring seamless project execution.",
    badge: "DESIGN & HQ",
  },
];
