export type BusinessVenture = {
  name: string;
  role: string;
  logo: string;
  description: string;
  url?: string;
  icon: "building" | "news";
  color: string;
};

export const businessVentures: BusinessVenture[] = [
  {
    name: "Atlas Properties",
    role: "Founder",
    logo: "/companies/atlas-properties.png",
    description: "A property management and real estate investment firm focused on strategic development and high-quality holdings.",
    url: "https://atlasproperties.net",
    icon: "building",
    color: "from-[#5aa9ff]/18 to-[#cfe2ff]/14",
  },
  {
    name: "Maine News Now",
    role: "Founder",
    logo: "/companies/maine-news-now.png",
    description: "Delivering timely, accurate, and impactful news from across the state of Maine, keeping the community informed and engaged.",
    url: "https://www.mainenewsnow.com",
    icon: "news",
    color: "from-[#c23652]/18 to-[#5aa9ff]/16",
  },
  {
    name: "Freedom Car and Truck",
    role: "Founder",
    logo: "/companies/freedom-car-and-truck.png",
    description: "Full-service auto and truck repair, with diesel service, detailing, undercoating, and performance upgrades in Dover-Foxcroft, Maine.",
    url: "https://freedomcarandtruck.com",
    icon: "building",
    color: "from-[#5aa9ff]/18 to-[#cfe2ff]/14",
  },
  {
    name: "Spin City Laundry",
    role: "Founder",
    logo: "/companies/spin-city-laundry.png",
    description: "A neighborhood laundromat in Pittsfield offering self-service laundry, wash and fold, and commercial laundry services.",
    url: "https://www.spincityclean.com",
    icon: "building",
    color: "from-[#5aa9ff]/18 to-[#cfe2ff]/14",
  },
  {
    name: "Mancave Barbershops",
    role: "Founder",
    logo: "/companies/mancave-barbershops.png",
    description: "High-performance haircuts and grooming in a barbershop built around an automotive performance theme.",
    url: "https://mancavebarbershops.com",
    icon: "building",
    color: "from-[#c23652]/18 to-[#5aa9ff]/16",
  },
  {
    name: "Dos Amigos",
    role: "Founder",
    logo: "/companies/dos-amigos.png",
    description: "A Mexican restaurant and cantina in Pittsfield, Maine, serving dine-in, takeout, and delivery.",
    url: "https://www.mydosamigos.com",
    icon: "building",
    color: "from-[#c23652]/18 to-[#5aa9ff]/16",
  },
  {
    name: "Choice Auto Sales",
    role: "Founder",
    logo: "/companies/choice-auto-sales.png",
    description: "A local dealership in Dover-Foxcroft offering used cars, trucks, and SUVs, with financing and trade-in options.",
    url: "https://choiceautosalesgroup.com",
    icon: "building",
    color: "from-[#5aa9ff]/18 to-[#cfe2ff]/14",
  },
  {
    name: "Performance Auto and Diesel",
    role: "Founder",
    logo: "/companies/performance-auto-diesel.png",
    description: "Street and diesel performance, race builds, custom fabrication, and automotive audio and video.",
    url: "https://performanceautoanddiesel.com",
    icon: "building",
    color: "from-[#5aa9ff]/18 to-[#cfe2ff]/14",
  },
  {
    name: "Ultimate Finish Detailing",
    role: "Founder",
    logo: "/companies/ultimate-finish-detail.png",
    description: "Interior and exterior detailing for cars, trucks, SUVs, motorcycles, boats, and RVs in Dover-Foxcroft, Maine.",
    url: "https://ultimatefinishdetail.com",
    icon: "building",
    color: "from-[#c23652]/18 to-[#5aa9ff]/16",
  },
  {
    name: "Choice Printing Solutions",
    role: "Founder",
    logo: "/print-solutions.png",
    description: "Printing solutions for businesses and organizations, from branded materials to everyday print needs.",
    icon: "building",
    color: "from-[#5aa9ff]/18 to-[#cfe2ff]/14",
  },
  {
    name: "Liberty Social",
    role: "Founder",
    logo: "/companies/liberty-social.png",
    description: "A social platform designed to support freedom of expression and community connection.",
    url: "https://mylibertysocial.com",
    icon: "building",
    color: "from-[#5aa9ff]/18 to-[#cfe2ff]/14",
  },
  {
    name: "SignaCore",
    role: "Founder",
    logo: "/companies/signacore.png",
    description: "Electronic signature software to detect PDF signature fields, verify signers, track progress, and complete agreements.",
    url: "https://mysignacore.com",
    icon: "building",
    color: "from-[#c23652]/18 to-[#5aa9ff]/16",
  },
];
