/**
 * ============================================================================
 * DRIVER PORTFOLIO CONFIGURATION & MULTILINGUAL DATA (FR / EN / AR)
 * ============================================================================
 * Edit the `DRIVER_PROFILE` object below to personalize your portfolio
 * (name, phone, WhatsApp, email, city, stats, licenses, experience, etc.).
 * Everything updates automatically across French, English, and Arabic.
 */

window.DRIVER_PROFILE = {
  // Personal Identity (Placeholders - replace with your real details)
  fullName: {
    fr: "Youssef El Amrani",
    en: "Youssef El Amrani",
    ar: "يوسف العمراني",
  },
  monogram: "YA",
  availability: {
    available: true, // Set to false if currently on contract
    fr: "Disponible pour mission / CDI",
    en: "Available for Dispatch / Full-Time",
    ar: "متاح للعمل / الرحلات الدولية والوطنية",
  },
  location: {
    fr: "Casablanca & Tanger Med, Maroc",
    en: "Casablanca & Tangier Med, Morocco",
    ar: "الدار البيضاء وطنجة المتوسط، المغرب",
  },
  contact: {
    phoneDisplay: "+212 6 00 00 00 00",
    phoneRaw: "212600000000", // Digits only for WhatsApp wa.me link
    email: "youssef.elamrani.driver@example.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  stats: {
    yearsExp: 12,
    safeKm: "1.25M+",
    onTimeRate: "99.4%",
    incidents: "0",
  },
};

window.I18N = {
  fr: {
    nav: {
      about: "Profil",
      fleet: "Flotte & Équipements",
      licenses: "Permis & Certificats",
      routes: "Corridors",
      experience: "Parcours",
      contact: "Contact",
      printCv: "CV PDF",
    },
    hero: {
      badge: "PERMIS EC (SUPER LOURD) • FCO • TIR INTERNATIONAL",
      headlineStart: "Transport Lourd.",
      headlineAccent: "Zéro Compromis.",
      subtitle:
        "Chauffeur routier professionnel poids lourd & super lourd (semi-remorque) avec plus de 12 ans d'expérience sur les axes nationaux et internationaux Maroc–Europe. Maîtrise frigorifique, bâchée et porte-conteneur.",
      ctaContact: "Contacter / Recruter",
      ctaFleet: "Voir Flotte & Permis",
      ctaPrint: "Télécharger CV (PDF)",
      statYearsLabel: "Ans d'expérience",
      statKmLabel: "KM sans accident",
      statTimeLabel: "Livraison à temps",
      statIncidentLabel: "Sinistre majeur",
    },
    about: {
      eyebrow: "PROFIL CONDUCTEUR",
      title: "Précision mécanique, sécurité et ponctualité sur chaque kilomètre.",
      p1: "Spécialisé dans la conduite de semi-remorques 40T–44T sur longue distance, j'assure l'acheminement sécurisé de marchandises sensibles et industrielles entre le Maroc (Tanger Med, Casablanca, Agadir) et l'Europe (Espagne, France, Benelux).",
      p2: "Rigoureux sur les contrôles pré-départ, la gestion du chronotachygraphe numérique, l'arrimage conforme aux normes EN 12195 et les formalités douanières (Carnet TIR, CMR, T1), j'optimise chaque trajet avec une conduite rationnelle et économique.",
      pillars: [
        {
          title: "Inspection & Maintenance",
          desc: "Vérification quotidienne pneumatiques, freinage, attelage sellette et niveaux avant chaque départ.",
        },
        {
          title: "Chaîne du Froid Maîtrisée",
          desc: "Gestion des groupes frigorifiques Thermo King & Carrier, contrôle bi-température et enregistreurs.",
        },
        {
          title: "Éco-Conduite Euro 6",
          desc: "Maîtrise des ralentisseurs hydrauliques, anticipation du relief et réduction de la consommation carburant.",
        },
        {
          title: "Conformité Douane & CMR",
          desc: "Rédaction précise des lettres de voiture CMR, suivi scellés douaniers et respect strict des temps de conduite RSE.",
        },
      ],
    },
    fleet: {
      eyebrow: "FLOTTE & MATÉRIEL",
      title: "Tracteurs & Semi-Remorques Maîtrisés",
      subtitle:
        "Expérience confirmée sur les principaux constructeurs européens et différents types de carrosseries lourdes.",
      tabs: {
        tractors: "Tracteurs Routiers",
        trailers: "Semi-Remorques",
        systems: "Systèmes & Sécurité",
      },
      items: {
        tractors: [
          {
            code: "TR-01",
            name: "Scania R450 / S500",
            spec: "Euro 6 • Opticruise • Retarder",
            desc: "Longue distance internationale, maîtrise régulateur prédictif et freinage combiné en zone montagneuse.",
          },
          {
            code: "TR-02",
            name: "Volvo FH500 / FH16",
            spec: "I-Shift • VEB+ • 4x2 / 6x2",
            desc: "Conduite fluide en charge maximale (44T), gestion charge par essieu et manœuvres de précision à quai.",
          },
          {
            code: "TR-03",
            name: "Mercedes-Benz Actros MP5",
            spec: "PowerShift 3 • MirrorCam • PPC",
            desc: "Habitué aux tableaux de bord numériques, caméras rétrovisives et systèmes d'aide à la conduite active.",
          },
          {
            code: "TR-04",
            name: "DAF XF / XG+",
            spec: "TraXon • MX Engine Brake",
            desc: "Excellente endurance sur corridors transfrontaliers, suivi télémétrique et optimisation AdBlue.",
          },
        ],
        trailers: [
          {
            code: "SR-01",
            name: "Frigorifique (Reefer 13.6m)",
            spec: "Mono & Bi-Température (-25°C à +25°C)",
            desc: "Transport agroalimentaire et pharmaceutique. Pré-refroidissement, contrôle sondes et gestion décongélation.",
          },
          {
            code: "SR-02",
            name: "Bâchée / Tautliner",
            spec: "Chargement latéral & toit coulissant",
            desc: "Fret industriel palettisé, arrimage par sangles certifiées, barres de blocage et tapis antiglisse.",
          },
          {
            code: "SR-03",
            name: "Porte-Conteneur Squelette",
            spec: "20' • 40' • 45' High Cube",
            desc: "Navettes portuaires Tanger Med & Casablanca, verrouillage twist-locks et respect strict des procédures terminaux.",
          },
          {
            code: "SR-04",
            name: "Plateau & Benne TP",
            spec: "Matériaux lourds & engins",
            desc: "Répartition des masses sur essieux, bâchage sécurisé et manœuvres sur chantiers et zones logistiques.",
          },
        ],
        systems: [
          {
            code: "SYS-01",
            name: "Chronotachygraphe Numérique",
            spec: "Règlement CE 561/2006 (RSE)",
            desc: "Respect rigoureux des temps de conduite (9h/10h), pauses (45 min) et repos hebdomadaires sans infraction.",
          },
          {
            code: "SYS-02",
            name: "Navigation PL & Télémétrie",
            spec: "TomTom Truck • Fleetboard • Dynafleet",
            desc: "Planification d'itinéraires gabarit lourd (hauteurs ponts, tonnages), suivi GPS et rapport d'éco-score.",
          },
          {
            code: "SYS-03",
            name: "Sécurité & Arrimage",
            spec: "Norme EN 12195-1 • EPI Complet",
            desc: "Calcul des forces de retenue, calage de palettes hétérogènes et port permanent des équipements EPI sur quai.",
          },
          {
            code: "SYS-04",
            name: "Procédures Port & Ferry",
            spec: "Tanger Med ↔ Algeciras / Sète",
            desc: "Embarquement Ro-Ro rapide, scellés douaniers intacts, gestion scanner et transit douanier sans retard.",
          },
        ],
      },
    },
    licenses: {
      eyebrow: "QUALIFICATIONS OFFICIELLES",
      title: "Permis, Cartes & Certifications",
      subtitle: "Documents à jour et conformes aux exigences du transport national et international.",
      statusValid: "ACTIF / VALIDE",
      cards: [
        {
          code: "CATÉGORIE EC (C+E)",
          title: "Permis Super Lourd",
          detail: "Ensemble de véhicules > 3.5T + remorque > 750 kg (40T–44T).",
          meta: "Expérience : 12 ans",
        },
        {
          code: "CARTE PRO / FCO",
          title: "Qualification Conducteur",
          detail: "Formation Continue Obligatoire marchandises & recyclage sécurité routière.",
          meta: "Renouvellement à jour",
        },
        {
          code: "CARTE CONDUCTEUR",
          title: "Tachygraphe Numérique",
          detail: "Enregistrement électronique conforme des temps de conduite et repos.",
          meta: "Zéro infraction RSE",
        },
        {
          code: "CERTIFICAT ADR",
          title: "Matières Dangereuses (Base)",
          detail: "Manipulation, signalisation orange, extincteurs et protocoles d'urgence.",
          meta: "Colis & fret réglementé",
        },
        {
          code: "PASSEPORT & TIR",
          title: "Aptitude Internationale",
          detail: "Passeport valide, expérience passages frontaliers maritimes et transit Schengen.",
          meta: "Tanger Med / Europe",
        },
        {
          code: "APTITUDE MÉDICALE",
          title: "Visite Médicale Poids Lourd",
          detail: "Certificat d'aptitude physique et visuelle valide pour conduite longue distance.",
          meta: "Contrôle périodique OK",
        },
      ],
    },
    routes: {
      eyebrow: "AXES & CORRIDORS",
      title: "Réseau Routier & Expérience Géographique",
      subtitle: "Sélectionnez un corridor pour voir les détails opérationnels, types de fret et points de passage.",
      corridors: [
        {
          id: "euro-tir",
          tag: "INTERNATIONAL TIR",
          name: "Maroc ↔ Espagne ↔ France",
          distance: "2 400+ km / rotation",
          hubs: "Casablanca → Tanger Med → Algeciras → Madrid → Lyon / Paris",
          cargo: "Primeurs frigorifiques, pièces automobiles, textile & fret industriel.",
          notes: "Passage ferry Tanger Med–Algeciras, gestion Carnet TIR / T1 et livraison sur plateformes logistiques européennes.",
        },
        {
          id: "national-south",
          tag: "NATIONAL LONGUE DISTANCE",
          name: "Axe Atlantique & Grand Sud",
          distance: "1 200+ km / trajet",
          hubs: "Tanger → Casablanca → Marrakech → Agadir → Laâyoune",
          cargo: "Produits de la mer, primeurs Souss-Massa, matériaux et grande distribution.",
          notes: "Maîtrise des cols (Tichka / autoroute A3-A7), respect chaîne du froid sous forte chaleur et ponctualité stricte.",
        },
        {
          id: "port-shuttle",
          tag: "LOGISTIQUE PORTUAIRE",
          name: "Corridor Industriel & Portuaire",
          distance: "Navettes haute fréquence",
          hubs: "Port Tanger Med ↔ TFZ ↔ Kenitra AFZ ↔ Port Casablanca",
          cargo: "Conteneurs 20'/40' HC, câblage automobile et flux Just-In-Time (JIT).",
          notes: "Respect rigoureux des créneaux horaires usines, procédures portuaires Marsa Maroc / APM et arrimage sécurisé.",
        },
      ],
      mapHint: "Cliquez sur un corridor à gauche pour inspecter l'itinéraire",
    },
    experience: {
      eyebrow: "PARCOURS PROFESSIONNEL",
      title: "Expérience Terrain Prouvée",
      items: [
        {
          period: "2021 — Présent",
          role: "Chauffeur Super Lourd International (TIR)",
          company: "Trans-Maghreb & Europe Logistics",
          location: "Tanger Med / Europe",
          highlights: [
            "Liaisons régulières Maroc–Espagne–France en semi-remorque frigorifique et tautliner.",
            "Gestion complète des documents douaniers (CMR, Carnet TIR, bons de température).",
            "Maintien d'un taux de ponctualité de 99.4% et score éco-conduite supérieur à 92/100.",
          ],
        },
        {
          period: "2017 — 2021",
          role: "Chauffeur Poids Lourd Longue Distance",
          company: "Atlas Freight & Distribution Maroc",
          location: "Casablanca / Agadir",
          highlights: [
            "Transport national longue distance (Casablanca, Agadir, Marrakech, Oujda, Laâyoune).",
            "Chargement, arrimage sécurisé et déchargement multi-clients sur plateformes logistiques.",
            "Zéro sinistre responsable sur plus de 480 000 km parcourus.",
          ],
        },
        {
          period: "2014 — 2017",
          role: "Chauffeur Porte-Conteneur & Messagerie Lourde",
          company: "Maghreb Portuaire Transport",
          location: "Port Tanger Med / Casablanca",
          highlights: [
            "Traction de conteneurs maritimes 20' et 40' High Cube entre terminaux portuaires et zones franches.",
            "Manœuvres de précision en espaces restreints et respect strict des règles HSE portuaires.",
            "Suivi rigoureux de l'entretien préventif des tracteurs et châssis.",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "RECRUTEMENT & DISPATCH",
      title: "Prêt à prendre la route pour votre flotte.",
      subtitle:
        "Entreprise de transport, commissionnaire ou gestionnaire de flotte ? Contactez-moi directement par WhatsApp, téléphone ou email.",
      phoneLabel: "Téléphone",
      emailLabel: "Email",
      baseLabel: "Base Opérationnelle",
      whatsappBtn: "Écrire sur WhatsApp",
      copySuccess: "Copié !",
      formTitle: "Envoyer une proposition de mission / entretien",
      namePlaceholder: "Votre nom ou entreprise",
      companyPlaceholder: "Type de contrat (CDI, International TIR, National...)",
      msgPlaceholder: "Détails du poste, matériel ou trajet...",
      sendWhatsApp: "Envoyer via WhatsApp",
      sendEmail: "Envoyer par Email",
    },
    footer: {
      rights: "Portfolio Chauffeur Professionnel EC / TIR.",
      builtFor: "Conçu pour le recrutement transport & logistique.",
    },
  },

  en: {
    nav: {
      about: "Profile",
      fleet: "Fleet & Gear",
      licenses: "Licenses",
      routes: "Corridors",
      experience: "Experience",
      contact: "Contact",
      printCv: "PDF Resume",
    },
    hero: {
      badge: "CE LICENSE (HEAVY ARTICULATED) • CPC / FCO • TIR INTERNATIONAL",
      headlineStart: "Heavy Haul.",
      headlineAccent: "Zero Compromise.",
      subtitle:
        "Professional Class CE semi-trailer truck driver with 12+ years of accident-free experience across Moroccan national highways and Morocco–Europe international corridors. Proficient in Reefer, Tautliner, and Container haulage.",
      ctaContact: "Hire / Contact Me",
      ctaFleet: "View Fleet & Licenses",
      ctaPrint: "Download Resume (PDF)",
      statYearsLabel: "Years Experience",
      statKmLabel: "Safe KM Driven",
      statTimeLabel: "On-Time Delivery",
      statIncidentLabel: "Major Incidents",
    },
    about: {
      eyebrow: "DRIVER PROFILE",
      title: "Mechanical precision, road safety, and reliability on every kilometer.",
      p1: "Specialized in operating 40T–44T articulated tractor-trailers on long-haul routes, I deliver temperature-sensitive and industrial cargo safely between Morocco (Tangier Med, Casablanca, Agadir) and Europe (Spain, France, Benelux).",
      p2: "Disciplined with daily pre-trip walk-around inspections, digital tachograph compliance, EN 12195 cargo lashing, and customs paperwork (TIR Carnet, CMR, T1), while maintaining top-tier Euro 6 fuel efficiency.",
      pillars: [
        {
          title: "Preventive Inspection",
          desc: "Daily checks of tires, air brakes, fifth-wheel coupling, lights, and fluid levels before dispatch.",
        },
        {
          title: "Cold Chain Control",
          desc: "Hands-on management of Thermo King & Carrier reefer units, dual-zone monitoring, and temp logs.",
        },
        {
          title: "Euro 6 Eco-Driving",
          desc: "Optimal use of hydraulic retarders, predictive cruise control, and smooth gear shifting to cut fuel burn.",
        },
        {
          title: "Customs & CMR Accuracy",
          desc: "Clean CMR consignment notes, intact customs seals, and strict adherence to EU/Moroccan driving hours.",
        },
      ],
    },
    fleet: {
      eyebrow: "FLEET & EQUIPMENT",
      title: "Tractors & Trailers Operated",
      subtitle:
        "Proven hands-on command across leading European heavy-duty truck platforms and trailer configurations.",
      tabs: {
        tractors: "Tractor Units",
        trailers: "Semi-Trailers",
        systems: "Tech & Safety",
      },
      items: {
        tractors: [
          {
            code: "TR-01",
            name: "Scania R450 / S500",
            spec: "Euro 6 • Opticruise • Retarder",
            desc: "International long-haul flagship mastery including predictive cruise and mountain grade braking.",
          },
          {
            code: "TR-02",
            name: "Volvo FH500 / FH16",
            spec: "I-Shift • VEB+ • 4x2 / 6x2",
            desc: "Smooth power delivery at 44T gross weight, axle load balancing, and tight loading-bay docking.",
          },
          {
            code: "TR-03",
            name: "Mercedes-Benz Actros MP5",
            spec: "PowerShift 3 • MirrorCam • PPC",
            desc: "Experienced with digital cockpits, MirrorCam visibility systems, and active brake assist.",
          },
          {
            code: "TR-04",
            name: "DAF XF / XG+",
            spec: "TraXon • MX Engine Brake",
            desc: "High endurance on cross-border corridors with fleet telemetry tracking and AdBlue optimization.",
          },
        ],
        trailers: [
          {
            code: "SR-01",
            name: "Refrigerated (Reefer 13.6m)",
            spec: "Single & Dual-Temp (-25°C to +25°C)",
            desc: "Perishables & pharma freight. Pre-cooling, probe verification, airflow management, and printouts.",
          },
          {
            code: "SR-02",
            name: "Curtainsider / Tautliner",
            spec: "Side & Sliding Roof Loading",
            desc: "Palletized industrial cargo, certified ratchet strapping, load bars, and anti-slip mats.",
          },
          {
            code: "SR-03",
            name: "Container Chassis",
            spec: "20' • 40' • 45' High Cube",
            desc: "Port drayage at Tangier Med & Casablanca, twist-lock safety checks, and terminal protocol compliance.",
          },
          {
            code: "SR-04",
            name: "Flatbed & Tipper",
            spec: "Heavy Materials & Machinery",
            desc: "Axle weight distribution, chain/strap tie-downs, sheeting, and job-site maneuvering.",
          },
        ],
        systems: [
          {
            code: "SYS-01",
            name: "Digital Tachograph",
            spec: "EU Reg 561/2006 Compliant",
            desc: "Zero-violation management of daily driving windows (9h/10h), breaks (45m), and weekly rest periods.",
          },
          {
            code: "SYS-02",
            name: "Truck GPS & Telematics",
            spec: "TomTom Truck • Fleetboard • Dynafleet",
            desc: "Heavy-vehicle routing (bridge heights, axle weights), real-time dispatch sync, and eco-score KPIs.",
          },
          {
            code: "SYS-03",
            name: "Load Securing & PPE",
            spec: "EN 12195-1 • Full Site PPE",
            desc: "Friction & lashing calculation for mixed pallets and consistent adherence to dock HSE rules.",
          },
          {
            code: "SYS-04",
            name: "Port & Ro-Ro Crossings",
            spec: "Tangier Med ↔ Algeciras / Sète",
            desc: "Fast ferry boarding, customs seal verification, scanner lanes, and zero-delay border clearance.",
          },
        ],
      },
    },
    licenses: {
      eyebrow: "OFFICIAL CREDENTIALS",
      title: "Licenses & Certifications",
      subtitle: "Up-to-date qualifications ready for immediate national or international deployment.",
      statusValid: "ACTIVE / VALID",
      cards: [
        {
          code: "CATEGORY CE (C+E)",
          title: "Heavy Articulated License",
          detail: "Tractor + semi-trailer combinations > 3.5T up to 40T–44T GVW.",
          meta: "12 Years Held",
        },
        {
          code: "CPC / FCO CARD",
          title: "Driver Qualification Card",
          detail: "Certified professional freight competence & ongoing road safety training.",
          meta: "Current & Valid",
        },
        {
          code: "DRIVER SMART CARD",
          title: "Digital Tachograph Card",
          detail: "Compliant electronic logging of driving, work, and rest intervals.",
          meta: "Clean Compliance Record",
        },
        {
          code: "ADR CERTIFICATE",
          title: "Dangerous Goods (Basic)",
          detail: "Packaged hazmat transport, orange-plate rules, and emergency response.",
          meta: "Regulated Freight Ready",
        },
        {
          code: "PASSPORT & TIR",
          title: "Cross-Border Clearance",
          detail: "Valid passport with extensive experience at maritime ports and EU borders.",
          meta: "Tangier Med / Europe",
        },
        {
          code: "MEDICAL FITNESS",
          title: "HGV Medical Clearance",
          detail: "Certified vision and physical fitness for long-haul commercial driving.",
          meta: "Periodic Check Passed",
        },
      ],
    },
    routes: {
      eyebrow: "LOGISTICS CORRIDORS",
      title: "Route Network & Corridor Experience",
      subtitle: "Select a corridor to inspect transit hubs, cargo profile, and operational specifics.",
      corridors: [
        {
          id: "euro-tir",
          tag: "INTERNATIONAL TIR",
          name: "Morocco ↔ Spain ↔ France",
          distance: "2,400+ km / round trip",
          hubs: "Casablanca → Tangier Med → Algeciras → Madrid → Lyon / Paris",
          cargo: "Fresh produce (reefer), automotive parts, textiles & industrial freight.",
          notes: "Tangier Med–Algeciras Ro-Ro crossings, TIR/T1 customs clearance, and punctual European DC dock deliveries.",
        },
        {
          id: "national-south",
          tag: "NATIONAL LONG-HAUL",
          name: "Atlantic & Southern Axis",
          distance: "1,200+ km / haul",
          hubs: "Tangier → Casablanca → Marrakech → Agadir → Laayoune",
          cargo: "Seafood, Souss-Massa agricultural exports, construction & retail distribution.",
          notes: "Mountain pass control, high-ambient-heat cold-chain stability, and strict hub-to-hub scheduling.",
        },
        {
          id: "port-shuttle",
          tag: "PORT DRAYAGE",
          name: "Industrial & Port Corridor",
          distance: "High-frequency shuttles",
          hubs: "Tangier Med Port ↔ TFZ ↔ Kenitra AFZ ↔ Casablanca Port",
          cargo: "20'/40' HC maritime containers, automotive wiring & Just-In-Time (JIT) supply.",
          notes: "Strict factory time-slot precision, port terminal HSE compliance, and rapid container turnarounds.",
        },
      ],
      mapHint: "Click a corridor on the left to inspect route telemetry",
    },
    experience: {
      eyebrow: "WORK HISTORY",
      title: "Proven Road Experience",
      items: [
        {
          period: "2021 — Present",
          role: "International TIR Semi-Trailer Driver (CE)",
          company: "Trans-Maghreb & Europe Logistics",
          location: "Tangier Med / Europe",
          highlights: [
            "Regular Morocco–Spain–France rotations operating reefer and curtainsider trailers.",
            "Full ownership of CMR consignment notes, TIR carnets, and cold-chain temperature logs.",
            "Maintained 99.4% on-time arrival rate and 92+/100 fleet eco-driving telemetry score.",
          ],
        },
        {
          period: "2017 — 2021",
          role: "National Long-Haul HGV Driver",
          company: "Atlas Freight & Distribution Morocco",
          location: "Casablanca / Agadir",
          highlights: [
            "Cross-country haulage linking Casablanca, Agadir, Marrakech, Oujda, and Laayoune.",
            "Multi-drop warehouse deliveries with secure EN-standard load strapping.",
            "Zero at-fault accidents across more than 480,000 km driven.",
          ],
        },
        {
          period: "2014 — 2017",
          role: "Port Container & Heavy Freight Driver",
          company: "Maghreb Port Transport",
          location: "Tangier Med / Casablanca Port",
          highlights: [
            "20' and 40' High Cube container drayage between maritime terminals and free zones.",
            "Precision reversing in tight industrial yards under strict port HSE standards.",
            "Diligent daily mechanical inspections and preventive maintenance reporting.",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "HIRING & DISPATCH",
      title: "Ready to roll for your fleet.",
      subtitle:
        "Transport company, freight forwarder, or fleet manager? Reach out directly via WhatsApp, phone, or email.",
      phoneLabel: "Phone",
      emailLabel: "Email",
      baseLabel: "Home Base",
      whatsappBtn: "Chat on WhatsApp",
      copySuccess: "Copied!",
      formTitle: "Send a Job / Dispatch Inquiry",
      namePlaceholder: "Your name or company",
      companyPlaceholder: "Contract type (Full-time, TIR Europe, National...)",
      msgPlaceholder: "Route details, truck type, or start date...",
      sendWhatsApp: "Send via WhatsApp",
      sendEmail: "Send via Email",
    },
    footer: {
      rights: "Professional CE / TIR Truck Driver Portfolio.",
      builtFor: "Built for transport & logistics recruitment.",
    },
  },

  ar: {
    nav: {
      about: "الملف الشخصي",
      fleet: "الأسطول والمعدات",
      licenses: "الرخص والشهادات",
      routes: "الخطوط الدولية",
      experience: "الخبرة المهنية",
      contact: "تواصل معي",
      printCv: "السيرة PDF",
    },
    hero: {
      badge: "رخصة سياقة EC (رموك) • البطاقة المهنية • النقل الدولي TIR",
      headlineStart: "نقل ثقيل باحترافية.",
      headlineAccent: "التزام تام بالمواعيد.",
      subtitle:
        "سائق مهني للشاحنات الثقيلة والمقطورات (الرموك) بخبرة تفوق 12 سنة في النقل الوطني والدولي بين المغرب وأوروبا. إتقان تام للمقطورات المبردة (Frigo)، المغطاة (Bâchée) وحاملات الحاويات.",
      ctaContact: "تواصل للتوظيف / العمل",
      ctaFleet: "استعرض الأسطول والرخص",
      ctaPrint: "تحميل السيرة الذاتية (PDF)",
      statYearsLabel: "سنة خبرة",
      statKmLabel: "كلم بدون حوادث",
      statTimeLabel: "نسبة الالتزام بالوقت",
      statIncidentLabel: "حوادث جسيمة",
    },
    about: {
      eyebrow: "نبذة عن السائق",
      title: "دقة ميكانيكية، سلامة طرقية، وموثوقية في كل كيلومتر.",
      p1: "متخصص في قيادة القاطرات والمقطورات (40 إلى 44 طن) على المسافات الطويلة، أضمن نقل البضائع الحساسة والصناعية بأمان تام بين المغرب (طنجة المتوسط، الدار البيضاء، أكادير) وأوروبا (إسبانيا، فرنسا، ودول البينيلوكس).",
      p2: "انضباط تام في الفحص التقني اليومي قبل الانطلاق، احترام ساعات السياقة والراحة عبر جهاز التاكوغراف الرقمي، تثبيت الحمولة وفق معايير السلامة، وإدارة وثائق الجمارك والنقل الدولي (Carnet TIR و CMR) مع السياقة الاقتصادية.",
      pillars: [
        {
          title: "الفحص والصيانة الوقائية",
          desc: "مراقبة يومية للإطارات، المكابح الهوائية، قفل المقطورة (Sellette) ومستويات الزيوت قبل كل رحلة.",
        },
        {
          title: "إدارة سلسلة التبريد",
          desc: "خبرة في وحدات التبريد Thermo King و Carrier، ومراقبة درجات الحرارة المزدوجة بدقة.",
        },
        {
          title: "السياقة الاقتصادية Euro 6",
          desc: "استغلال أمثل لمكابح المحرك والمنحدرات لتقليل استهلاك الوقود والحفاظ على ميكانيك الشاحنة.",
        },
        {
          title: "الجمارك ووثائق النقل",
          desc: "ضبط فواتير الشحن CMR، الأختام الجمركية، والالتزام التام بقوانين السير الدولية.",
        },
      ],
    },
    fleet: {
      eyebrow: "الأسطول والمعدات",
      title: "الشاحنات والمقطورات المتقنة",
      subtitle: "خبرة ميدانية واسعة في قيادة أحدث الشاحنات الأوروبية ومختلف أنواع المقطورات الثقيلة.",
      tabs: {
        tractors: "رؤوس الشاحنات",
        trailers: "المقطورات (الرموك)",
        systems: "الأنظمة والسلامة",
      },
      items: {
        tractors: [
          {
            code: "TR-01",
            name: "Scania R450 / S500",
            spec: "Euro 6 • Opticruise • Retarder",
            desc: "قيادة احترافية على الخطوط الدولية الطويلة مع التحكم الذكي في المنحدرات ومثبت السرعة التوقعي.",
          },
          {
            code: "TR-02",
            name: "Volvo FH500 / FH16",
            spec: "I-Shift • VEB+ • 4x2 / 6x2",
            desc: "توازن ممتاز في الحمولة القصوى (44 طن)، توزيع الأحمال على المحاور والركن الدقيق على أرصفة الشحن.",
          },
          {
            code: "TR-03",
            name: "Mercedes-Benz Actros MP5",
            spec: "PowerShift 3 • MirrorCam • PPC",
            desc: "إتقان لوحات القيادة الرقمية، نظام المرايا بالكاميرات وأنظمة المساعدة النشطة على الفرملة.",
          },
          {
            code: "TR-04",
            name: "DAF XF / XG+",
            spec: "TraXon • MX Engine Brake",
            desc: "تحمل عالٍ في الرحلات العابرة للحدود مع مراقبة الأداء وتقليل استهلاك الوقود و AdBlue.",
          },
        ],
        trailers: [
          {
            code: "SR-01",
            name: "مقطورة مبردة (Frigo 13.6m)",
            spec: "تبريد أحادي ومزدوج (-25°C إلى +25°C)",
            desc: "نقل المنتجات الفلاحية والغذائية والأدوية مع التبريد المسبق ومراقبة المجسات الحرارية.",
          },
          {
            code: "SR-02",
            name: "مقطورة مغطاة (Bâchée / Tautliner)",
            spec: "شحن جانبي وسقف متحرك",
            desc: "نقل البضائع الصناعية والطبليات مع التثبيت المحكم بالأحزمة المعتمدة وعوارض الأمان.",
          },
          {
            code: "SR-03",
            name: "حاملة الحاويات (Porte-Conteneur)",
            spec: "20' • 40' • 45' High Cube",
            desc: "العمل في موانئ طنجة المتوسط والدار البيضاء مع تأمين الأقفال والالتزام بقواعد الموانئ.",
          },
          {
            code: "SR-04",
            name: "مقطورة مسطحة وقلاب (Plateau / Benne)",
            spec: "مواد البناء والآليات الثقيلة",
            desc: "توزيع مدروس للأوزان، تغطية محكمة للحمولة ومناورة آمنة في الأوراش والمناطق اللوجستية.",
          },
        ],
        systems: [
          {
            code: "SYS-01",
            name: "التاكوغراف الرقمي",
            spec: "قانون السياقة الأوروبي CE 561/2006",
            desc: "احترام صارم لساعات السياقة اليومية، فترات الاستراحة والراحة الأسبوعية بدون أي مخالفات.",
          },
          {
            code: "SYS-02",
            name: "الملاحة والتتبع GPS",
            spec: "TomTom Truck • Fleetboard • Dynafleet",
            desc: "اختيار المسارات الملائمة للوزن والارتفاع، التواصل الفوري مع المراقبة وتحسين مؤشر القيادة.",
          },
          {
            code: "SYS-03",
            name: "تأمين الحمولة ومعدات السلامة",
            spec: "معيار EN 12195-1 • معدات الوقاية EPI",
            desc: "تثبيت احترافي للبضائع المختلطة والتزام دائم بملابس السلامة داخل المصانع والمستودعات.",
          },
          {
            code: "SYS-04",
            name: "إجراءات الموانئ والعبور البحري",
            spec: "طنجة المتوسط ↔ الجزيرة الخضراء / سيت",
            desc: "سرعة في الصعود للعبارات، الحفاظ على سلامة الأختام الجمركية، والمرور السلس عبر السكانير.",
          },
        ],
      },
    },
    licenses: {
      eyebrow: "المؤهلات الرسمية",
      title: "رخص السياقة والشهادات المهنية",
      subtitle: "جميع الوثائق سارية المفعول ومطابقة لمعايير النقل الوطني والدولي.",
      statusValid: "سارية المفعول",
      cards: [
        {
          code: "الصنف EC (C+E)",
          title: "رخصة سياقة الوزن الثقيل والمقطورات",
          detail: "قيادة القاطرات والمقطورات التي يتجاوز وزنها الإجمالي 40 إلى 44 طن.",
          meta: "خبرة: 12 سنة",
        },
        {
          code: "البطاقة المهنية FCO",
          title: "بطاقة التأهيل المهني للسائق",
          detail: "تكوين مهني مستمر في نقل البضائع والسلامة الطرقية.",
          meta: "محدّثة وسارية",
        },
        {
          code: "بطاقة السائق الرقمية",
          title: "بطاقة التاكوغراف الرقمي",
          detail: "تسجيل إلكتروني منتظم لأوقات السياقة والعمل والراحة.",
          meta: "سجل خالٍ من المخالفات",
        },
        {
          code: "شهادة ADR",
          title: "نقل المواد الخطرة (الأساسية)",
          detail: "شروط السلامة، اللوحات البرتقالية والتعامل مع حالات الطوارئ.",
          meta: "جاهز للشحن المنظم",
        },
        {
          code: "جواز السفر و TIR",
          title: "الأهلية للنقل الدولي",
          detail: "جواز سفر ساري مع خبرة طويلة في المعابر البحرية وفضاء شنغن.",
          meta: "طنجة المتوسط / أوروبا",
        },
        {
          code: "اللياقة الطبية",
          title: "شهادة الفحص الطبي المهني",
          detail: "أهلية بدنية وبصرية معتمدة لسياقة المسافات الطويلة.",
          meta: "فحص دوري ساري",
        },
      ],
    },
    routes: {
      eyebrow: "المحاور والخطوط",
      title: "شبكة المسارات والخبرة الجغرافية",
      subtitle: "اختر مساراً للاطلاع على المحطات اللوجستية، نوعية البضائع وتفاصيل العمل.",
      corridors: [
        {
          id: "euro-tir",
          tag: "النقل الدولي TIR",
          name: "المغرب ↔ إسبانيا ↔ فرنسا",
          distance: "+2,400 كلم / رحلة ذهاباً وإياباً",
          hubs: "الدار البيضاء ← طنجة المتوسط ← الجزيرة الخضراء ← مدريد ← ليون / باريس",
          cargo: "الخضر والفواكه المبردة، قطع غيار السيارات، النسيج والبضائع الصناعية.",
          notes: "العبور البحري طنجة المتوسط–الجزيرة الخضراء، إتمام إجراءات TIR و T1 والتسليم الدقيق في المنصات الأوروبية.",
        },
        {
          id: "national-south",
          tag: "النقل الوطني للمسافات الطويلة",
          name: "المحور الأطلسي والجنوب الكبير",
          distance: "+1,200 كلم / رحلة",
          hubs: "طنجة ← الدار البيضاء ← مراكش ← أكادير ← العيون",
          cargo: "المنتجات البحرية، بواكر سوس ماسة، مواد البناء والتوزيع التجاري.",
          notes: "التحكم في الممرات الجبلية، الحفاظ على التبريد في الأجواء الحارة، والالتزام التام بمواعيد التفريغ.",
        },
        {
          id: "port-shuttle",
          tag: "اللوجستيك المينائي",
          name: "المحور الصناعي والمينائي",
          distance: "رحلات مكوكية منتظمة",
          hubs: "ميناء طنجة المتوسط ↔ المنطقة الحرة ↔ القنيطرة AFZ ↔ ميناء الدار البيضاء",
          cargo: "حاويات 20 و 40 قدم، كابلات السيارات وسلاسل التزويد الفوري (JIT).",
          notes: "احترام صارم لمواعيد المصانع، إجراءات الموانئ (مارسا ماروك / APM) وتأمين الحاويات.",
        },
      ],
      mapHint: "اضغط على أي خط لعرض تفاصيل المسار على الخريطة",
    },
    experience: {
      eyebrow: "المسار المهني",
      title: "خبرة ميدانية موثقة",
      items: [
        {
          period: "2021 — الآن",
          role: "سائق شاحنات دولي TIR (صنف EC)",
          company: "شركة Trans-Maghreb & Europe Logistics",
          location: "طنجة المتوسط / أوروبا",
          highlights: [
            "رحلات منتظمة بين المغرب وإسبانيا وفرنسا بالمقطورات المبردة والمغطاة.",
            "إدارة شاملة لوثائق الشحن الدولية (CMR، دفتر TIR، وتقارير الحرارة).",
            "تحقيق نسبة التزام بالمواعيد بلغت 99.4% وتقييم سياقة اقتصادية يفوق 92/100.",
          ],
        },
        {
          period: "2017 — 2021",
          role: "سائق وزن ثقيل للمسافات الطويلة (وطني)",
          company: "شركة Atlas Freight & Distribution",
          location: "الدار البيضاء / أكادير",
          highlights: [
            "نقل البضائع بين الدار البيضاء، أكادير، مراكش، وجدة والعيون.",
            "الشحن والتفريغ المتعدد وتأمين الحمولات وفق المعايير المهنية.",
            "سجل نظيف بصفر حوادث مسؤولة على مسافة تفوق 480,000 كلم.",
          ],
        },
        {
          period: "2014 — 2017",
          role: "سائق حاملات الحاويات والشحن المينائي",
          company: "شركة Maghreb Portuaire Transport",
          location: "ميناء طنجة المتوسط / الدار البيضاء",
          highlights: [
            "نقل الحاويات البحرية 20 و 40 قدم بين المحطات المينائية والمناطق الصناعية الحرة.",
            "مناورات دقيقة في المساحات الضيقة مع احترام قوانين السلامة المينائية HSE.",
            "تتبع يومي دقيق للصيانة الوقائية للشاحنات والمقطورات.",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "التواصل والتوظيف",
      title: "جاهز للانطلاق ضمن أسطولكم.",
      subtitle:
        "شركة نقل، وسيط شحن أو مدير أسطول؟ تواصل معي مباشرة عبر واتساب، الهاتف أو البريد الإلكتروني.",
      phoneLabel: "الهاتف",
      emailLabel: "البريد الإلكتروني",
      baseLabel: "نقطة الانطلاق",
      whatsappBtn: "تواصل عبر واتساب",
      copySuccess: "تم النسخ!",
      formTitle: "إرسال عرض عمل أو رحلة",
      namePlaceholder: "الاسم أو اسم الشركة",
      companyPlaceholder: "نوع العمل (عقد دائم، دولي TIR، وطني...)",
      msgPlaceholder: "تفاصيل المسار، نوع الشاحنة، أو موعد البدء...",
      sendWhatsApp: "إرسال عبر واتساب",
      sendEmail: "إرسال عبر الإيميل",
    },
    footer: {
      rights: "بورتفوليو سائق مهني EC / TIR.",
      builtFor: "مصمم خصيصاً لقطاع النقل واللوجستيك.",
    },
  },
};
