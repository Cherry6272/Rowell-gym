export interface ZoneData {
  id: string;
  name: string;
  code: string;
  capacity: string;
  areaSize: string;
  description: string;
  keyEquipment: string[];
  image: string;
}

export interface EquipmentItem {
  id: string;
  number: string;
  name: string;
  category: 'STRENGTH' | 'FREE WEIGHTS' | 'CARDIO' | 'FUNCTIONAL' | 'RECOVERY';
  zone: string;
  supplier: string;
  description: string;
  specs: { label: string; value: string }[];
  image: string;
}

export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  whatItIs: string;
  whoItsFor: string;
  howWeTrain: string;
  whatYouNeed: string;
  duration: string;
  intensity: 'HIGH' | 'MAXIMAL' | 'ADAPTIVE' | 'TECHNICAL';
  image: string;
}

export interface PersonItem {
  id: string;
  number: string;
  name: string;
  role: 'TRAINER' | 'ATHLETE' | 'COMMUNITY';
  specialty: string;
  experience: string;
  bio: string;
  focus: string[];
  image: string;
}

export interface MembershipPlan {
  id: string;
  code: string;
  name: string;
  price: string;
  period: string;
  tagline: string;
  popular?: boolean;
  features: { name: string; included: boolean }[];
  recommendedFor: string;
}

export interface JournalArticle {
  id: string;
  number: string;
  date: string;
  category: string;
  title: string;
  readTime: string;
  excerpt: string;
  author: string;
  content: string[];
  image: string;
}

export interface FacilityPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
}

export const rowellData = {
  name: "ROWELL FITNESS — THE TRAINING CLUB",
  tagline: "A PLACE TO TRAIN.",
  subTagline: "TRAIN. LIFT. MOVE. REPEAT.",
  established: "2024",
  location: "Metro Athletic District",
  address: "400 Athletic Way, Building 01, Metro District 10001",
  phone: "+1 (555) 019-7693",
  whatsapp: "+15550197693",
  email: "floor@rowellfit.com",
  instagram: "@rowellfitness",
  hours: {
    weekday: "05:00 — 23:00",
    saturday: "06:00 — 21:00",
    sunday: "07:00 — 20:00",
    holidays: "08:00 — 18:00"
  },
  stats: {
    trainingZones: "05",
    totalEquipment: "140+",
    barbellPlatforms: "08",
    floorSpaceSqFt: "14,500"
  },
  zones: [
    {
      id: "strength-bay",
      name: "STRENGTH & POWER RACK BAY",
      code: "ZONE 01",
      capacity: "24 ATHLETES",
      areaSize: "4,200 SQ FT",
      description: "Heavy lifting sanctuary featuring 8 full custom Eleiko power racks, calibrated weight plates, and dual competition bench setups.",
      keyEquipment: ["Eleiko Power Racks", "Calibrated Steel Plates", "Safety Squat Bars", "Competition Benches"],
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "free-weights",
      name: "DUMBBELL & DUMBBELL PLATFORM",
      code: "ZONE 02",
      capacity: "30 ATHLETES",
      areaSize: "3,500 SQ FT",
      description: "Full heavy dumbbell selection ranging from 2.5kg to 60kg, incline/decline heavy benches, and rubberized drop zone floors.",
      keyEquipment: ["Urethane Dumbbells (2.5-60kg)", "Adjustable Benches", "Preacher Curl Stations", "Heavy Cable Crossover"],
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "cardio-lab",
      name: "CONDITIONING & CARDIO LAB",
      code: "ZONE 03",
      capacity: "20 ATHLETES",
      areaSize: "2,800 SQ FT",
      description: "Engineered ergometer lab equipped with Concept2 Rowers, SkiErgs, BikeErgs, and curved manual treadmills for high-output conditioning.",
      keyEquipment: ["Concept2 Ergometers", "Assault AirBikes", "Woodway Curved Treadmills", "StairMaster 8 Series"],
      image: "https://images.unsplash.com/photo-1576678927484-cc909957088c?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "functional-turf",
      name: "FUNCTIONAL SPRINT & RIG TURF",
      code: "ZONE 04",
      capacity: "25 ATHLETES",
      areaSize: "2,500 SQ FT",
      description: "30-meter high-density sprint turf track with heavy prowler sleds, wall-mounted rig systems, kettlebells, and plyo boxes.",
      keyEquipment: ["30m Sprint Turf Track", "Weighted Prowler Sleds", "Cast Iron Kettlebells", "Soft Plyo Box Set"],
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "recovery-suite",
      name: "RECOVERY & MOBILITY CORNER",
      code: "ZONE 05",
      capacity: "12 ATHLETES",
      areaSize: "1,500 SQ FT",
      description: "Dedicated mobility space equipped with custom foam rollers, massage guns, bands, and cold compression therapy gear.",
      keyEquipment: ["Theragun Pro", "Hyperice Compression", "Mobility Racks", "Stretching Mats"],
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop"
    }
  ] as ZoneData[],

  equipment: [
    {
      id: "eq-01",
      number: "01",
      name: "ELEIKO XF POWER RACK",
      category: "STRENGTH",
      zone: "STRENGTH BAY",
      supplier: "ELEIKO SWEDEN",
      description: "Heavy-duty 3x3 Swedish steel power rack with integrated pull-up bars, safety spotter arms, and plate storage pegs.",
      specs: [
        { label: "STEEL GRADE", value: "3mm Swedish Structural Steel" },
        { label: "WEIGHT CAPACITY", value: "1,500 KG" },
        { label: "ATTACHMENTS", value: "J-Cups, Dip Bars, Landmine" }
      ],
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "eq-02",
      number: "02",
      name: "URETHANE DUMBBELL SET (2.5KG - 60KG)",
      category: "FREE WEIGHTS",
      zone: "FREE WEIGHTS",
      supplier: "IVANKO / HAMMER STRENGTH",
      description: "Commercial grade solid steel dumbbells encased in high-density polyurethane with knurled chrome handles.",
      specs: [
        { label: "INCREMENTS", value: "2.5kg to 60kg (2.5kg steps)" },
        { label: "COATING", value: "Impact-Resistant Urethane" },
        { label: "HANDLE", value: "Precision Knurled Ergonomic Steel" }
      ],
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "eq-03",
      number: "03",
      name: "DUAL ADAPTIVE CABLE COLUMN SYSTEM",
      category: "STRENGTH",
      zone: "FREE WEIGHTS",
      supplier: "CYBEX INTERNATIONAL",
      description: "Dual 100kg weight stack cable tower with 360-degree rotating pulleys for unrestricted functional movement patterns.",
      specs: [
        { label: "WEIGHT STACKS", value: "2x 100kg (1:2 ratio)" },
        { label: "PULLEY POSITIONS", value: "32 Vertical Adjustments" },
        { label: "CABLE SPEC", value: "Aircraft Grade Steel Cable" }
      ],
      image: "https://images.unsplash.com/photo-1598136490941-30d885318aba?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "eq-04",
      number: "04",
      name: "45-DEGREE HEAVY LEG PRESS PLATFORM",
      category: "STRENGTH",
      zone: "STRENGTH BAY",
      supplier: "HAMMER STRENGTH",
      description: "Industrial linear bearing 45-degree leg press with extra wide footplate for target quadriceps and glute isolation.",
      specs: [
        { label: "MAX LOAD", value: "800 KG" },
        { label: "TRACK SYSTEM", value: "Sealed Linear Bearings" },
        { label: "ANGLE", value: "45 Degree Fixed Mechanical Axis" }
      ],
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "eq-05",
      number: "05",
      name: "WOODWAY CURVED MANUAL TREADMILL",
      category: "CARDIO",
      zone: "CARDIO LAB",
      supplier: "WOODWAY USA",
      description: "Self-powered curved treadmill that mimics natural running biomechanics with zero motor friction or lag.",
      specs: [
        { label: "DRIVE SYSTEM", value: "100% Athlete Powered" },
        { label: "SURFACE", value: "Slat Belt Vulcanized Rubber" },
        { label: "SPEED LIMIT", value: "Unlimited Sprint Speed" }
      ],
      image: "https://images.unsplash.com/photo-1576678927484-cc909957088c?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "eq-06",
      number: "06",
      name: "CONCEPT2 PM5 ROWING ERGOMETER",
      category: "CARDIO",
      zone: "CARDIO LAB",
      supplier: "CONCEPT2 USA",
      description: "Gold standard air-resistance rower engineered for accurate metric output and intense interval training.",
      specs: [
        { label: "RESISTANCE", value: "Air Spiral Damper (1-10)" },
        { label: "MONITOR", value: "PM5 Bluetooth / ANT+" },
        { label: "FOOTREST", value: "Adjustable Flexfoot System" }
      ],
      image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "eq-07",
      number: "07",
      name: "PROWLER HEAVY HEAVY SLED & 30M TURF",
      category: "FUNCTIONAL",
      zone: "FUNCTIONAL TURF",
      supplier: "ROGUE FITNESS",
      description: "Dual-handle push/pull prowler sled built for high-effort anaerobic conditioning on thick sprint turf.",
      specs: [
        { label: "WEIGHT CAPACITY", value: "450 KG" },
        { label: "SKID PLATES", value: "Ultra-High Molecular Weight Polyethylene" },
        { label: "SURFACE", value: "Monofilament Sprint Turf" }
      ],
      image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "eq-08",
      number: "08",
      name: "ELEIKO SWEDISH COMPETITION BARBELLS",
      category: "STRENGTH",
      zone: "STRENGTH BAY",
      supplier: "ELEIKO",
      description: "Precision-engineered 20kg Olympic barbells crafted from Swedish spring steel with sharp 1.2 knurling.",
      specs: [
        { label: "TENSILE STRENGTH", value: "215,000 PSI" },
        { label: "ROTATION", value: "Dust-Proof Needle Bearings" },
        { label: "BAR WEIGHT", value: "20KG (Men's Spec)" }
      ],
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop"
    }
  ] as EquipmentItem[],

  programs: [
    {
      id: "prg-01",
      number: "01",
      title: "STRENGTH DEVELOPMENT",
      tagline: "BUILD MAXIMUM BARBELL POWER AND FORCE OUTPUT.",
      whatItIs: "A structured, progressive resistance system centered around fundamental compound lifts: Squat, Bench Press, Deadlift, and Overhead Press.",
      whoItsFor: "Lifters seeking measurable raw strength, improved bone density, and elite movement mechanics.",
      howWeTrain: "Periodized 4-week cycles focusing on force development, rated RPE progression, and video movement breakdown.",
      whatYouNeed: "Lifting belt, flat-soled shoes, chalk, and commitment to progressive overload.",
      duration: "60 MINUTES PER SESSION",
      intensity: "MAXIMAL",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "prg-02",
      number: "02",
      title: "HYPERTROPHY & MUSCLE BUILD",
      tagline: "TARGETED VOLUME TRAINING FOR LEAN TISSUE GROWTH.",
      whatItIs: "High-yield muscle building protocol combining heavy mechanical tension with controlled time-under-tension accessory work.",
      whoItsFor: "Athletes looking to gain functional muscle mass, symmetry, and joint resilience without metabolic burnout.",
      howWeTrain: "Push/Pull/Legs split utilizing power racks, heavy dumbbell columns, and specialized isolation cable setups.",
      whatYouNeed: "Hydration, logbook app, focus on eccentric control.",
      duration: "75 MINUTES PER SESSION",
      intensity: "HIGH",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "prg-03",
      number: "03",
      title: "ATHLETIC CONDITIONING",
      tagline: "HIGH-OUTPUT ANAEROBIC POWER AND STAMINA.",
      whatItIs: "Fast-paced group interval training utilizing air bikes, Concept2 rowers, ski ergs, prowler sleds, and plyometric hurdles.",
      whoItsFor: "Anyone looking to build bulletproof cardiovascular endurance, work capacity, and mental toughness.",
      howWeTrain: "Intervals, EMOMs (Every Minute On the Minute), and team sled relays in the Cardio Lab & Turf Track.",
      whatYouNeed: "Cross-training footwear, heart-rate monitor, high energy.",
      duration: "45 MINUTES PER SESSION",
      intensity: "MAXIMAL",
      image: "https://images.unsplash.com/photo-1576678927484-cc909957088c?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "prg-04",
      number: "04",
      title: "METABOLIC FAT LOSS",
      tagline: "HIGH DENSITY MOVEMENT MATRIX FOR RECOMPOSITION.",
      whatItIs: "Continuous resistance conditioning designed to maximize calorie output while preserving hard-earned skeletal muscle mass.",
      whoItsFor: "Individuals aiming to drop body fat percentage while improving functional athletic mobility.",
      howWeTrain: "Compound kettlebell circuits, bodyweight gymnastics, and short rest period resistance rounds.",
      whatYouNeed: "Towel, water, willingness to work at sustained high intensity.",
      duration: "50 MINUTES PER SESSION",
      intensity: "HIGH",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "prg-05",
      number: "05",
      title: "1-ON-1 PERSONAL TRAINING",
      tagline: "INDIVIDUALIZED PERFORMANCE ARCHITECTURE.",
      whatItIs: "Dedicated 1-on-1 coaching customized to your exact biomechanics, strength baseline, schedule, and athletic goals.",
      whoItsFor: "Athletes, beginners, or busy professionals requiring maximum efficiency, direct feedback, and accountability.",
      howWeTrain: "Biometric movement screen followed by customized program execution, nutrition guidance, and video analysis.",
      whatYouNeed: "Initial consultation and baseline readiness.",
      duration: "60 MINUTES PER SESSION",
      intensity: "ADAPTIVE",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop"
    }
  ] as ProgramItem[],

  people: [
    {
      id: "psn-01",
      number: "01",
      name: "ALEX VANCE",
      role: "TRAINER",
      specialty: "HEAD OF STRENGTH & OLYMPIC LIFTING",
      experience: "11 YEARS COACHING",
      bio: "Former national powerlifting competitor specializing in heavy barbell mechanics, force production, and technical lift diagnostics.",
      focus: ["Powerlifting", "Squat & Deadlift Diagnostics", "Force Output"],
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "psn-02",
      number: "02",
      name: "MARCUS COLE",
      role: "TRAINER",
      specialty: "ATHLETIC PERFORMANCE & CONDITIONING",
      experience: "8 YEARS COACHING",
      bio: "Ex-collegiate sprinter focused on energy system development, sprint mechanics, and high-intensity ergometer conditioning.",
      focus: ["Energy Systems", "Sprint Mechanics", "Concept2 Ergometers"],
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "psn-03",
      number: "03",
      name: "ELENA ROSTOVA",
      role: "TRAINER",
      specialty: "HYPERTROPHY & BODY RECOMPOSITION",
      experience: "9 YEARS COACHING",
      bio: "Specialist in biomechanics and structural hypertrophy. Helps athletes maximize muscle volume while staying injury-free.",
      focus: ["Hypertrophy", "Biomechanics", "Structural Balance"],
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "psn-04",
      number: "04",
      name: "SAMIRA KHAN",
      role: "TRAINER",
      specialty: "FUNCTIONAL MOBILITY & RECOVERY",
      experience: "7 YEARS COACHING",
      bio: "Focuses on joint mobility, tissue quality, post-training recovery protocols, and athletic injury prevention.",
      focus: ["Mobility", "Recovery Systems", "Tissue Integrity"],
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "psn-05",
      number: "05",
      name: "DANIEL PARK",
      role: "ATHLETE",
      specialty: "500KG POWERLIFTING TOTAL",
      experience: "MEMBER SINCE 2024",
      bio: "Regular on the Rowell strength floor. Built a 220kg deadlift in 14 months of structured training.",
      focus: ["Barbell Strength", "Consistent Floor Presence"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "psn-06",
      number: "06",
      name: "CHLOE THORNTON",
      role: "ATHLETE",
      specialty: "HYROX & ENDURANCE COMPETITOR",
      experience: "MEMBER SINCE 2024",
      bio: "Uses Zone 03 Erg Lab and Sprint Turf 5 mornings a week for high-output race preparation.",
      focus: ["Conditioning", "Ergometer Output"],
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop"
    }
  ] as PersonItem[],

  membership: [
    {
      id: "mem-gym",
      code: "01 / GYM",
      name: "FLOOR ACCESS",
      price: "$89",
      period: "/ MONTH",
      tagline: "PURE ACCESS TO THE TRAINING FLOOR.",
      popular: false,
      recommendedFor: "TRAIN SOLO",
      features: [
        { name: "Full Gym Floor Access", included: true },
        { name: "Eleiko Power Racks & Free Weights", included: true },
        { name: "Conditioning & Cardio Lab", included: true },
        { name: "Locker Rooms & Recovery Bay", included: true },
        { name: "Coaching Sessions", included: false },
        { name: "1-on-1 Personal Training", included: false }
      ]
    },
    {
      id: "mem-perf",
      code: "02 / PERFORMANCE",
      name: "PERFORMANCE CLUB",
      price: "$149",
      period: "/ MONTH",
      tagline: "FLOOR ACCESS PLUS STRUCTURED GROUP COACHING.",
      popular: true,
      recommendedFor: "TRAIN WITH COACHING",
      features: [
        { name: "Full Gym Floor Access", included: true },
        { name: "Eleiko Power Racks & Free Weights", included: true },
        { name: "Conditioning & Cardio Lab", included: true },
        { name: "Locker Rooms & Recovery Bay", included: true },
        { name: "Unlimited Small Group Coaching", included: true },
        { name: "1-on-1 Personal Training", included: false }
      ]
    },
    {
      id: "mem-pt",
      code: "03 / ATHLETE PRO",
      name: "PERSONAL ATHLETE",
      price: "$299",
      period: "/ MONTH",
      tagline: "UNLIMITED ACCESS WITH DEDICATED 1-ON-1 COACHING.",
      popular: false,
      recommendedFor: "TRAIN WITH A PERSONAL TRAINER",
      features: [
        { name: "Full Gym Floor Access", included: true },
        { name: "Eleiko Power Racks & Free Weights", included: true },
        { name: "Conditioning & Cardio Lab", included: true },
        { name: "Locker Rooms & Recovery Bay", included: true },
        { name: "Unlimited Small Group Coaching", included: true },
        { name: "4x Monthly 1-on-1 PT Sessions", included: true }
      ]
    }
  ] as MembershipPlan[],

  journal: [
    {
      id: "jrn-01",
      number: "ARTICLE / 001",
      date: "AUGUST 18, 2026",
      category: "STRENGTH SCIENCE",
      title: "THE BIOMECHANICS OF HEAVY BARBELL BACK SQUATS",
      readTime: "4 MIN READ",
      excerpt: "Why foot position, bar placement, and intra-abdominal pressure dictate your maximum squat output.",
      author: "ALEX VANCE",
      content: [
        "Heavy squatting is not merely a leg exercise; it is a full-body coordination event. At Rowell, we view the barbell as an instrument of mechanical efficiency.",
        "When setting up under an Eleiko barbell, center of mass alignment over the mid-foot is non-negotiable. Shifting forward loads the patellar tendon excessively, while shifting backward degrades bar velocity.",
        "To maximize force transfer: 1. Create a tight upper back shelf. 2. Take a 360-degree intra-abdominal breath into the belt. 3. Break simultaneously at the hip and knee."
      ],
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "jrn-02",
      number: "ARTICLE / 002",
      date: "AUGUST 12, 2026",
      category: "CONDITIONING",
      title: "ZONE 2 VS HIGH INTENSITY ERGOMETER PROTOCOLS",
      readTime: "5 MIN READ",
      excerpt: "How to balance low-intensity aerobic base building with high-velocity anaerobic intervals on Concept2 rowers.",
      author: "MARCUS COLE",
      content: [
        "Aerobic efficiency dictates how fast you recover between heavy sets. If your heart rate stays elevated for 5 minutes after a set of 5 deadlifts, your aerobic engine needs work.",
        "We recommend a 70/30 split: 70% of total cardio volume spent at Zone 2 (conversational pace) and 30% spent at maximal anaerobic effort."
      ],
      image: "https://images.unsplash.com/photo-1576678927484-cc909957088c?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "jrn-03",
      number: "ARTICLE / 003",
      date: "AUGUST 05, 2026",
      category: "EQUIPMENT FOCUS",
      title: "INSIDE THE ELEIKO SWEDISH STEEL CATALOGUE",
      readTime: "3 MIN READ",
      excerpt: "Why we selected 100% Swedish structural steel for the power racks and platforms at Rowell Fitness.",
      author: "ROWELL EDITORIAL",
      content: [
        "Equipment is not an afterthought. It dictates safety, tactile feel, and training confidence. Eleiko steel bars are stress-tested to 215,000 PSI, giving lifters unmatched whip and grip consistency."
      ],
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop"
    }
  ] as JournalArticle[],

  gallery: [
    {
      id: "gal-01",
      title: "THE MAIN TRAINING FLOOR",
      category: "TRAINING FLOOR",
      caption: "14,500 sq ft of high-performance rubberized flooring and Eleiko racks.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "gal-02",
      title: "URETHANE DUMBBELL BAY",
      category: "FREE WEIGHTS",
      caption: "Precision 2.5kg to 60kg dumbbell rack with heavy adjustable incline benches.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "gal-03",
      title: "ERGOMETER CONDITIONING LAB",
      category: "CARDIO",
      caption: "Concept2 Rowers, SkiErgs, and Woodway curved treadmills aligned for group work.",
      image: "https://images.unsplash.com/photo-1576678927484-cc909957088c?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "gal-04",
      title: "30M SPRINT & PROWLER TURF",
      category: "FUNCTIONAL",
      caption: "High-density turf track built for heavy prowler pushes and explosive acceleration.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "gal-05",
      title: "TACTILE GRIP & KNURLING DETAIL",
      category: "DETAIL",
      caption: "Chalked hands gripping an Eleiko 20kg Swedish spring steel barbell.",
      image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "gal-06",
      title: "ATHLETE IN MOTION",
      category: "PEOPLE",
      caption: "Maximal effort deadlift lockout on Zone 01 platform.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop"
    }
  ] as FacilityPhoto[]
};
