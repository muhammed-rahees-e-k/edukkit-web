export const WHATSAPP_NUMBER = "919000000000"; // Replace with official Edukkit WhatsApp number before production

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SITE_COPY = {
  en: {
    tagline: "Education with Kit",
    heroBadge: "Practical STEM Learning • Electronics • Robotics • IoT",
    heroTitle: "Learn Technology by Building Real Things.",
    heroSubtitle:
      "Hands-on DIY electronics, Arduino, robotics, and IoT learning kits paired with guided courses and school workshops — built for curious students, educators, and makers.",
    ctaPrimary: "Explore DIY Kits",
    ctaSecondary: "Book a Workshop",
    audienceHeading: "Built for Every Stage of Hands-On Learning",
    featuredHeading: "Featured DIY Learning Kits",
    featuredSub:
      "Each kit arrives with tested components, step-by-step project guides, and guided support so learners build with confidence.",
    howItWorksHeading: "How Edukkit Works",
    whyHeading: "Why Students, Parents & Schools Choose Edukkit",
    labsHeading: "STEM Labs & Institutional Workshops",
    partnerHeading: "Bring Practical STEM Learning to Your Campus",
  },
  ml: {
    tagline: "കിറ്റിലൂടെ പഠിക്കാം — Education with Kit",
    heroBadge: "പ്രായോഗിക STEM പഠനം • ഇലക്ട്രോണിക്സ് • റോബോട്ടിക്സ് • IoT",
    heroTitle: "സ്വന്തമായി നിർമ്മിച്ച് സാങ്കേതികവിദ്യ പഠിക്കാം.",
    heroSubtitle:
      "വിദ്യാർത്ഥികൾക്കും സ്കൂളുകൾക്കും മേക്കർമാർക്കുമായി DIY ഇലക്ട്രോണിക്സ്, ആർഡ്വിനോ, റോബോട്ടിക്സ്, IoT പഠന കിറ്റുകളും ഗൈഡഡ് കോഴ്സുകളും പ്രായോഗിക വർക്ക്‌ഷോപ്പുകളും.",
    ctaPrimary: "DIY കിറ്റുകൾ കാണുക",
    ctaSecondary: "വർക്ക്‌ഷോപ്പ് ബുക്ക് ചെയ്യുക",
    audienceHeading: "ഏതൊരു പഠിതാവിനും അനുയോജ്യമായ പ്രായോഗിക പഠനം",
    featuredHeading: "പ്രധാന DIY പഠന കിറ്റുകൾ",
    featuredSub:
      "പരിശോധിച്ച ഘടകങ്ങളും ഘട്ടം ഘട്ടമായുള്ള പ്രോജക്ട് ഗൈഡുകളും സഹിതം ആത്മവിശ്വാസത്തോടെ നിർമ്മിക്കാൻ സഹായിക്കുന്ന കിറ്റുകൾ.",
    howItWorksHeading: "എഡ്യുക്കിറ്റ് എങ്ങനെ പ്രവർത്തിക്കുന്നു",
    whyHeading: "എന്തുകൊണ്ട് എഡ്യുക്കിറ്റ് തിരഞ്ഞെടുക്കണം",
    labsHeading: "STEM ലാബുകളും സ്കൂൾ വർക്ക്‌ഷോപ്പുകളും",
    partnerHeading: "നിങ്ങളുടെ ക്യാമ്പസിലേക്ക് പ്രായോഗിക STEM പഠനം എത്തിക്കൂ",
  },
};

export const AUDIENCES = [
  {
    id: "students",
    title: "Students & Parents",
    ageTag: "Ages 8–18+",
    description:
      "Screen-smart, hands-on DIY kits and beginner-friendly courses that turn curiosity into working circuits and robots.",
    cta: "Explore Kits & Courses",
    to: "/products",
    accent: "bg-[#EEF1FC] text-[#1E2B8F]",
  },
  {
    id: "schools",
    title: "Schools & Teachers",
    ageTag: "Grades 4–12",
    description:
      "Structured STEM workshops, activity modules, and turnkey STEM Lab setups aligned with practical curriculum goals.",
    cta: "Request Workshop Proposal",
    to: "/workshops",
    accent: "bg-[#FEF6D8] text-[#7A5B00]",
  },
  {
    id: "colleges",
    title: "Colleges & Polytechnics",
    ageTag: "Engineering & Diploma",
    description:
      "Technical bootcamps, embedded systems & IoT prototyping workshops, and guided project learning support.",
    cta: "Send Institutional Enquiry",
    to: "/services",
    accent: "bg-[#E6ECFF] text-[#192478]",
  },
  {
    id: "makers",
    title: "Hobbyists & Makers",
    ageTag: "Self-Paced Builders",
    description:
      "Reliable electronics, sensor modules, and robotics chassis kits ready for weekend builds and custom prototypes.",
    cta: "Browse Catalogue",
    to: "/products",
    accent: "bg-[#DCF5E8] text-[#146C43]",
  },
];

export const INNOVATION_SHOWCASE = [
  {
    id: "hands-on-electronics",
    title: "Solderless Circuit Building",
    description:
      "Students wire LEDs, buzzers, and light sensors safely on breadboards to see theory come alive.",
    image: "/images/hero-kit.jpg",
  },
  {
    id: "robotics-rover-builds",
    title: "Autonomous Robotics Rovers",
    description:
      "Hands-on 4WD chassis assembly, motor driver wiring, and ultrasonic obstacle-avoidance coding.",
    image: "/images/robotics-kit.jpg",
  },
  {
    id: "iot-sensor-nodes",
    title: "IoT & Smart Home Prototyping",
    description:
      "Connecting ESP32 Wi-Fi boards, OLED displays, and climate sensors to real-time dashboards.",
    image: "/images/iot-kit.jpg",
  },
  {
    id: "school-stem-labs",
    title: "School STEM Lab Workbenches",
    description:
      "Organized classroom hardware stations designed for collaborative team builds and workshops.",
    image: "/images/stem-workshop.jpg",
  },
  {
    id: "arduino-coding-camps",
    title: "Arduino & Sensor Bootcamps",
    description:
      "Guided microcontroller programming sessions helping learners bridge software logic with hardware.",
    image: "/images/hero-kit.jpg",
  },
  {
    id: "educator-enablement",
    title: "Educator & Mentor Orientation",
    description:
      "Equipping teachers and lab coordinators with structured guides to lead practical STEM sessions.",
    image: "/images/stem-workshop.jpg",
  },
];

export const AGE_KIT_LINES = [
  {
    id: "stem-solar-mechanics-kit",
    age: "Ages 8–13",
    title: "Solar & Mechanics",
    subtitle: "Explore & Discover",
    image: "/images/stem-workshop.jpg",
    bgClass: "from-[#1F9D68] to-[#146C43]",
    to: "/products/stem-solar-mechanics-kit",
  },
  {
    id: "electronics-explorer-kit",
    age: "Ages 9+",
    title: "Electronics Explorer",
    subtitle: "Circuits & Sensors",
    image: "/images/hero-kit.jpg",
    bgClass: "from-[#F2C92E] to-[#E0B319]",
    to: "/products/electronics-explorer-kit",
  },
  {
    id: "smart-rover-robotics-kit",
    age: "Ages 11+",
    title: "Robotics Rover",
    subtitle: "Build & Navigate",
    image: "/images/robotics-kit.jpg",
    bgClass: "from-[#1E2B8F] to-[#16206E]",
    to: "/products/smart-rover-robotics-kit",
  },
  {
    id: "arduino-maker-starter-kit",
    age: "Ages 12+",
    title: "Arduino Maker",
    subtitle: "Code & Control",
    image: "/images/hero-kit.jpg",
    bgClass: "from-[#394ED1] to-[#1E2B8F]",
    to: "/products/arduino-maker-starter-kit",
  },
  {
    id: "iot-smart-home-kit",
    age: "Ages 14+",
    title: "IoT & Smart Home",
    subtitle: "Connect & Automate",
    image: "/images/iot-kit.jpg",
    bgClass: "from-[#F5D247] to-[#D9AA14]",
    to: "/products/iot-smart-home-kit",
  },
  {
    id: "school-stem-labs",
    age: "Schools & Colleges",
    title: "STEM Lab Bundles",
    subtitle: "Classroom & Workshops",
    image: "/images/stem-workshop.jpg",
    bgClass: "from-[#16206E] to-[#2A3BB5]",
    to: "/products/school-stem-labs",
  },
];

export const CATEGORIES = [
  "All",
  "Electronics",
  "Arduino",
  "Robotics",
  "IoT",
  "STEM Activity Kits",
];

export const PRODUCTS = [
  {
    id: "junior-automation-kit",
    sku: "EDK-AU-101",
    name: "Junior Automation Kit",
    category: "Automation",
    level: "Beginner",
    ageGroup: "Ages 8+",
    price: "₹1,499",
    status: "Available • Enquiry Open",
    image: "/images/hero-kit.jpg",
    shortDesc:
      "A beginner-friendly automation learning kit designed to introduce young learners to basic electronics, sensors, circuits, and automation through exciting hands-on projects.",
    overview:
      "A beginner-friendly automation learning kit designed to introduce young learners to basic electronics, sensors, circuits, and automation through exciting hands-on projects.",
    outcomes: [
      "Understand basic electronics, sensors, and simple automation logic",
      "Build safe, solderless circuits with lights, buzzers, and triggers",
      "Gain hands-on confidence with real-world STEM mini-projects",
    ],
    components: [
      "Solderless Breadboard & Power Module",
      "Light, Motion & Proximity Sensors",
      "Assorted LEDs, Buzzer, Resistors & Jumper Wires",
      "Illustrated Step-by-Step Project Guide",
    ],
    specs: {
      "Power Supply": "5V USB / 9V Battery",
      "Soldering Required": "No (Beginner Safe)",
      "Learning Focus": "Sensors, Circuits & Automation",
    },
    safety: "Low-voltage DC operation (5V–9V). Adult supervision recommended for ages under 10.",
  },
  {
    id: "otto-robot-kit",
    sku: "EDK-RB-201",
    name: "Otto Robot Kit",
    category: "Robotics",
    level: "Beginner – Intermediate",
    ageGroup: "Ages 10+",
    price: "₹2,799",
    status: "Available • Enquiry Open",
    image: "/images/otto-robot-kit.jpg",
    shortDesc:
      "Build your own interactive walking robot with the Otto Robot Kit. Learn robotics, servo motor control, programming, and basic mechanical movements through practical assembly.",
    overview:
      "Build your own interactive walking robot with the Otto Robot Kit. Learn robotics, servo motor control, programming, and basic mechanical movements through practical assembly.",
    outcomes: [
      "Assemble a bipedal walking robot body and mechanical joints",
      "Calibrate and control multiple SG90 servo motors",
      "Program walking gaits, dances, and obstacle responses",
    ],
    components: [
      "3D/Molded Otto Robot Body & Leg Parts",
      "4x Micro Servo Motors (SG90) & Mounting Hardware",
      "Microcontroller Shield + Ultrasonic Sensor + Buzzer",
      "USB Cable, Battery Pack & Assembly Manual",
    ],
    specs: {
      "Actuators": "4x Servo Motors (Bipedal Motion)",
      "Programming": "Block-Based & Arduino C/C++",
      "Learning Focus": "Robotics, Servos & Mechanical Motion",
    },
    safety: "Ensure servo horns are centered before powering on to prevent mechanical binding.",
  },
  {
    id: "soccer-robot-kit",
    sku: "EDK-RB-302",
    name: "Soccer Robot Kit",
    category: "Robotics",
    level: "Intermediate",
    ageGroup: "Ages 11+",
    price: "₹3,299",
    status: "Available • Enquiry Open",
    image: "/images/soccer-robot-kit.jpg",
    shortDesc:
      "Build and control your own soccer-playing robot. Explore robotics, motor control, wireless operation, and mechanical design through an exciting robot football experience.",
    overview:
      "Build and control your own soccer-playing robot. Explore robotics, motor control, wireless operation, and mechanical design through an exciting robot football experience.",
    outcomes: [
      "Design and assemble a high-agility soccer robot chassis with ball-pusher/kicker",
      "Wire DC gear motors and motor drivers for fast directional control",
      "Operate the robot wirelessly for team robot football matches",
    ],
    components: [
      "Soccer Robot Chassis + Front Dribbler/Kicker Bumper",
      "High-Torque BO Gear Motors, Wheels & Motor Driver",
      "Wireless Controller / Bluetooth Module & Battery Pack",
      "Fasteners, Mini Football & Competition Setup Guide",
    ],
    specs: {
      Drive: "High-Agility Differential Drive",
      Control: "Wireless / Bluetooth Remote Control",
      "Learning Focus": "Motor Control, Wireless & Mechanical Design",
    },
    safety: "Keep fingers clear of rotating wheels and gears during testing and matches.",
  },
  {
    id: "electronics-explorer-kit",
    sku: "EDK-EL-101",
    name: "Edukkit Electronics Explorer Kit",
    category: "Electronics",
    level: "Beginner",
    ageGroup: "Ages 9+",
    price: "₹1,299",
    status: "Available • Enquiry Open",
    image: "/images/hero-kit.jpg",
    shortDesc:
      "Build 15+ foundational circuits with breadboards, LEDs, buzzers, LDRs, and transistors—no soldering required.",
    overview:
      "Designed for first-time builders, the Electronics Explorer Kit introduces current, voltage, resistance, sensors, and logic through safe, solderless breadboard experiments.",
    outcomes: [
      "Understand breadboard connections, polarity, and series/parallel circuits",
      "Build automatic night lamps, water-level alarms, and touch switches",
      "Read basic circuit schematics with confidence",
    ],
    components: [
      "400-pin Solderless Breadboard",
      "Assorted LEDs, Resistors, Capacitors & Transistors",
      "LDR Light Sensor, Thermistor & Active Buzzer",
      "9V Battery Snap, Jumper Wires & Printed Illustrated Guide",
    ],
    specs: {
      "Power Supply": "9V Battery / USB Power Module",
      "Soldering Required": "No (Plug-and-Play Breadboard)",
      "Projects Included": "15 Guided Experiments",
    },
    safety: "Low-voltage DC operation (5V–9V). Adult supervision recommended for ages under 10.",
  },
  {
    id: "arduino-maker-starter-kit",
    sku: "EDK-AR-201",
    name: "Arduino Maker Starter Kit",
    category: "Arduino",
    level: "Beginner – Intermediate",
    ageGroup: "Ages 12+",
    price: "₹2,499",
    status: "Available • Enquiry Open",
    image: "/images/hero-kit.jpg",
    shortDesc:
      "Learn C/C++ embedded programming and sensor interfacing with an Arduino-compatible board, ultrasonic sensor, and servo.",
    overview:
      "Bridge software and hardware by writing real code that controls lights, motors, displays, and distance sensors.",
    outcomes: [
      "Write and upload Arduino sketches using the Arduino IDE",
      "Interface digital, analog, and PWM devices",
      "Build a smart distance indicator and servo gate controller",
    ],
    components: [
      "Arduino Uno R3 Compatible Board + USB Cable",
      "HC-SR04 Ultrasonic Sensor & SG90 Micro Servo",
      "16x2 LCD Display with I2C Module",
      "Breadboard, Potentiometer, Push Buttons & 40 Jumper Wires",
    ],
    specs: {
      Microcontroller: "ATmega328P (5V Logic)",
      "Programming": "Arduino IDE (C/C++) or Block-Based",
      "Projects Included": "12 Step-by-Step Projects",
    },
    safety: "Always disconnect USB before rewiring power pins.",
  },
  {
    id: "smart-rover-robotics-kit",
    sku: "EDK-RB-301",
    name: "4WD Smart Robotics Rover Kit",
    category: "Robotics",
    level: "Intermediate",
    ageGroup: "Ages 11+",
    price: "₹3,499",
    status: "Available • Enquiry Open",
    image: "/images/robotics-kit.jpg",
    shortDesc:
      "Assemble and program an obstacle-avoiding & line-following 4-wheel robot rover from scratch.",
    overview:
      "A complete mechanical + electronics robotics kit. Students assemble the chassis, wire motor drivers, calibrate IR & ultrasonic sensors, and program autonomous navigation.",
    outcomes: [
      "Assemble mechanical chassis, DC gear motors, and wheels",
      "Control motor speed and direction with an L298N driver",
      "Program autonomous obstacle avoidance and line following",
    ],
    components: [
      "4WD Acrylic/Composite Chassis + 4x BO Gear Motors & Wheels",
      "Programmable Controller Board + L298N Motor Driver",
      "Ultrasonic Sensor + 2x IR Line-Tracking Sensors",
      "Battery Holder, Fasteners, Screwdriver & Assembly Manual",
    ],
    specs: {
      Drive: "4-Wheel Differential Drive",
      "Sensors": "Ultrasonic + Dual IR Array",
      "Build Time": "2–3 Hours Guided Assembly",
    },
    safety: "Keep fingers clear of rotating wheels during motor testing.",
  },
  {
    id: "iot-smart-home-kit",
    sku: "EDK-IO-401",
    name: "IoT & Smart Home Sensor Kit",
    category: "IoT",
    level: "Intermediate – Advanced",
    ageGroup: "Ages 14+",
    price: "₹2,999",
    status: "Available • Enquiry Open",
    image: "/images/iot-kit.jpg",
    shortDesc:
      "Connect real-world temperature, soil moisture, and relay modules to Wi-Fi dashboards using ESP32.",
    overview:
      "Built for high school, college, and maker learners exploring connected devices, telemetry dashboards, and smart automation.",
    outcomes: [
      "Connect ESP32 to Wi-Fi and publish sensor readings",
      "Display live data on an OLED screen and web dashboard",
      "Automate alerts for smart agriculture and home monitoring",
    ],
    components: [
      "ESP32 Wi-Fi + Bluetooth Dev Board",
      "0.96\" I2C OLED Display & DHT11 Temp/Humidity Sensor",
      "Soil Moisture Sensor & 1-Channel 5V Relay Module",
      "Compartment Organizer Box, Breadboard & Jumper Wires",
    ],
    specs: {
      Connectivity: "Wi-Fi 802.11 b/g/n + BLE",
      "Operating Voltage": "3.3V Logic / 5V USB",
      "Relay Rating": "Demo Low-Voltage Control Only",
    },
    safety: "Do not connect mains AC voltage to the relay without certified adult/instructor supervision.",
  },
  {
    id: "stem-solar-mechanics-kit",
    sku: "EDK-ST-105",
    name: "Solar & Simple Machines Activity Kit",
    category: "STEM Activity Kits",
    level: "Beginner",
    ageGroup: "Ages 8–13",
    price: "₹999",
    status: "Available • Enquiry Open",
    image: "/images/stem-workshop.jpg",
    shortDesc:
      "Discover clean energy, gears, and motion by building a working solar mini-fan and solar racer.",
    overview:
      "A joyful, screen-free STEM activity kit ideal for younger learners and school classroom science activities.",
    outcomes: [
      "Explore how solar panels convert sunlight into electrical energy",
      "Experiment with gear ratios and mechanical motion",
      "Build 3 eco-engineering mini models",
    ],
    components: [
      "Mini 5V Solar Panel + Low-Current DC Motor",
      "Plastic Gear Set, Propeller & Wheels",
      "Pre-cut Wooden/Foam Structural Parts & Activity Booklet",
    ],
    specs: {
      "Age Group": "8–13 Years",
      "Power": "Solar Panel (Works in Direct Sunlight)",
      "Assembly": "Snap & Screw (No Soldering)",
    },
    safety: "Contains small parts; not suitable for children under 3 years.",
  },
  {
    id: "school-stem-labs",
    sku: "EDK-LAB-501",
    name: "School STEM & Robotics Lab Bundle",
    category: "STEM Activity Kits",
    level: "Institutional",
    ageGroup: "Schools & Colleges",
    price: "Custom Quote",
    status: "Enquiry & Proposal Stage",
    image: "/images/stem-workshop.jpg",
    shortDesc:
      "Turnkey classroom kit sets, workbench organizers, curriculum manuals, and teacher orientation for school & college labs.",
    overview:
      "Designed for schools, polytechnics, and innovation clubs, the STEM Lab Bundle equips multi-student batches with reusable electronics, Arduino, robotics, and IoT hardware.",
    outcomes: [
      "Equip 20–60+ students per session with organized, reusable kit trays",
      "Run structured weekly STEM club activities and annual science exhibitions",
      "Empower faculty with practical lab manuals and orientation sessions",
    ],
    components: [
      "Multi-Station Electronics, Arduino, Robotics & IoT Kit Sets",
      "Labelled Royal-Blue & Gold Classroom Storage Trays",
      "Printed Activity Manuals, Safety Guides & Teacher Orientation",
    ],
    specs: {
      "Batch Size": "Customizable (10 to 100+ Students)",
      "Support": "Faculty Orientation & Curriculum Guide",
      "Deployment": "Enquiry & Institutional Proposal",
    },
    safety: "All kits operate on safe low-voltage DC (5V–9V) with classroom safety checklists.",
  },
];

export const COURSES = [
  {
    id: "young-electronics-explorer",
    title: "Young Electronics Explorer",
    level: "Beginner",
    ageGroup: "Ages 9–13",
    duration: "4 Weeks (8 Sessions)",
    mode: "Online Live / Offline Lab",
    fee: "Enquire for Batch Fee",
    prerequisites: "No prior experience needed",
    summary:
      "A playful, hands-on introduction to electricity, sensors, and breadboard circuits using the Electronics Explorer Kit.",
    syllabus: [
      "Week 1: How Electricity Flows — LEDs, Resistors & Switches",
      "Week 2: Light & Sound — Buzzers, LDRs & Automatic Night Lamps",
      "Week 3: Smart Triggers — Transistors & Touch/Moisture Sensors",
      "Week 4: Mini Showcase — Design Your Own Alarm System",
    ],
    outcomes: [
      "Build 10+ working circuits independently",
      "Understand safe hardware handling and troubleshooting",
    ],
  },
  {
    id: "arduino-robotics-bootcamp",
    title: "Arduino & Robotics Builder Program",
    level: "Intermediate",
    ageGroup: "Ages 12–17",
    duration: "6 Weeks (12 Sessions)",
    mode: "Hybrid / School Partner Batch",
    fee: "Enquire for Batch Fee",
    prerequisites: "Basic computer familiarity",
    summary:
      "From blinking your first LED to programming an autonomous obstacle-avoiding rover with Arduino and sensors.",
    syllabus: [
      "Weeks 1–2: Microcontroller Basics, Digital I/O & Serial Monitor",
      "Weeks 3–4: Sensors & Actuators — Ultrasonic, IR & Servo Control",
      "Weeks 5–6: Robot Assembly, Motor Drivers & Autonomous Navigation",
    ],
    outcomes: [
      "Program Arduino in C/C++ from scratch",
      "Assemble and calibrate a working 4WD robotics rover",
    ],
  },
  {
    id: "iot-embedded-systems",
    title: "Practical IoT & Embedded Prototyping",
    level: "Advanced",
    ageGroup: "Ages 15+ & College",
    duration: "6 Weeks (18 Hours)",
    mode: "Offline / Institutional Cohort",
    fee: "Enquire for Batch Fee",
    prerequisites: "Basic programming logic helpful",
    summary:
      "Build connected sensor nodes with ESP32, live OLED displays, and cloud telemetry dashboards for real-world problem solving.",
    syllabus: [
      "Module 1: ESP32 Architecture & Wi-Fi Networking",
      "Module 2: Environmental & Smart Agriculture Sensors",
      "Module 3: Web Dashboards, Alerts & Relay Automation",
      "Module 4: Capstone Prototype & Documentation",
    ],
    outcomes: [
      "Deploy an end-to-end IoT monitoring prototype",
      "Gain practical hardware debugging skills for academic projects",
    ],
  },
];

export const WORKSHOPS = [
  {
    id: "school-stem-bootcamp",
    title: "1-Day Hands-On STEM & Robotics Bootcamp",
    audience: "School Students (Grades 5–10)",
    duration: "4–6 Hours (Single Day)",
    format: "On-Campus Practical Session",
    description:
      "Students work in small teams with Edukkit hardware kits to build, test, and demonstrate a working electronics or robotics mini-project in one energizing day.",
    outcomes: [
      "Spark curiosity through immediate hands-on success",
      "Introduce circuit logic, sensors, and teamwork",
    ],
  },
  {
    id: "arduino-iot-college",
    title: "2-Day Arduino & IoT Prototyping Workshop",
    audience: "College & Polytechnic Students",
    duration: "2 Days (12 Hours)",
    format: "On-Campus Technical Lab",
    description:
      "Intensive practical training covering microcontroller interfacing, sensor calibration, Wi-Fi telemetry, and rapid prototyping for mini-projects and hackathons.",
    outcomes: [
      "Hands-on familiarity with Arduino/ESP32 toolchains",
      "Complete a functional IoT sensor prototype during the workshop",
    ],
  },
  {
    id: "teacher-stem-fdp",
    title: "Educator Enablement & STEM Lab Orientation",
    audience: "School Teachers & Lab Coordinators",
    duration: "1–2 Days",
    format: "Faculty Training Session",
    description:
      "Equip teachers with practical confidence to run hands-on electronics and robotics activities, manage kit inventories, and guide student projects.",
    outcomes: [
      "Classroom-ready activity facilitation workflows",
      "Troubleshooting common hardware and coding issues",
    ],
  },
];

export const SERVICES = [
  {
    id: "stem-lab-setup",
    title: "School STEM & Robotics Lab Setup",
    stage: "Enquiry & Proposal Stage",
    scope:
      "Turnkey planning for school innovation labs including curated kit bundles, workbench layout recommendations, curriculum guides, and teacher orientation.",
    deliverables: [
      "Custom lab kit inventory matched to student strength",
      "Structured activity manuals & safety guidelines",
      "Faculty onboarding and periodic support options",
    ],
  },
  {
    id: "project-learning-support",
    title: "Guided Prototyping & Project Learning Support",
    stage: "Available for Students & Colleges",
    scope:
      "Mentored hardware and software guidance for school science exhibitions, polytechnic mini-projects, and engineering capstone prototypes.",
    deliverables: [
      "Component selection & architecture review",
      "Hands-on debugging and sensor integration mentoring",
      "Documentation and presentation readiness support",
    ],
  },
  {
    id: "custom-kit-bundling",
    title: "Custom & Bulk Educational Kit Supply",
    stage: "Institutional & Event Orders",
    scope:
      "Tailored component kits packed and labelled for school annual STEM programs, college workshops, science clubs, and CSR education initiatives.",
    deliverables: [
      "Pre-tested components with custom quantity packing",
      "Printed or digital quick-start activity sheets",
      "Dedicated institutional quotation and dispatch coordination",
    ],
  },
];

export const GALLERY_PROJECTS = [
  {
    id: "obstacle-rover",
    title: "Autonomous Obstacle-Avoiding Rover",
    category: "Robotics",
    learningArea: "Ultrasonic sensing, differential drive & motor control",
    image: "/images/robotics-kit.jpg",
    description:
      "A 4WD rover programmed to scan its path with an ultrasonic rangefinder and steer around obstacles automatically.",
  },
  {
    id: "smart-garden-node",
    title: "Smart Plant & Climate Monitor",
    category: "IoT",
    learningArea: "ESP32 Wi-Fi telemetry, soil moisture & OLED display",
    image: "/images/iot-kit.jpg",
    description:
      "Measures ambient temperature, humidity, and soil moisture, displaying live readings on a compact OLED and web dashboard.",
  },
  {
    id: "automatic-street-light",
    title: "LDR Automatic Streetlight Circuit",
    category: "Electronics",
    learningArea: "Analog voltage dividers, LDR & transistor switching",
    image: "/images/hero-kit.jpg",
    description:
      "A solderless breadboard project that switches LEDs on automatically at dusk using a light-dependent resistor.",
  },
  {
    id: "classroom-makerspace",
    title: "Modular School STEM Workbench",
    category: "STEM Labs",
    learningArea: "Collaborative hardware stations & organized kit trays",
    image: "/images/stem-workshop.jpg",
    description:
      "An organized multi-team workbench setup designed for safe, clutter-free classroom electronics and robotics sessions.",
  },
];

export const BLOG_POSTS = [
  {
    id: "why-hands-on-learning-matters",
    title: "Why Building Real Circuits Beats Memorizing Theory",
    category: "STEM Pedagogy",
    date: "2026-11-18",
    readTime: "4 min read",
    author: "Edukkit Editorial Team",
    excerpt:
      "When students wire their first working sensor or debug a motor driver, abstract science concepts click into place permanently.",
    content: [
      "In traditional classrooms, electronics and physics are often taught purely through diagrams on a board. Students memorize Ohm's Law or logic gates without ever seeing how a resistor protects an LED or how a sensor reacts to light.",
      "Hands-on kit-based learning flips that script. When a student plugs components into a breadboard, tests a circuit, and troubleshoots why an LED didn't light up, they develop genuine engineering intuition.",
      "At Edukkit, every kit and workshop is structured around small, achievable wins—building confidence step by step from simple circuits to programmable robots and connected IoT prototypes.",
    ],
  },
  {
    id: "first-arduino-project-guide",
    title: "Beginner's Guide: Choosing Your First Electronics or Arduino Kit",
    category: "Beginner Guides",
    date: "2026-11-04",
    readTime: "5 min read",
    author: "Edukkit Hardware Team",
    excerpt:
      "Not sure whether to start with a solderless electronics kit, Arduino, or a 4WD robotics rover? Here is a simple roadmap by age and interest.",
    content: [
      "Starting with hardware can feel overwhelming if you buy loose parts without a learning path. The best starter kit matches your current comfort level and includes clear project guides.",
      "For ages 8–12 or complete beginners, start with a solderless Electronics Explorer Kit. You'll learn polarity, switches, buzzers, and sensors without needing a laptop.",
      "Ready to code? Move to an Arduino Maker Starter Kit or a 4WD Robotics Rover Kit to combine logic, sensors, and motion.",
    ],
  },
  {
    id: "setting-up-school-stem-lab",
    title: "5 Essentials for a Practical School STEM Lab",
    category: "For Schools",
    date: "2026-10-21",
    readTime: "4 min read",
    author: "Edukkit Institutional Team",
    excerpt:
      "A great school STEM lab doesn't need expensive machinery on day one—it needs durable kits, organized storage, and empowered teachers.",
    content: [
      "Many schools hesitate to start a STEM lab because they assume it requires heavy infrastructure. In reality, modular electronics, robotics, and IoT kits can transform any classroom into an active makerspace.",
      "Key priorities include: reusable solderless components, labelled storage trays for quick cleanup, curriculum-aligned project guides, and practical orientation for teachers.",
    ],
  },
];
