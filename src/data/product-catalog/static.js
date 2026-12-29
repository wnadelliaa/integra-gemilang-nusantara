
import ISTSA1 from "../../assets/ISTSA1.png";
import ISTSB1 from "../../assets/ISTSB1.png";
import ISTSB2 from "../../assets/ISTSB2.png";
import ISTSB4 from "../../assets/ISTSB4.png";
import ISTSF1 from "../../assets/ISTSF1.png";
import ISTSF3 from "../../assets/ISTSF3.png";

export const staticProducts = [
  // ISTS A1
  {
    id: "ISTS A1",
    brand: "STATIC POWER",
    name: "Rack Mounted ISTS A1",
    category: "Rack Mounted range",
    shortDescription:
      "A compact 1RU, 19-inch solid-state Static Transfer Switch for critical single-phase loads.",
    image: ISTSA1,
    description:
      "The iSTS A1 is the rack-mounted solid-state model designed for applications that need dependable transfer between power sources. Its multiple input and output configurations provide flexibility for rack-based critical equipment. Unlike the B models, the A1 does not include an integrated maintenance bypass or hot-socket power module.",
    specifications: {
      "Mounting" : "19-inch rack, 1RU height",
      "Input Voltage" : "115V or 230V ±10%",
      "Frequency" : "50Hz and 60Hz, ±10%",
      "Transfer Type" : "Break-Before-Make zero current transfer via Thyristors",
      "Dimensions" : "16A: 44 × 483 × 285 mm; 32A: 44 × 483 × 307 mm"
    },
    features: [
      "True solid-state, break-before-make transfer.",
      "Multiple input and output configurations for flexible deployment.",
      "Bi-color LED indicators for real-time status monitoring.",
      "one voltage-free general alarm indicator",
      "One voltage-free general alarm contact for remote monitoring.",
    ],
  },

  // ISTS B1
  {
    id: "ISTS B1",
    brand: "STATIC POWER",
    name: "Rack Mounted ISTS B1",
    category: "Rack Mounted range",
    shortDescription:
      "A 1RU, 19-inch rack-mounted Static Transfer Switch with maintenance bypass and hot-socket replaceable power module.",
    image: ISTSB1,
    description:
      "The iSTS B1 is designed for high-reliability rack applications. Its integrated maintenance bypass and field-replaceable power module help simplify maintenance and reduce repair time while supporting transfer between independent power sources.",
    specifications: {
      "Mounting" : "19-inch rack, 1RU height",
      "Current Rating" : "32A single-phase",
      "Frequency" : "50Hz / 60Hz, ±10%, auto detection", 
    },
    features: [
      "True solid-state, break-before-make transfer.",
      "Multiple input and output configurations for flexible deployment.",
      "Bi-color LED indicators for real-time status monitoring.",
      "one voltage-free general alarm indicator",
      "One voltage-free general alarm contact for remote monitoring.",
    ],
  },

  //ISTS B2
  {
    id: "ISTS B2",
    brand: "STATIC POWER",
    name: "Rack Mounted ISTS B2",
    category: "Rack Mounted range",
    shortDescription:
      "A 2RU, 19-inch rack-mounted Static Transfer Switch for higher-current single-phase or three-phase applications.",
      image: ISTSB2,
    description:
      "The iSTS B2 extends the rack-mounted range with higher current capacity and the same maintenance-oriented architecture found in the B series. It provides static transfer, a three-position maintenance bypass and a hot-socket replaceable power module.",
      specifications: {
        "Mounting" : "2RU, 19-inch rack",
        "Current Rating" : "125A maximum single-phase; 63A maximum three-phase",
        "Frequency" : "50Hz / 60Hz, ±10%, auto detection",
      },
      features: [
        "True solid-state, break-before-make transfer.",
        "Hot-socket replaceable power module for quick maintenance.",
        "Incoming source isolators",
        "preferred supply selection, source transfer selection and alarm-cancel controls",
      ],
  },

  //ISTS B4
  {
    id: "ISTS B4",
    brand: "STATIC POWER",
    name: "Rack Mounted ISTS B4",
    category: "Rack Mounted range",
    shortDescription:
      "A 4RU, 19-inch rack-mounted Static Transfer Switch for higher-current single-phase or three-phase applications.",
      image: ISTSB4,
    description:
      "The iSTS B4 is the highest-capacity model in the 19-inch rack-mounted range shown in the catalogue. It supports both single-phase and three-phase configurations and combines static transfer with an integrated maintenance bypass and replaceable power module.",
      specifications: {
        "Mounting" : "4RU, 19-inch rack",
        "Current Rating" : "250A maximum single-phase; 160A maximum three-phase",
        "Frequency" : "50Hz / 60Hz, ±10%, auto detection",
      },
      features: [
        "True solid-state, break-before-make transfer.",
        "Hot -socket replaceable power module for quick maintenance.",
        "Incoming source isolators",
        "preferred supply selection, source transfer selection and alarm-cancel controls",
      ],
  },

  //ISTS MODEL F
{
    id: "ISTS F1",
    brand: "STATIC POWER",
    name: "Wall-Mounted ISTS F1",
    category: "Wall Mounted range",
    shortDescription:
    "A compact wall-mounted Static Transfer Switch for single-phase loads up to 32A.",
    image: ISTSF1,
    description:
    "The iSTS F1 is the entry model in the Model F family. It provides static transfer for single-phase applications in a compact wall-mounted enclosure. Its passive cooling design and IP54 enclosure make it suitable for installations where reliability and environmental protection are important.",
    specifications: {
      "Current Rating" : "32A single-phase",
      "Voltage Rating" : "115V or 230V ±10%",
      "Frequency" : "50Hz / 60Hz, ±10%, auto detection",
     "Transfer" : "Break-before-make,zero-current Thyristors/ SCR",
    },
    features: [
      "Wall-mounted enclosure",
      "IP54 protection",
      "Passive cooling with no fans or moving parts",
      "Visual and audible alarms with bi-color LED indicators for transfer status and fault conditions",
    ],
  },

  // ISTS MODEL F3
  {
    id: "ISTS F3",
    brand: "STATIC POWER",
    name: "Wall-Mounted ISTS F3",
    category: "Wall Mounted range",
    shortDescription:
      "A wall-mounted Static Transfer Switch for medium-capacity single-phase and three-phase power systems.",
    image: ISTSF3,
    description:
      "The iSTS F3 is designed for installations requiring greater current capacity than the F1. It supports single-phase and three-phase configurations and provides a lockable maintenance bypass, passive cooling and the monitoring features of the Model F family.",
    specifications: {
      "Current Rating" : "125A maximum single-phase; 63A maximum three-phase",
      "Voltage Rating" : "Region-specific selectable voltage ±10%",
      "Frequency" : "50Hz / 60Hz, ±10%, auto detection",
     "Transfer" : "Break-before-make,zero-current Thyristors/ SCR",
    },
    features: [
      "Wall-mounted enclosure",
      "IP54 protection",
      "Passive cooling with no fans or moving parts",
      "Visual and audible alarms with bi-color LED indicators for transfer status and fault conditions",
    ],
  }
];