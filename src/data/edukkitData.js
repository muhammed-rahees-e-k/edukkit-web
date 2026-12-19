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
    image: "/images/showcase-electronics.jpg",
  },
  {
    id: "robotics-rover-builds",
    title: "Autonomous Robotics Rovers",
    description:
      "Hands-on 4WD chassis assembly, motor driver wiring, and ultrasonic obstacle-avoidance coding.",
    image: "/images/showcase-classroom-build.jpg",
  },
  {
    id: "iot-sensor-nodes",
    title: "IoT & Smart Home Prototyping",
    description:
      "Connecting ESP32 Wi-Fi boards, OLED displays, and climate sensors to real-time dashboards.",
    image: "/images/showcase-pcb-prototyping.jpg",
  },
  {
    id: "school-stem-labs",
    title: "School STEM Lab Workbenches",
    description:
      "Organized classroom hardware stations designed for collaborative team builds and workshops.",
    image: "/images/showcase-creative-lab.jpg",
  },
  {
    id: "arduino-coding-camps",
    title: "Arduino & Sensor Bootcamps",
    description:
      "Guided microcontroller programming sessions helping learners bridge software logic with hardware.",
    image: "/images/showcase-coding-camp.jpg",
  },
  {
    id: "educator-enablement",
    title: "Educator & Mentor Orientation",
    description:
      "Equipping teachers and lab coordinators with structured guides to lead practical STEM sessions.",
    image: "/images/showcase-workshop-mentor.jpg",
  },
];

export const AGE_KIT_LINES = [
  {
    id: "junior-automation-engineer",
    age: "Ages 8–13",
    title: "Junior Automation Engineer",
    subtitle: "Basic • Sensors and simple automation",
    image: "/images/stem-workshop.jpg",
    bgClass: "from-[#1F9D68] to-[#146C43]",
    to: "/products",
  },
  {
    id: "electronics-engineer",
    age: "Ages 9+",
    title: "Electronics Engineer",
    subtitle: "Foundation • Electronics and circuit building",
    image: "/images/hero-kit.jpg",
    bgClass: "from-[#F2C92E] to-[#E0B319]",
    to: "/products",
  },
  {
    id: "junior-robotics-engineer",
    age: "Ages 11+",
    title: "Junior Robotics Engineer",
    subtitle: "Intermediate • Robot building and programming",
    image: "/images/robotics-kit.jpg",
    bgClass: "from-[#1E2B8F] to-[#16206E]",
    to: "/products",
  },
  {
    id: "senior-robotics-engineer",
    age: "Ages 12+",
    title: "Senior Robotics Engineer",
    subtitle: "Advanced • Complex robotics and automation",
    image: "/images/hero-kit.jpg",
    bgClass: "from-[#394ED1] to-[#1E2B8F]",
    to: "/products",
  },
  {
    id: "iot-automation-engineer",
    age: "Ages 14+",
    title: "IoT Automation Engineer",
    subtitle: "Advanced • Connected devices and smart systems",
    image: "/images/iot-kit.jpg",
    bgClass: "from-[#F5D247] to-[#D9AA14]",
    to: "/products",
  },
  {
    id: "school-stem-labs",
    age: "Schools & Colleges",
    title: "STEM Lab Bundles",
    subtitle: "Classroom & Workshops",
    image: "/images/stem-workshop.jpg",
    bgClass: "from-[#16206E] to-[#2A3BB5]",
    to: "/workshops",
  },
];

export const CATEGORIES = [
  "All",
  "Robotics",
  "Electronics",
  "STEM Activity Kits",
];

export const PRODUCTS = [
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
    id: "robotic-arm-kit",
    sku: "EDK-RB-303",
    name: "Robotic Arm Kit",
    category: "Robotics",
    level: "Intermediate",
    ageGroup: "Ages 11+",
    price: "₹2,999",
    status: "Available • Enquiry Open",
    image: "/images/robotic-arm-kit.jpg",
    shortDesc:
      "Design, assemble, and control your own robotic arm with this hands-on DIY robotics kit. Explore mechanical movements, servo motor control, and basic automation while learning how robotic arms are used in modern industries.",
    overview:
      "Design, assemble, and control your own robotic arm with this hands-on DIY robotics kit. Explore mechanical movements, servo motor control, and basic automation while learning how robotic arms are used in modern industries.",
    outcomes: [
      "Assemble multi-axis mechanical linkages and a functional gripper",
      "Calibrate and control servo motors for smooth pick-and-place motion",
      "Understand industrial automation and basic robotic arm kinematics",
    ],
    components: [
      "Laser-Cut / Molded Robotic Arm Chassis & Gripper Parts",
      "4x Servo Motors & Mounting Hardware",
      "Controller Board, Joystick / Potentiometer Control Module",
      "Jumper Wires, Power Adapter & Assembly Manual",
    ],
    specs: {
      "Axes": "4-DOF Multi-Joint Arm with Gripper",
      "Control": "Manual Joystick & Programmable Automation",
      "Learning Focus": "Mechanics, Servos & Industrial Automation",
    },
    safety: "Avoid forcing servo joints past their mechanical limits while powered on.",
  },
  {
    id: "spider-robo-kit",
    sku: "EDK-RB-304",
    name: "Spider Robo Kit",
    category: "Robotics",
    level: "Intermediate",
    ageGroup: "Ages 11+",
    price: "₹3,499",
    status: "Available • Enquiry Open",
    image: "/images/spider-robo-kit.jpg",
    shortDesc:
      "Build an exciting six-legged spider robot and explore the fascinating world of walking robotics. Learn how multiple motors work together to create coordinated movements and bring your robot to life.",
    overview:
      "Build an exciting six-legged spider robot and explore the fascinating world of walking robotics. Learn how multiple motors work together to create coordinated movements and bring your robot to life.",
    outcomes: [
      "Assemble a six-legged hexapod walking robot frame",
      "Synchronize multiple motors for coordinated walking gaits",
      "Explore bio-inspired robotics and multi-actuator control",
    ],
    components: [
      "Six-Legged Spider Robot Chassis & Leg Linkages",
      "Multi-Motor / Servo Drive Set & Hardware Fasteners",
      "Microcontroller Driver Board & Battery Pack",
      "USB Cable & Step-by-Step Assembly Guide",
    ],
    specs: {
      "Locomotion": "Six-Legged Hexapod Walking Gait",
      "Actuation": "Coordinated Multi-Motor Control",
      "Learning Focus": "Walking Robotics & Synchronization",
    },
    safety: "Keep fingers clear of moving leg joints during calibration and testing.",
  },
  {
    id: "bluetooth-speaker-powerbank-kit",
    sku: "EDK-EL-202",
    name: "Bluetooth Speaker & Mini Powerbank Kit",
    category: "Electronics",
    level: "Beginner – Intermediate",
    ageGroup: "Ages 10+",
    price: "₹1,799",
    status: "Available • Enquiry Open",
    image: "/images/bluetooth-speaker-powerbank-kit.jpg",
    shortDesc:
      "Create your own portable Bluetooth speaker with an integrated mini powerbank. Explore audio electronics, Bluetooth connectivity, rechargeable battery systems, and basic power management through an exciting DIY electronics project.",
    overview:
      "Create your own portable Bluetooth speaker with an integrated mini powerbank. Explore audio electronics, Bluetooth connectivity, rechargeable battery systems, and basic power management through an exciting DIY electronics project.",
    outcomes: [
      "Wire and test a Bluetooth audio receiver and amplifier module",
      "Build a rechargeable battery system with USB powerbank output",
      "Understand audio electronics and safe power management",
    ],
    components: [
      "Bluetooth Audio Receiver & Amplifier Module",
      "Speaker Driver & Custom Enclosure Parts",
      "Rechargeable Li-ion Battery Pack & Charging/Powerbank Module",
      "Connecting Wires, Switch & Assembly Guide",
    ],
    specs: {
      "Connectivity": "Wireless Bluetooth Audio",
      "Power Output": "Integrated 5V USB Mini Powerbank",
      "Learning Focus": "Audio Electronics & Power Management",
    },
    safety: "Verify battery polarity before connecting the charging and powerbank module.",
  },
  {
    id: "solar-emergency-kit",
    sku: "EDK-ST-201",
    name: "Solar Emergency Kit",
    category: "STEM Activity Kits",
    level: "Beginner",
    ageGroup: "Ages 9+",
    price: "₹1,299",
    status: "Available • Enquiry Open",
    image: "/images/solar-emergency-kit.jpg",
    shortDesc:
      "Build a solar-powered emergency lighting system and discover how sunlight can be converted into useful electrical energy. Learn about solar panels, rechargeable batteries, LED lighting, and automatic lighting systems.",
    overview:
      "Build a solar-powered emergency lighting system and discover how sunlight can be converted into useful electrical energy. Learn about solar panels, rechargeable batteries, LED lighting, and automatic lighting systems.",
    outcomes: [
      "Convert sunlight into electrical energy using a solar panel",
      "Store solar energy in a rechargeable battery for emergency use",
      "Build an LED lighting circuit with automatic switching concepts",
    ],
    components: [
      "Mini Solar Panel & Rechargeable Battery Pack",
      "High-Brightness LED Lamp Module & Charge Controller",
      "Light-Sensing / Automatic Switching Components & Enclosure",
      "Connecting Wires & Illustrated Project Manual",
    ],
    specs: {
      "Energy Source": "Solar Panel + Rechargeable Battery",
      "Lighting": "High-Efficiency LED Array",
      "Learning Focus": "Solar Energy & Automatic Lighting",
    },
    safety: "Low-voltage DC circuit. Do not short-circuit battery terminals.",
  },
  {
    id: "solar-powerbank-kit",
    sku: "EDK-ST-202",
    name: "Solar Powerbank Kit",
    category: "STEM Activity Kits",
    level: "Beginner – Intermediate",
    ageGroup: "Ages 10+",
    price: "₹1,599",
    status: "Available • Enquiry Open",
    image: "/images/solar-powerbank-kit.png",
    shortDesc:
      "Design and assemble your own solar-powered portable powerbank. Understand how solar energy is harvested, stored in rechargeable batteries, and converted into regulated power for electronic devices.",
    overview:
      "Design and assemble your own solar-powered portable powerbank. Understand how solar energy is harvested, stored in rechargeable batteries, and converted into regulated power for electronic devices.",
    outcomes: [
      "Harvest solar energy and regulate charging into a battery pack",
      "Convert stored battery voltage into regulated 5V USB output",
      "Understand portable renewable energy storage systems",
    ],
    components: [
      "Solar Charging Panel & Battery Charge Controller",
      "Rechargeable Battery Cell & 5V Boost Converter Module",
      "Portable Powerbank Casing, Switch & Indicator LEDs",
      "Wiring Harness & Step-by-Step Assembly Guide",
    ],
    specs: {
      "Input": "Solar Panel & USB Charging",
      "Output": "Regulated 5V USB Power",
      "Learning Focus": "Solar Harvesting & Voltage Regulation",
    },
    safety: "Check polarity carefully before connecting the battery to the boost and charging board.",
  },
  {
    id: "drone-kit",
    sku: "EDK-RB-401",
    name: "Drone Kit",
    category: "Robotics",
    level: "Intermediate – Advanced",
    ageGroup: "Ages 13+",
    price: "₹6,499",
    status: "Available • Enquiry Open",
    image: "/images/drone-kit.jpg",
    shortDesc:
      "Build your own quadcopter drone and explore the exciting world of aerial robotics. Learn about flight controllers, brushless motors, electronic speed controllers, stabilization, and wireless remote control.",
    overview:
      "Build your own quadcopter drone and explore the exciting world of aerial robotics. Learn about flight controllers, brushless motors, electronic speed controllers, stabilization, and wireless remote control.",
    outcomes: [
      "Assemble a quadcopter airframe, brushless motors, and propellers",
      "Configure a flight controller and electronic speed controllers (ESCs)",
      "Understand flight stabilization and wireless remote control",
    ],
    components: [
      "Quadcopter Frame, Landing Gear & Propeller Set",
      "4x Brushless Motors & Electronic Speed Controllers (ESCs)",
      "Flight Controller Board & Wireless Remote Transmitter/Receiver",
      "LiPo Battery Pack, Charger & Flight Setup Guide",
    ],
    specs: {
      "Airframe": "4-Rotor Quadcopter",
      "Propulsion": "Brushless Motors + ESCs",
      "Learning Focus": "Aerial Robotics, Stabilization & Flight Control",
    },
    safety: "Always remove propellers during bench testing and calibration; fly in open areas under supervision.",
  },
  {
    id: "robo-war-kit",
    sku: "EDK-RB-402",
    name: "Robo War Kit",
    category: "Robotics",
    level: "Beginner – Intermediate",
    ageGroup: "Ages 10+",
    price: "₹3,299",
    status: "Available • Enquiry Open",
    image: "/images/robo-war-kit.jpg",
    shortDesc:
      "Build your own Robo War combat bot and explore the exciting world of battle robotics! Learn about high-torque DC geared motors, electronic motor drivers, wireless 2.4GHz remote control, bumper ejection mechanics, chassis assembly, and battery power systems.",
    overview:
      "Build your own Robo War combat bot and explore the exciting world of battle robotics! Learn about high-torque DC geared motors, electronic motor drivers, wireless 2.4GHz remote control, bumper ejection mechanics, chassis assembly, and battery power systems.",
    outcomes: [
      "Assemble a rugged battle bot chassis with bumper ejection mechanics",
      "Wire high-torque DC geared motors and electronic motor drivers",
      "Operate and battle wirelessly using a 2.4GHz remote control system",
    ],
    components: [
      "Robo War Chassis, Bumper & Ejection Mechanism Parts",
      "High-Torque DC Geared Motors & Electronic Motor Driver",
      "Wireless 2.4GHz Remote Control Transmitter & Receiver",
      "Rechargeable Battery Power System & Assembly Guide",
    ],
    specs: {
      "Drive": "High-Torque DC Geared Motors",
      "Control": "Wireless 2.4GHz Remote Control",
      "Learning Focus": "Battle Robotics, Mechanics & Power Systems",
    },
    safety: "Keep fingers clear of rotating wheels and bumper ejection mechanisms during testing and battles.",
  },
  {
    id: "food-serving-robot-kit",
    sku: "EDK-RB-403",
    name: "Food Serving Robot Kit",
    category: "Robotics",
    level: "Beginner – Intermediate",
    ageGroup: "Ages 10+",
    price: "₹2,999",
    status: "Available • Enquiry Open",
    image: "/images/food-serving-robot-kit.jpg",
    shortDesc:
      "Build your own 3D-printed DIY food serving robot and explore the exciting world of smart automation! Learn about 2-wheel chassis balance, geared motors, ultrasonic sensors, motor drivers, battery power management, and tray stability.",
    overview:
      "Build your own 3D-printed DIY food serving robot and explore the exciting world of smart automation! Learn about 2-wheel chassis balance, geared motors, ultrasonic sensors, motor drivers, battery power management, and tray stability.",
    outcomes: [
      "Assemble a multi-tier 3D-printed 2-wheel chassis with caster balance and serving tray",
      "Wire geared motors, motor drivers, and an ultrasonic sensor for obstacle detection",
      "Manage battery power and tune movement for smooth tray stability",
    ],
    components: [
      "3D-Printed Multi-Tier Chassis, Serving Tray & Standoffs",
      "BO Geared Motors, Wheels, Caster & Motor Driver Module",
      "Microcontroller Board + Ultrasonic Sensor + Jumper Wires",
      "Battery Holder, Switch, Fasteners & Assembly Manual",
    ],
    specs: {
      "Drive": "2-Wheel Geared Drive + Front Caster",
      "Sensors": "Ultrasonic Obstacle Detection",
      "Learning Focus": "Smart Automation & Tray Stability",
    },
    safety: "Test tray stability with lightweight empty cups before carrying liquids.",
  },
];

export const COURSES = [
  {
    id: "junior-automation-engineer",
    title: "Junior Automation Engineer",
    level: "Basic",
    ageGroup: "Ages 8–13",
    duration: "4 Weeks (8 Sessions)",
    mode: "Online Live / Offline Lab",
    fee: "Enquire for Batch Fee",
    prerequisites: "No prior experience needed",
    summary:
      "Sensors and simple automation — a playful, hands-on introduction to how sensors detect light, motion, and proximity to trigger real-world automation.",
    syllabus: [
      "Week 1: Introduction to Sensors, Switches & Low-Voltage Power",
      "Week 2: Light & Motion Triggers — Automatic Lamps & Buzzers",
      "Week 3: Simple Automation Logic — Combining Inputs & Outputs",
      "Week 4: Mini Showcase — Build Your Own Smart Automation Project",
    ],
    outcomes: [
      "Understand how sensors and simple automation systems work",
      "Build safe, hands-on automation mini-projects independently",
    ],
  },
  {
    id: "electronics-engineer",
    title: "Electronics Engineer",
    level: "Foundation",
    ageGroup: "Ages 9+",
    duration: "4 Weeks (8 Sessions)",
    mode: "Online Live / Offline Lab",
    fee: "Enquire for Batch Fee",
    prerequisites: "No prior experience needed",
    summary:
      "Electronics and circuit building — master breadboards, LEDs, resistors, transistors, and practical circuit troubleshooting from the ground up.",
    syllabus: [
      "Week 1: Current, Voltage & Breadboard Circuit Fundamentals",
      "Week 2: Resistors, LEDs, Capacitors & Polarity Safety",
      "Week 3: Transistors, LDRs & Water-Level / Touch Alarm Circuits",
      "Week 4: Circuit Design Challenge & Hardware Debugging",
    ],
    outcomes: [
      "Build 10+ working breadboard circuits with confidence",
      "Read basic schematics and troubleshoot hardware connections",
    ],
  },
  {
    id: "junior-robotics-engineer",
    title: "Junior Robotics Engineer",
    level: "Intermediate",
    ageGroup: "Ages 11+",
    duration: "6 Weeks (12 Sessions)",
    mode: "Hybrid / School Partner Batch",
    fee: "Enquire for Batch Fee",
    prerequisites: "Basic electronics or computer familiarity",
    summary:
      "Robot building and programming — assemble wheeled and walking robots, wire motor drivers, and write code for autonomous movement.",
    syllabus: [
      "Weeks 1–2: Mechanical Chassis Assembly & Geared/Servo Motors",
      "Weeks 3–4: Microcontroller Programming, Ultrasonic & IR Sensors",
      "Weeks 5–6: Motor Drivers, Calibration & Autonomous Robot Tasks",
    ],
    outcomes: [
      "Assemble and wire a complete programmable robot",
      "Program obstacle avoidance, servo motion, and sensor-driven behavior",
    ],
  },
  {
    id: "senior-robotics-engineer",
    title: "Senior Robotics Engineer",
    level: "Advanced",
    ageGroup: "Ages 12+",
    duration: "6 Weeks (15 Sessions)",
    mode: "Offline / Hybrid Cohort",
    fee: "Enquire for Batch Fee",
    prerequisites: "Prior robotics or programming experience",
    summary:
      "Complex robotics and automation — engineer multi-axis robotic arms, hexapod walkers, battle bots, and wireless remote-controlled systems.",
    syllabus: [
      "Weeks 1–2: Multi-DOF Mechanics, Kinematics & High-Torque Actuators",
      "Weeks 3–4: Wireless 2.4GHz / Bluetooth Control & Motor Driver Tuning",
      "Weeks 5–6: Integrated Automation Systems & Capstone Robot Build",
    ],
    outcomes: [
      "Design and control multi-actuator robotic systems",
      "Integrate wireless control, power management, and mechanical precision",
    ],
  },
  {
    id: "iot-automation-engineer",
    title: "IoT Automation Engineer",
    level: "Advanced",
    ageGroup: "Ages 14+ & College",
    duration: "6 Weeks (18 Hours)",
    mode: "Offline / Institutional Cohort",
    fee: "Enquire for Batch Fee",
    prerequisites: "Basic programming logic helpful",
    summary:
      "Connected devices and smart systems — build ESP32 Wi-Fi sensor nodes, live OLED displays, and cloud telemetry dashboards for real-world automation.",
    syllabus: [
      "Module 1: ESP32 Architecture & Wi-Fi / BLE Networking",
      "Module 2: Environmental, Smart Home & Agriculture Sensors",
      "Module 3: Web Dashboards, Alerts & Relay Automation",
      "Module 4: Capstone Connected System & Documentation",
    ],
    outcomes: [
      "Deploy an end-to-end IoT monitoring and automation prototype",
      "Gain practical embedded debugging skills for academic & maker projects",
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
