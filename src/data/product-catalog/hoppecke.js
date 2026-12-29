import VLA from "../../assets/VLA.png"
import trak from "../../assets/trak.png"
import vrx from "../../assets/vrx.png"
import powergrid from "../../assets/powergrid.png"
import powervh from "../../assets/powervh.png"

export const hoppeckeProducts = [

{
  id: "Grid | Power VR X & VRX-FT",
  brand: "HOPPECKE",
  name: "Hoppecke Grid | Power VR X & VRX-FT",
  category: "",
  shortDescription:
    "Premium 12V VRLA AGM battery with 12+ years life, offering top or front terminal designs.",
  image: VLA,
  description:
    "The HOPPECKE grid | power VR X / VRX-FT is a compact, maintenance-free 12V VRLA AGM battery optimized for high-performance backup in UPS and telecom systems",
specifications: {
    "Battery Technology" : "Valve-Regulated Lead-Acid / Absorbent Glass Mat",
    "Nominal Voltage"    : "12V block",
    "Capacity Range"     : "-57 Ah to 170 Ah",
    "Design Life"        : "Up to 12 years",
    "Casing Material"    : "ABS (UL94-V-0 flame-retatdant standard)",
    "Primary Applications" : "Uninterruptible Power Supply, Telecom/BTS,Switchgear,Emergency Lighting",
  },
  features: [
    "Up to 15% increase in energy density and 2% in power density via thinner, noble grid electrodes.",
    "Optimized internal path delivers exceptional short-duration high-rate discharge efficiency.",
    "Sealed valve-regulated design (VRLA) eliminates the need for water refilling over its entire service life.",
    "Battery jars and covers comply with UL94 V-0 flammability ratings.",
    "Front-facing terminal architecture specifically sized to fit standard 19-inch and 23-inch cabinets and ETSI racks.",
  ],
},

//====TRAK | BLOC===
{
  id: "Trak | Bloc",
  brand: "HOPPECKE",
  name: "Hoppecke Trak | Bloc",
  category: "",
  shortDescription:
    "High-Perfomance 6V & 12V VRLA AGM traction battery with up to 1000 cycles.",
  image: trak,
  description:
    "The Hoppecke trak|bloc is a maintenance-free 6V/12V AGM battery engineered for demanding cyclic applications. Built with high-energy-density traction plates, it provides extended runtimes and vibration resistance for cleaning machines,aerial work platforms,and electric vehicles.",
specifications: {
    "battery Technology"    : "valve-regulated Lead-Acid / Absobent Glass Mat",
    "Nominal Voltage"       : "Available in 6V and 12V blocks",
    "Capacity Range"        : "From 50 Ah up to 231 Ah",
    "Max Depth of Discharge": "Recomended up to 80%",
    "Temperature"           : "-20 °C to +45 °C",
    "Primary Applications"  : "Floor Cleaning machines, aerial work platforms, AGVs, golf carts, and electric utility vehicles",
  },
  features: [
    "Specially engineered for intensive cyclic duty, delivering up to 1,000 cycles at 80% Depth of Discharge (DoD) for extended service life.",
    "Optimized battery internal structure provides up to 20% higher capacity within the same standardized outer dimensions.",
    "The fully sealed housing ensures complete protection against acid leakage and high resistance to severe shock and vibration.",
    "Low internal resistance delivers outstanding high-current efficiency, ensuring prolonged operating ranges for electric drivetrains.",
  ],
},

//====GRID|EXTREME VR===
{
  id: "Grid|Xtreme VR",
  brand: "HOPPECKE",
  name: "Hoppecke Grid|Xtreme",
  category: "",
  shortDescription:
    "The HOPPECKE grid | Xtreme VR is a high-performance Pure Lead AGM battery designed for critical backup power in data centers and telecom networks. It delivers exceptional power density, a 15-year design life, and reliable operation even under extreme temperatures.",
  image: vrx,
  description:
    "The HOPPECKE grid | Xtreme VR redefines backup power reliability with its innovative thin-plate pure lead (TPPL) technology. Engineered for data centers and telecommunications, this maintenance-free VRLA battery offers outstanding high-rate discharge efficiency and a long 15-year service life. Its compact design maximizes energy density while ensuring stable operation and easy maintenance in demanding backup environments.",
specifications: {
  "Battery Type"      : "Sealed,maintenance-free Pure Lead AGM battery",
  "Design Life"       : "Up to 15 years",
  "Operating Temperature" : "-40°C up to +55°C",
  "Design Options"    : "Available in Top Terminal and Front Terminal Version"
  },
  features: [
    "Thin plate technology maximizes electrode surface area for extra-high current discharge.",
    "Enhances charge acceptance and prevents thermal runaway effects.",
    "Allows quick, safe, and easy impedance measurements even during operation.",
    " Metal reinforcement that ensures dimensional stability at high temperatures.",
  ],
},

//===========GRID|POWER V H==============//
{
  id: "Grid|Power V H",
  brand: "HOPPECKE",
  name: "Hoppecke Grid|Power",
  category: "",
  shortDescription:
    "The HOPPECKE grid | power V H is a low-maintenance, vented lead-acid battery with liquid electrolyte, engineered with thin plates for low internal resistance.",
  image: powergrid,
  description:
    "The HOPPECKE grid | power V H is an innovative, low-maintenance vented lead-acid battery (VLA) designed for critical stationary applications requiring high-current performance. Featuring an advanced 3D structured electrode with thin positive and negative plates, this series significantly minimizes internal resistance to deliver exceptional discharge capability over short timeframes (ranging from 1 minute to 3 hours).",
specifications: {
  "Battery Type"      : "Vented Lead-Acid/Flooded",
  "Nominal Voltage"       : "2V per cell",
  "Capacity" : "120Ah to 4,140Ah",
  "Float Charge Voltage"    : "2.23V - 2.25V per cell"
  },
  features: [
    "Optimized for massive energy discharge in short timeframes (1 min to 3 hours).",
    "Uses thin plates and a 3D electrode design for maximum efficiency.",
    "Equipped with fully insulated HOPPECKE system connectors [Hoppecke Connectors].",
    "Features pocketed negative plates to prevent active material shedding.",
    "Housed in a tough, transparent SAN plastic container for quick fluid checks.",
  ],
},

//==== FNC =========//
{
  id: "Grid|Power V H",
  brand: "HOPPECKE",
  name: "Hoppecke Grid|Power",
  category: "",
  shortDescription:
    "The HOPPECKE grid | power V H bloc is a low-maintenance, vented stationary lead-acid battery (OGi bloc / OSP.XC series) engineered with liquid electrolyte and advanced positive grid plates.",
  image: powervh,
  description:
    "Specifically designed for high-current applications and critical backup operations, this battery features a robust 3D structured electrode layout. It provides exceptional power delivery during short-term discharges, a very long expected service life, and outstanding operational reliability under partial-cyclical usage.",
specifications: {
  "Battery Type"      : "Vented stationary lead-acid battery with liquid electrolyte",
  "Nominal Voltage"       : "2V per cell",
  "Capacity" : "120Ah to 4,140Ah",
  "Float Charge Voltage"    : "2.23V - 2.25V per cell"
  },
  features: [
    "Optimized for massive energy discharge in short timeframes (1 min to 3 hours).",
    "Uses thin plates and a 3D electrode design for maximum efficiency.",
    "Equipped with fully insulated HOPPECKE system connectors [Hoppecke Connectors].",
    "Features pocketed negative plates to prevent active material shedding.",
    "Housed in a tough, transparent SAN plastic container for quick fluid checks.",
  ],
},
];
