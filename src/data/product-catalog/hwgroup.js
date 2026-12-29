import perseus from "../../assets/perseus.png";
import energy242 from "../../assets/energy242.png";
import wire from "../../assets/wire.png";
import poseidon from "../../assets/poseidon.png";
import damocles from "../../assets/damocles.png";
export const hwgroupProducts = [
  {
    id: "hwgroup NB-2x1Wire",
    brand : "HWGROUP",
    name : "NB-2x1Wire",
    category : "",
    shortDescription :
    "The HW group NB-2x1Wire is a battery-powered NB-IoT cellular device with 2 RJ11 ports for connecting 1-Wire sensors and sending data to the SensDesk portal.",
    image : wire,
    description :
    "The HW group NB-2x1Wire is an IoT monitoring device equipped with a prepaid 3 year NB-IoT SIM card for cellular connectivity. It features 2 RJ11 ports to support external 1-Wire UNI sensors such as temperature, humidity, and voltage and operates on internal battery power for up to 3 years.",
    specifications : {
      "Connectivity"  : "NB-IoT cellular network with a 3 years prepaid SIM Card",
      "Sensor inputs" : "2xRJ11 ports supporting external 1-Wire UNI sensors",
      "Power Source"  : "Internal Battery or external power supply",
      "Device Type"   : "IoT Monitoring device",
    },
    features : [
      "2x RJ11 port for external sensors",
      "NB-IoT (Narrowband IoT) cellular connectivity, global roaming available",
      "NB-IoT simcard is included in the subscribed version - 3 years connectivity prepaid",
      "Ext. Power adaptor 5V / Internal battery (up to 3 years lifetime)",
      "Portal for device management required (HWg-cloud.com as default)",
    ],

  },
  
  {
    id: "hwgroup Perseus Energy 240",
    brand: "HWGROUP",
    name: "Perseus Energy 240",
    category: "",
    shortDescription:
      "The HW group Perseus Energy 240 is a compact LAN monitoring device and Modbus/RTU-to-Modbus/TCP gateway. It connects up to 100 third-party RS-485 industrial sensors to network platforms like SensDesk.",
    image: perseus,
    description:
      "The HW group Perseus Energy 240 is a cost-effective, specialized LAN gateway engineered to bridge physical RS-485 Modbus/RTU networks into IP-based systems. It processes up to 1,000 variables from 100 industrial sensors or power meters and aggregates external network device data via MQTT, SNMP, or XML.",
    specifications: {
      "Capacity"          : "Supports up to 100 meters and 1000 variables.",
      "Supported Protocols" : "HTTP/HTTPS,DHCP,SNMP v1/v3,MQTT,XML,Modbus/TCP,BACnet/TCP,IPv6, and SNTP",
      "Meters API"        : "Aggregates data from other LAN devices"
    },
    features: [
      "Ethernet: RJ45 (100BASE-T); WEB: Built-in web server",
      "RS-485 (Modbus/RTU): 1x terminal block",
      "Device Alerts: SNMP trap, email, (SMS / Calls with external SMS GW)",
      "Portal Alerts: Email, SMS / Calls, Device Invalid Alert",
      "Open API: SNMP, XML, Modbus/TCP, MQTT, BACnet",
      "Professional product: IPv6, SNMP Traps, SNMP v3",
    ],
  },

  {
    id: "hwgroup Perseus Energy 240",
    brand: "HWGROUP",
    name: "Perseus Energy 240",
    category: "",
    shortDescription:
      "The HW group Perseus Energy 240 is a compact LAN monitoring device and Modbus/RTU-to-Modbus/TCP gateway. It connects up to 100 third-party RS-485 industrial sensors to network platforms like SensDesk.",
    image: energy242,
    description:
      "The HW group Perseus Energy 240 is a cost-effective, specialized LAN gateway engineered to bridge physical RS-485 Modbus/RTU networks into IP-based systems. It processes up to 1,000 variables from 100 industrial sensors or power meters and aggregates external network device data via MQTT, SNMP, or XML.",
    specifications: {
      "Capacity"          : "Supports up to 100 meters and 1000 variables.",
      "Supported Protocols" : "HTTP/HTTPS,DHCP,SNMP v1/v3,MQTT,XML,Modbus/TCP,BACnet/TCP,IPv6, and SNTP",
      "Meters API"        : "Aggregates data from other LAN devices"
    },
    features: [
      "Ethernet: RJ45 (100BASE-T); WEB: Built-in web server",
      "RS-485 (Modbus/RTU): 1x terminal block",
      "Device Alerts: SNMP trap, email, (SMS / Calls with external SMS GW)",
      "Portal Alerts: Email, SMS / Calls, Device Invalid Alert",
      "Open API: SNMP, XML, Modbus/TCP, MQTT, BACnet",
      "Professional product: IPv6, SNMP Traps, SNMP v3",
    ],
  },

  {
    id: "hwgroup Poseidon2 3468",
    brand: "HWGROUP",
    name: "Poseidon2 3468",
    category: "",
    shortDescription:
      "Poseidon2 3468 is an industrial LAN-based environmental monitoring device equipped with 2 internal relays to control electrical appliances (230V/10A) remotely or automatically.",
    image: poseidon,
    description:
      "This device monitors up to 8 sensors (temperature, humidity, power) and 4 digital inputs, while simultaneously controlling high-power electrical appliances (230V/10A) automatically or remotely via its 2 internal relays.",
    specifications: {
      "Ethernet Interface" : "RJ45 10/100 BASE-T with IPv6 support",
      "Sensor Inputs" : "2xRJ11 ports,supporting up to 8 external sensors via 1-Wire and 1-Wire UNI protocols.",
      "Measurable Quantities" : "Temperature,humidity,voltage,current,4-20mA,illumination,and more",
      "Digital Inputs" : "4x dry contact inputs for state detectors",
      "Digital Outputs": "2x high-power relay outputs rated at 230V AC/10A",
      "Virtual Digital Outputs" : "Up to 8x VDO channels to control remote Poseidon2 or Damocles2 units over LAN",

    },
    features: [
      "Specifically built for IT infrastructure, industrial automation, and building control.",
      "Fully compatible with HTTP/HTTPS, MQTT, Modbus/TCP, SNMP (v1 & v3), XML, and HWg-Push.",
      "Sends notifications to 5 destinations via Email, SNMP Traps, or SMS/Ring alerts (via a remote network-based HWg-SMS-GW).",
      "Allows direct device configuration, setup, and status tracking via standard internet browsers.",
      "Integrates with HWg-PDMS (for turning data/pulses into period cost reports in Excel) and HWg-Trigger for rule-based automation.",

    ],
  },

   {
    id: "hwgroup Damocles2 1208",
    brand: "HWGROUP",
    name: "Damocles2 1208",
    category: "",
    shortDescription:
      "Damocles2 1208 is an industrial LAN-based I/O device that monitors 12 digital inputs (dry contacts with pulse counters) and controls 8 digital outputs remotely or automatically.",
    image: damocles,
    description:
      "Damocles2 1208 is an industrial I/O device designed for remote monitoring and control over a LAN network. It focuses purely on digital signals, allowing users to monitor up to 12 dry contact inputs—such as door sensors, smoke detectors, motion sensors, or energy meter pulse outputs.",
    specifications: {
      "Ethernet Interface" : "RJ45 10/100 BASE-T with IPv6 support",
      "Digital Inputs" : "12x dry contact inputs with 32-bit SO pulse counters",
      "Digtial Outputs" : "8x open-collector outputs for controlling low-voltage relays or indicators",
      "Virtual Digital Outputs" : "Up to 8x VDO channels to control remote relay outputs over the network",
      "Power Supply" : "9-30V DC standard",

    },
    features: [
      "Optimized for handling a large number of digital inputs and outputs on a single compact device.",
      "Supports MQTT, Modbus/TCP, SNMP (v1 & v3), HTTP/HTTPS, XML, and HWg-Push.",
      "Sends notifications via Email, SNMP Traps, or SMS/Ring alerts (via a remote HWg-SMS-GW gateway).",
      "All 12 digital inputs feature independent S0 pulse counters that retain values even after power loss.",
      "Fully compatible with the SensDesk portal (and SensDesk Mobile app) as well as HWg-PDMS and HWg-Trigger software.",
    ],
  },
];