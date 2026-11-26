const BASE_URL = import.meta.env.BASE_URL;
export const projects = [
  {
    id: "inventory-management",
    category: "Full Stack",
    icon: "Code",
    title: "FerroSys",
    description:
      "FerroSys is a comprehensive web-based system for managing and administering a hardware store, designed to centralize processes related to products, inventory, sales, customers, suppliers, users, cash registers, and price lists onto a single platform.",
    tags: ["React", "Node.js", "PostgreSQL", "PrismaORM"],
    accent: "purple",
    link: "#",

    // Portada
    image: "/images/cover-projects/FerroSys_Gestion_de_Inventario_Ventas.png",

    // Galería
    images: [
      `${BASE_URL}images/galery-images/ferrosSys/Captura_de_pantalla1.png`,
      `${BASE_URL}images/galery-images/ferrosSys/Captura_de_pantalla2.png`,
      `${BASE_URL}images/galery-images/ferrosSys/Captura_de_pantalla3.png`,
      `${BASE_URL}images/galery-images/ferrosSys/Captura_de_pantalla4.png`,
      `${BASE_URL}images/galery-images/ferrosSys/Captura_de_pantalla5.png`,
    ],
  },

  {
    id: "SentinelIA",
    category: "Full Stack",
    icon: "Globe",
    title: "SentinelIA - App de pentesting - Proximo lanzamiento",
    description:
      "SentinelIA is a cybersecurity platform that automates vulnerability analysis for web and mobile applications using penetration testing tools and artificial intelligence. Its objective is to identify risks, classify them by level of criticality, and generate prioritized remediation plans to help companies strengthen the security of their systems.",
    tags: ["React Native", "Expo", "Supabase"],
    accent: "cyan",
    link: "#",

    // Portada
    image: "/images/cover-projects/SentinelIA_Seguridad_web_inteligente.png",

    // Galería
    images: [
      "/images/galery-images/sentinelia/1.jpeg",
      "/images/galery-images/sentinelia/2.jpeg",
      "/images/galery-images/sentinelia/3.jpeg",
      "/images/galery-images/sentinelia/4.jpeg",
      "/images/galery-images/sentinelia/5.jpeg",
    ],
  },

  {
    id: "DataPulse",
    category: "Web",
    icon: "Terminal",
    title: "DataPulse — Plataforma de análisis de datos - Proximo lanzamiento",
    description:
      "converting sales data into useful information for making business decisions.",
    tags: ["React", "Node.js", "Prisma ORM", "PostgreSQL"],
    accent: "purple",
    link: "#",

    // Portada
    image: "/images/cover-projects/DataPulse_decisiones_inteligentes.png",

    // Galería
    images: [
      "/images/galery-images/passwordGenerator/Captura_de_pantalla1.png",
      "/images/galery-images/passwordGenerator/Captura_de_pantalla2.png",
      "/images/galery-images/passwordGenerator/Captura_de_pantalla3.png",
      "/images/galery-images/passwordGenerator/Captura_de_pantalla4.png",
      "/images/galery-images/passwordGenerator/Captura_de_pantalla5.png",
    ],
  },

  {
    id: "motoCare",
    category: "Web",
    icon: "Smartphone",
    title:
      "MotoCare - App de mantenimiento de motocicletas - Proximo lanzamiento",
    description:
      "Manage your motorcycle maintenance, receive alerts, and keep track of your bike in an easy, modern way.",
    tags: ["React", "Vite", "Tailwind", "Framer Motion"],
    accent: "cyan",
    link: "#",

    // Portada
    image: "/images/cover-projects/MotoCare_Tu_moto_siempre_en_ruta.png",

    // Galería
    images: [
      "/images/galery-images/portfolio/Captura_de_pantalla1.png",
      "/images/galery-images/portfolio/Captura_de_pantalla2.png",
      "/images/galery-images/portfolio/Captura_de_pantalla3.png",
      "/images/galery-images/portfolio/Captura_de_pantalla4.png",
      "/images/galery-images/portfolio/Captura_de_pantalla5.png",
    ],
  },

  {
    id: "Obsydria",
    category: "Other",
    icon: "Shield",
    title:
      "Obsydria - Gestion y monitoreo de infrastructura ti - Proximo lanzamiento",
    description:
      "Personal project to document my learning in cybersecurity and penetration testing. Built with Django and a modern frontend.",
    tags: ["Django", "React", "Tailwind"],
    accent: "purple",
    link: "#",

    // Portada
    image: "/images/cover-projects/Obsydria_Infraestructura_mas_visible.png",

    // Galería
    images: [
      "/images/galery-images/pentesting/Captura_de_pantalla1.png",
      "/images/galery-images/pentesting/Captura_de_pantalla2.png",
      "/images/galery-images/pentesting/Captura_de_pantalla3.png",
      "/images/galery-images/pentesting/Captura_de_pantalla4.png",
      "/images/galery-images/pentesting/Captura_de_pantalla5.png",
    ],
  },

  {
    id: "sky-cocktail",
    category: "Web",
    icon: "Briefcase",
    title: "Sky-Cocktail (School Project)",
    description:
      "Web prototype for a cocktail slushies business. Includes product customization, inventory, orders and geolocation.",
    tags: ["Django", "React", "PostgreSQL"],
    accent: "cyan",
    link: "#",

    // Portada
    image: "/images/cover-projects/sky-cocktail.png",

    // Galería
    images: [
      "/images/galery-images/skyCocktail/Captura_de_pantalla1.png",
      "/images/galery-images/skyCocktail/Captura_de_pantalla2.png",
      "/images/galery-images/skyCocktail/Captura_de_pantalla3.png",
      "/images/galery-images/skyCocktail/Captura_de_pantalla4.png",
      "/images/galery-images/skyCocktail/Captura_de_pantalla5.png",
    ],
  },
];
