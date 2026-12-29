import optim from "../../assets/optim.png"
import harmonic from "../../assets/harmonic.png"
import regulator from "../../assets/regulator.png"

export const circutorProducts = [
  // OPTIM 5 P&P-70-440//
  {
    id: "OPTIM 5 P&P-70-440",
    brand: "CIRCUTOR",
    name: "OPTIM 5 P&P-70-440",
    category: "",
    shortDescription:
      "The Circutor OPTIM 5 P&P-70-440 is a compact 70 kvar automatic capacitor bank featuring Plug & Play technology for efficient industrial power factor correction and energy savings.",
    image: optim,
    description:
      "The OPTIM P&P series automatic capacitor bank units have been designed for the automatic compensation of reactive energy in networks with fluctuating load levels and power variations during seconds, by switching operations carried out by contactors.",
  specifications: {
      "Voltage"     : "434V",
      "Reinforcement Voltage" : "440V",
      "Surge"       : "10% 8h over 24h 15% up to 15 min over 24 hours 20% up to 5 min over 24 hours 30% up to 1 min over 24 hours",
      "Manoeuvre Voltage" : "contactors 230V",
      "Tolerance C" : "-5% / 10%"
    },
    features: [
     "Reactive energy regulator, Computer C Wi-Fi, with digital indication and 6 or 12 relay outputs according to type.",
     "Manual circuit breaker at capacitor bank header. Circuit breaker at capacitor bank header Circuit breaker + earth leakage protection at capacitor bank header. Forced ventilation unit + thermostat. Polycarbonate plate to avoid direct exposure. 400/230 V autotransformer (included in OPTIM 8, 9, 8L, 14L, and 16L) Regulator with built-in network analyser and three-phase Computer SMART III measurement. Other frequencies, consult.",
    ],
  },

  //LC L36-40A-480//
  {
    id: "LC L36-40A-480",
    brand: "CIRCUTOR",
    name: "LC L36-40A-480",
    category: "",
    shortDescription:
      "The Circutor LC L36-40A-480 is a 40A, 480V passive LCL harmonic filter. It is specifically engineered to reduce current wave distortion and eliminate harmful harmonics from 6-pulse power converters like variable speed drives and UPS systems.",
    image: harmonic,
    description:
      "The Circutor LC L36-40A-480 is a 480V passive LCL harmonic filter designed for 6-pulse power converters like VFDs and UPS systems. Connected to the converter's input, it effectively absorbs current distortion, delivers 11.38 kvar of power, and fits OPTIM5 cabinets to ensure compliance with IEC 61000-3-4 standards.",
  specifications: {
     "Nominal Voltage"    : "400 Vca / 480 Vca F-F",
     "Frequency"          : "60Hz",
     "Temperature "       : "+35ºC",
     "Size "              : "460 x 930 x 230 (mm)",
     "Standards"          : "UNE-EN 60439, UNE-EN60831, IEC 61000-6-3, IEC 61000-6-4,Class A",
    },
    features: [
     "Passive LCL filter (Series-parallel inductor and capacitor combination",
     "40 A load current",
     "480V AC operational voltage at 60 Hz",
     "Designed for OPTIM5 enclosures",
     "Complies with IEC 61000-3-4 power quality standards",
    ],
  },

  //Computer PV 12//
  {
    id: "Computer PV 12",
    brand: "CIRCUTOR",
    name: "Computer PV 12",
    category: "",
    shortDescription:
      "The Circutor Computer PV 12 is a 12-step reactive energy regulator tailored for solar PV self-consumption installations.",
    image: regulator,
    description:
      "The Circutor Computer PV 12 is an automatic power factor regulator built for facilities with photovoltaic generation and multi-source power networks. It monitors grid \(\cos \varphi\) using True RMS measurement, combines readings across up to three independent energy sources, and includes leakage current detection.",
  specifications: {
     "Nominal Voltage"    : "100...520V",
     "Frequency"          : "50...60 Hz",
     "Consumption"        : "CAT III 300V",
     "Protection Class"   : "IP 51 (Front), IP 31 (unmounted)",
     "Standards"          : "IEC 61010, IEC 61000-6-2, IEC 61000-6-4, Medidas conforme a : IEC 61557-12",
    },
    features: [
     "12 relay steps for automatic capacitor bank switching.",
     "Specifically designed for photovoltaic (PV) self-consumption and multi-source energy installations.",
     "Measures True RMS values from up to 3 independent current inputs and sums them into a total reading.",
     "Includes a dedicated input for earth leakage current (IΔ n) monitoring.",
     "Built-in RS-485 serial communication port.",
     " Universal AC supply from 100 to 520 V AC.",
    ],
  },
];