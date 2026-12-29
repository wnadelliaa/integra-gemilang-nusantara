import salicru from "../../assets/salicru-cube3.png"
import slcxtra from "../../assets/slc-xtra.png"
import slc4cube from "../../assets/slc4cube.png"
import dcpower from "../../assets/dcpower.png"
import avr3 from "../../assets/avr3.png"
import emi3 from "../../assets/emi3.png"
import bacs from "../../assets/bacs.png"
import monitoring from "../../assets/monitoring.png"
import center from "../../assets/center.png"

export const salicruProducts = [

//UPS SALICRU CUBE 3+
  {
    id: "Salicru SLC Cube3+",
    brand: "SALICRU",
    name: "UPS Salicru Cube3+",
    category: "",
    image: salicru,
    description:
      "Solusi UPS tiga fasa berteknologi on-line double-conversion dengan rentang kapasitas 7.5–200 kVA.",
    specifications: {
      "Type": "Online Double Conversion (VFI) with DSP control",
      "Input Power Factor Factor": "1",
      "Output Power Factor": "0.9",
      "Input Current Harmonic Distortion": "THDi <1%",
      "Output Voltage Distortion": "THDv <0.5%",
      "Online Mode Efficiency": "Up to 95%",
      "Smart Eco-Mode Efficiency": "Up to 98%",
      "Configuration": "Flexible input/output voltage configuration",
    },
    features: [
      "Designed to withstand any type of load",
      "Batt-Watch function for battery monitoring and care",
      "Very low input current harmonic distortion",
      "On-line mode efficiency up to 95%",
      "Smart Eco-mode efficiency up to 98%",
      "Very compact design with minimal footprint",
      "Parallel redundant configuration (N+1) for critical installations",
      "Bluetooth application display for Android",
      "SLC Greenergy solution",
    ],
    },

//UPS SALICRU CUBE 4
    {
    id: "Salicru SLC 4Cube",
    brand: "SALICRU",
    name: "UPS Salicru 4Cube",
    category: "",
    image: slc4cube,
    description:
      "Three-phase rack-mounted UPS designed to deliver reliable power protection for critical infrastructure, with capacities from 7.5 to 20 kVA. Power Range 7.5–20 kVA.",
    specifications: {
      "Type": "Online Double Conversion with DSP control",
      "Power Factor": "Input 1, Output 0.9",
      "Ultra-Low Distortion ": "THDi <1% (Input), THDv <0.5% (Output)",
      "High Efficiency": "Up to 95% (Online Mode), Up to 98% (Smart Eco-Mode)",
      "Flexibility": "Flexible input/output voltage configuration",
    },
    features: [
      "Designed to withstand any type of load",
      "Includes Batt-Watch function for battery monitoring and protection.",
      "Very small footprint to save physical space.",
      "Supports parallel redundant configuration (N+1) for critical systems",
      "Features a Bluetooth application display for Android",
      "Uses the SLC Greenergy solution",
    ],
    },

//RECTIFIER CHARGER DC-L POWER
    {
    id: "DC-L POWER",
    brand: "SALICRU",
    name: "Rectifier Charger DC-L POWER",
    category: "",
    image: dcpower,
    description:
      "Salicru DC POWER-L is a rugged, industrial-grade thyristor rectifier and battery charger (10 A - 800 A) engineered to deliver continuous, uncompromised DC power for critical infrastructure and heavy manufacturing.",
    specifications: {
      "Type": "Microprocessor-controlled thyristor rectifiers and chargers",
      "Current Range": "Covers from 10 A - 800 A",
      "Output Voltage": "Adjustable from 24 VDC to 220 VDC",
      "Output Accuracy": "±1% (Static), ±3% (Dynamic)",
      "Battery Support": "Sealed Lead-Acid and Nickel-cadmium (NiCd)",
    },
    features: [
      "Provides high-quality protection for critical DC loads in harsh industrial environments",
      "Fully digital control system for alarms, monitoring, and status indicators via display and LEDs",
      "Tailored charging profiles managed automatically by the controller for each battery type",
      "Systems can be fully tailored to meet specific project needs",
      "Heavy-duty design engineered to run for long operational periods with minimal attention"
    ],
    },

// SALICRU AVR
     {
    id: "Salicru RE3",
    brand: "SALICRU",
    name: "Electronic Voltage Stabilisers",
    category: "",
    image: avr3,
    description:
      " A high-speed, solid-state electronic voltage stabiliser with no moving parts, engineered to deliver ultra-fast voltage correction and energy efficiency for highly sensitive industrial and telecom loads.",
    specifications: {
      "Power Range": "Available from 300VA up to 150kVA",
      "Regulation Accuracy": "Pinpoint precision of better than ±2% ",
      "Ultra-Fast Response" : "Reaction and regulation speed under 100ms",
      "High Efficiency" : "Excellent performance exceeding 97% energy efficiency",
      "Voltage Flexibility" : "input margins from ±15% to ±30% with stable output configuration",
    },
    features: [
      "Built without moving mechanical parts for wear-free operation and high reliability",
      "Three-phase models feature fully independent regulation per phase to handle unbalanced loads safely",
      "Automatically guarantees uninterrupted power delivery to loads in the event of an internal fault",
      "Total output harmonic distortion is completely null",
      "Engineered as part of the SLC Greenergy solution to reduce thermal losses and footprint"
    ],
    },
// EMI 3
    {
    id: "Salicru EMi 3",
    brand: "SALICRU",
    name: "Electronic Voltage Stabilisers",
    category: "",
    image: emi3,
    description:
      " Salicru EMi3 is a heavy-duty servomotor voltage stabiliser (5 kVA to 5 MVA) designed to provide precise, continuous voltage regulation for large-scale industrial and infrastructure loads.",
    specifications: {
      "Power Range": "5kVA up to 5MVA",
      "High Precision": "Output voltage accuracy of <±1% ",
      "Regulation Margins" : " ±15% and ±30% input variations",
      "Zero Distortion" : "Total Harmonic Distortion (THDv) is completely unaffected (<0.2%)",
      "Output Power Factor" : "PF = 1",
    },
    features: [
      "Continuous and smooth regulation using motor-driven variable autotransformers",
      "Three-phase models handle unbalanced loads completely independently",
      "Outfitted with an LCD display, keypad, and Modbus/RS-485 interfaces",
      "Ideal for substations, medical equipment, lifts, and CNC machinery",
      "Available with integrated manual bypass, isolation transformers, and overload protection"
    ],
    },
// UPS SALICRU X-TRA
    {
    id: "Salicru SLC X-TRA",
    brand: "SALICRU",
    name: "UPS Salicru X-TRA",
    category: "",
    image: slcxtra,
    description:
      "UPS tiga fasa berteknologi double-conversion dengan kontrol DSP untuk perlindungan daya pada aplikasi kritis, tersedia dalam kapasitas 100 hingga 800 kVA.",
    specifications: {
      "Technology": "On-line double conversion with DSP control",
      "Input Power Factor": ">0.99",
      "Total Input Current Harmonic Distortion": "THDi <3%",
      "High Energy Efficiency": "95–96%",
      "Smart Eco-Mode Efficiency": ">98%",
      "Output Power Factor": "0.9",
      "Capacity Range":
      "100, 125, 160, 200, 250, 300, 400, 500, 600 and 800 kVA",
    },
    featureGroups: [
    {
      title: "Core Performance — SLC XTRA",
      items: [
      "On-line double conversion with DSP control",
      "Double input connection to increase availability",
      "Three-level IGBT rectifier technology",
      "Zig-zag transformer on the output inverter",
      "Parallel operation for redundancy or increased power capacity",
      "Compatible with generating sets",
      "Selectable Inverter / Smart Eco-mode operation",
      "Designed to support loads with PF = 0.9",
      ],
    },
    {
      title: "Advanced Features — SLC XTRA",
      items: [
      "Batt-Watch battery monitoring and care",
      "Calculates available backup time during long-term power failure",
      "Compact format to save installation space",
      "Easy installation, operation and maintenance",
      "Wide range of control and monitoring options",
      "Wide variety of available options",
      "SLC Greenergy solution",
      ],
    },
  ],
    },
  //BACS&#x20;
  {
    id: "BATTERY ANALYSIS AND CARE SYSTEM",
    brand: "SALICRU",
    name: "Battery Monitoring and Management System",
    category: "",
    image: bacs,
    description:
      "Salicru BACS is a smart battery monitoring and management system designed to track cell health and prevent unexpected failures through automated balancing.",
    specifications: {
      "System Capacity" : "up to 330 Battery modules across 10 paralele string via the BACS Webmanager",
      "Voltage Range" : "Operates within a power  supply voltage range of 9V - 30V",
      "High Compatibility" : "Seamlessly supports lead-acid (AGM,gel,open/sealed), nickel-based and lithium-ion batteries",
      "Integration " : "Replaces standard UPS SNMP adapters and features simple DIN rail installation",
    },
    features: [
      "Continuously monitors and equalizes charging voltages per cell to eliminate overcharging and sulphation",
      "Detects hidden battery defects early to guarantee 100% system availability",
      "Tracks surrounding factors including ambient temperature, humidity, and hydrogen gas accumulation",
      "Transmits real-time alarms via email, SMS, SNMP, Modbus, or network relay contacts",
    ],
    },
//MONITORING AND MANAGEMENT SYSTEM
    {
    id: "SOFTWARES USB/RS-232",
    brand: "SALICRU",
    name: "Management, Monitoring and orderly Shutdown",
    category: "",
    image: monitoring,
    description:
      "Salicru USB/RS-232 software for UPS monitoring, power management, and orderly computer shutdown to help protect data during power interruptions.",
      specifications: {
      "Product Type": "UPS Management and Monitoring Software",
      "Communication Interface": "USB / RS-232",
      "UPS Monitoring": "Monitors UPS operating conditions through a connected computer",
      "Shutdown Management": "Supports orderly computer shutdown during power interruptions",
},
      features: [
      "Monitors UPS operating conditions through USB or RS-232 communication",
      "Supports orderly computer shutdown to help prevent unexpected system interruptions",
      "Helps protect data during power outages, voltage peaks, and voltage drops",
      "Supports UPS management and power monitoring through a compatible computer connection",
],
    },
    {
    id: "DATA CENTER STRUCTURE",
    brand: "SALICRU",
    name: "Management, Monitoring and orderly Shutdown",
    category: "",
    image: center,
    description:
      "Salicru USB/RS-232 software for UPS monitoring, power management, and orderly computer shutdown to help protect data during power interruptions.",
      specifications: {
        "Product Type": "Data Center Infrastructure",
        "Core Components": "Servers, Storage, Networking, UPS, Security, and Monitoring Systems",
        "Scalability": "Modular Scalability",
        "Energy Management": "High Energy Efficiency",
        "Battery Management": "Advanced Battery Management",
        "Reliability": "Reliability and Redundancy",
        "Connectivity": "Connectivity and Remote Monitoring",
      },
      features: [
      "Modular scalability to support changing infrastructure requirements",
      "High energy efficiency for optimized data center operations",
      "Advanced battery management for UPS power protection",
      "Reliability and redundancy to support operational continuity",
      "Connectivity and remote monitoring for infrastructure management",
    ],
    },
];
