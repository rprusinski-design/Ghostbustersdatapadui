import React, { useState, useEffect } from "react";
import {
  Activity,
  Cpu,
  Database,
  Wifi,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Zap,
  Radio,
  Shield,
  Gauge,
  Phone,
} from "lucide-react";
import { Button } from "./ui/button";

const StatusIndicator = ({
  status,
  label,
  chargeLevel,
  fuelLevel,
  containedGhost,
  onClick,
}: {
  status: "online" | "offline" | "warning" | "research";
  label: string;
  chargeLevel?: number;
  fuelLevel?: number;
  containedGhost?: string;
  onClick?: () => void;
}) => {
  const getColor = () => {
    switch (status) {
      case "online":
        return "retro-text";
      case "warning":
        return "retro-amber";
      case "offline":
        return "retro-red";
      case "research":
        return "retro-blue";
    }
  };

  const getIcon = () => {
    switch (status) {
      case "online":
        return <CheckCircle className="w-4 h-4" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4" />;
      case "offline":
        return <XCircle className="w-4 h-4" />;
      case "research":
        return <Database className="w-4 h-4" />;
    }
  };

  const getChargeColor = () => {
    const level = chargeLevel || fuelLevel || 0;
    if (level < 30) return "retro-red";
    if (level < 70) return "retro-amber";
    return "retro-text";
  };

  return (
    <div
      className={`flex items-center justify-between p-3 border border-gray-600 ${getColor()} ${onClick ? "cursor-pointer hover:bg-green-900/20" : ""} retro-flicker`}
      onClick={onClick}
    >
      <div className="flex items-center gap-2">
        {getIcon()}
        <div className="flex flex-col">
          <span className="text-sm uppercase tracking-wider font-mono">
            {label}
          </span>
          {chargeLevel !== undefined && (
            <span
              className={`text-xs font-mono ${getChargeColor()}`}
            >
              CHARGE: {chargeLevel}%
            </span>
          )}
          {fuelLevel !== undefined && (
            <span
              className={`text-xs font-mono ${getChargeColor()}`}
            >
              FUEL: {fuelLevel}%
            </span>
          )}
          {containedGhost && (
            <span className="text-xs font-mono retro-amber">
              CONTAINS: {containedGhost}
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-col items-end">
        {status === "online" && (
          <span className="retro-blink">●</span>
        )}
        {status === "research" && (
          <span className="retro-blink retro-blue">◐</span>
        )}
        {(chargeLevel !== undefined ||
          fuelLevel !== undefined) && (
          <div className="w-12 bg-gray-900 h-1 border border-gray-600 mt-1">
            <div
              className={`h-full ${getChargeColor() === "retro-red" ? "bg-red-400" : getChargeColor() === "retro-amber" ? "bg-yellow-400" : "bg-green-400"}`}
              style={{ width: `${chargeLevel || fuelLevel}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

const CallReports = () => {
  const [calls, setCalls] = useState<
    Array<{
      id: string;
      timestamp: string;
      ghostType: string;
      location: string;
      priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
      status: "PENDING" | "DISPATCHED" | "RESOLVED";
      notes?: string;
    }>
  >([]);

  useEffect(() => {
    const ghostLocationPairs = [
      {
        ghost: "SLIMER",
        locations: [
          "MANHATTAN, NY",
          "BROOKLYN, NY",
          "QUEENS, NY",
          "BRONX, NY",
        ],
      },
      {
        ghost: "LEVEL 5 POSSESSOR",
        locations: [
          "DETROIT, MI",
          "CHICAGO, IL",
          "ALBANY, NY",
          "BUFFALO, NY",
        ],
      },
      {
        ghost: "POSSIBLE SIGHTING OF MINI PUFTS",
        locations: [
          "MANHATTAN, NY",
          "BROOKLYN, NY",
          "CHICAGO, IL",
        ],
      },
      {
        ghost: "BIO-EXORCIST SIGHTING",
        locations: [
          "PORTLAND, ME",
          "BANGOR, ME",
          "ROCHESTER, NY",
        ],
      },
      {
        ghost: "CASPER",
        locations: [
          "MANHATTAN, NY",
          "ALBANY, NY",
          "SYRACUSE, NY",
        ],
      },
      {
        ghost: "GHOUL",
        locations: [
          "DETROIT, MI",
          "CHICAGO, IL",
          "BUFFALO, NY",
        ],
      },
      {
        ghost: "TITANIC APPARITION",
        locations: [
          "NEW YORK HARBOR, NY",
          "CHICAGO WATERFRONT, IL",
          "MACKINAC ISLAND, MI",
          "SAN FRANCISCO BAY, CA",
          "CARDIFF BAY, UK",
        ],
      },
      {
        ghost: "RED PLYMOUTH FURY WITH NO DRIVER",
        locations: [
          "DETROIT, MI",
          "MICHIGAN AVE, CHI",
          "DOWNTOWN DETROIT",
          "ALBANY, NY",
        ],
      },
      {
        ghost: "EVIL BOOK MANIFESTATION",
        locations: [
          "MANHATTAN, NY",
          "PORTLAND, ME",
          "BANGOR, ME",
          "CHICAGO, IL",
        ],
      },
      {
        ghost: "CLASS IV POLTERGEIST",
        locations: [
          "BROOKLYN, NY",
          "QUEENS, NY",
          "DETROIT, MI",
          "ROCHESTER, NY",
        ],
      },
      {
        ghost: "ECTOPLASMIC ENTITY",
        locations: [
          "MANHATTAN, NY",
          "CHICAGO, IL",
          "BUFFALO, NY",
          "SYRACUSE, NY",
        ],
      },
      {
        ghost: "MALEVOLENT SPIRIT",
        locations: [
          "BRONX, NY",
          "DETROIT, MI",
          "PORTLAND, ME",
          "ALBANY, NY",
        ],
      },
      {
        ghost: "MOGWAI ATTACK",
        locations: [
          "CHINATOWN, NY",
          "CHICAGO, IL",
          "SAN FRANCISCO, CA",
          "DETROIT, MI",
        ],
      },
    ];

    const priorities: Array<
      "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"
    > = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
    const statuses: Array<
      "PENDING" | "DISPATCHED" | "RESOLVED"
    > = ["PENDING", "DISPATCHED", "RESOLVED"];

    const generateCall = () => {
      const pair =
        ghostLocationPairs[
          Math.floor(Math.random() * ghostLocationPairs.length)
        ];
      const location =
        pair.locations[
          Math.floor(Math.random() * pair.locations.length)
        ];

      let notes = undefined;
      if (pair.ghost === "MOGWAI ATTACK") {
        notes = "Bring a UV light";
      }

      return {
        id: `CALL-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        timestamp: new Date(
          Date.now() - Math.random() * 3600000,
        )
          .toISOString()
          .slice(11, 19),
        ghostType: pair.ghost,
        location: location,
        priority: priorities[
          Math.floor(Math.random() * priorities.length)
        ] as "LOW" | "MEDIUM" | "HIGH" | "CRITICAL",
        status: statuses[
          Math.floor(Math.random() * statuses.length)
        ] as "PENDING" | "DISPATCHED" | "RESOLVED",
        notes,
      };
    };

    // Initialize with some calls
    const initialCalls = Array.from({ length: 6 }, () =>
      generateCall(),
    );
    setCalls(initialCalls);

    const interval = setInterval(() => {
      if (Math.random() < 0.2) {
        const newCall = {
          ...generateCall(),
          timestamp: new Date().toISOString().slice(11, 19),
          status: "PENDING" as const,
        };
        setCalls((prev) => [newCall, ...prev.slice(0, 7)]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "CRITICAL":
        return "retro-red";
      case "HIGH":
        return "retro-amber";
      case "MEDIUM":
        return "retro-blue";
      case "LOW":
        return "retro-text";
      default:
        return "retro-text";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "retro-amber";
      case "DISPATCHED":
        return "retro-blue";
      case "RESOLVED":
        return "retro-text";
      default:
        return "retro-text";
    }
  };

  return (
    <div className="space-y-3 font-mono">
      <div className="text-xs space-y-2">
        {calls.map((call) => (
          <div
            key={call.id}
            className="border border-gray-600 p-3 space-y-1 retro-flicker"
          >
            <div className="flex justify-between items-start">
              <span className="retro-text">
                {call.timestamp}
              </span>
              <div className="flex gap-2">
                <span
                  className={`text-xs ${getPriorityColor(call.priority)}`}
                >
                  {call.priority}
                </span>
                <span
                  className={`text-xs ${getStatusColor(call.status)}`}
                >
                  {call.status}
                </span>
              </div>
            </div>
            <div className="retro-amber">
              TYPE: {call.ghostType}
            </div>
            <div className="retro-blue">
              LOC: {call.location}
            </div>
            {call.notes && (
              <div className="retro-red retro-blink">
                NOTE: {call.notes}
              </div>
            )}
            <div className="text-xs opacity-75 retro-text">
              ID: {call.id}
            </div>
          </div>
        ))}
      </div>
      <div className="text-xs font-mono retro-blink retro-text text-center">
        MONITORING EMERGENCY FREQUENCIES_
      </div>
    </div>
  );
};

const PKEMeter = () => {
  const [pkeLevel, setPkeLevel] = useState(2.3);
  const [scanning, setScanning] = useState(false);
  const [detectedCreature, setDetectedCreature] =
    useState<string>("");

  const creatures = [
    "SLIMER IN VICINITY",
    "CLASS II APPARITION NEARBY",
    "ECTOPLASMIC RESIDUE DETECTED",
    "PARANORMAL ENTITY 50M NORTH",
    "MOGWAI SIGNATURE DETECTED",
    "SPECTRAL ACTIVITY 100M EAST",
    "POLTERGEIST ENERGY SOUTH",
    "VAPOR CLASS I 25M WEST",
    "UNKNOWN ENTITY APPROACHING",
    "DEMONIC PRESENCE DETECTED",
    "PHANTOM READINGS UNSTABLE",
    "WRAITH ACTIVITY CONFIRMED",
  ];

  const startScan = () => {
    setScanning(true);
    setDetectedCreature("");

    const interval = setInterval(() => {
      setPkeLevel((prev) =>
        Math.max(
          0,
          Math.min(10, prev + (Math.random() - 0.5) * 2),
        ),
      );
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setScanning(false);
      if (Math.random() < 0.7) {
        // 70% chance to detect something
        setDetectedCreature(
          creatures[
            Math.floor(Math.random() * creatures.length)
          ],
        );
      }
    }, 3000);
  };

  const getPkeColor = () => {
    if (pkeLevel < 3) return "retro-text";
    if (pkeLevel < 7) return "retro-amber";
    return "retro-red";
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div
          className={`text-4xl font-mono ${getPkeColor()} retro-flicker`}
        >
          {pkeLevel.toFixed(1)} mGv
        </div>
        <div className="text-xs opacity-75 retro-text">
          PSYCHOKINETIC ENERGY
        </div>
      </div>

      <div className="w-full bg-gray-900 h-8 border-2 border-gray-600 relative overflow-hidden">
        <div
          className={`h-full transition-all duration-200 ${getPkeColor() === "retro-red" ? "bg-red-400" : getPkeColor() === "retro-amber" ? "bg-yellow-400" : "bg-green-400"}`}
          style={{
            width: `${Math.min(100, (pkeLevel / 10) * 100)}%`,
          }}
        />
        {scanning && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
        )}
      </div>

      {detectedCreature && (
        <div className="retro-amber retro-blink text-center text-sm font-mono p-2 border border-yellow-400">
          {detectedCreature}
        </div>
      )}

      <Button
        onClick={startScan}
        disabled={scanning}
        className="w-full bg-gray-900 border-2 border-green-400 text-green-400 hover:bg-green-900/20 retro-text font-mono tracking-wider h-12"
      >
        {scanning ? "SCANNING..." : "INITIATE SCAN"}
      </Button>
    </div>
  );
};

const GhostDetection = () => {
  const [detections, setDetections] = useState<string[]>([]);

  useEffect(() => {
    const ghostTypes = [
      "CLASS I VAPOR",
      "CLASS II APPARITION",
      "CLASS III PHANTASM",
      "CLASS IV POLTERGEIST",
      "CLASS V DEMON",
      "SLIMER DETECTED",
      "STAY PUFT RESIDUE",
      "ECTOPLASMIC READING",
      "PARANORMAL ACTIVITY",
      "MOGWAI ENERGY SPIKE",
      "SPECTRAL DISTURBANCE",
      "PHANTOM DETECTED",
    ];

    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        const detection = `${new Date().toISOString().slice(11, 19)} > ${ghostTypes[Math.floor(Math.random() * ghostTypes.length)]}`;
        setDetections((prev) => [...prev.slice(-5), detection]);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-2 font-mono">
      <div className="text-sm space-y-1">
        {detections.map((detection, index) => (
          <div
            key={index}
            className="opacity-75 retro-amber retro-flicker"
          >
            {detection}
          </div>
        ))}
        {detections.length === 0 && (
          <div className="text-green-400 opacity-75 retro-flicker">
            No paranormal activity detected...
          </div>
        )}
      </div>
      <div className="text-sm font-mono retro-blink retro-text">
        MONITORING_
      </div>
    </div>
  );
};

const ContainmentUnit = () => {
  const [capacity, setCapacity] = useState(67);
  const [temperature, setTemperature] = useState(-15);
  const [pressure, setPressure] = useState(2.4);

  useEffect(() => {
    const interval = setInterval(() => {
      setCapacity((prev) =>
        Math.max(
          0,
          Math.min(100, prev + (Math.random() - 0.5) * 2),
        ),
      );
      setTemperature(
        (prev) => prev + (Math.random() - 0.5) * 2,
      );
      setPressure((prev) =>
        Math.max(0, prev + (Math.random() - 0.5) * 0.2),
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 text-sm font-mono">
        <div className="space-y-2">
          <div className="flex justify-between retro-flicker">
            <span>CAPACITY:</span>
            <span
              className={
                capacity > 90
                  ? "retro-red"
                  : capacity > 70
                    ? "retro-amber"
                    : "retro-text"
              }
            >
              {capacity.toFixed(0)}%
            </span>
          </div>
          <div className="w-full bg-gray-900 h-3 border border-gray-600">
            <div
              className={`h-full transition-all duration-1000 ${capacity > 90 ? "bg-red-400" : capacity > 70 ? "bg-yellow-400" : "bg-green-400"}`}
              style={{ width: `${capacity}%` }}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between retro-flicker">
            <span>TEMP:</span>
            <span className="retro-blue">
              {temperature.toFixed(1)}°C
            </span>
          </div>
          <div className="flex justify-between retro-flicker">
            <span>PSI:</span>
            <span className="retro-text">
              {pressure.toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      {capacity > 95 && (
        <div className="retro-red retro-blink text-sm font-mono text-center">
          ⚠ CONTAINMENT BREACH IMMINENT ⚠
        </div>
      )}
    </div>
  );
};

const EquipmentStatus = () => {
  const [equipment, setEquipment] = useState({
    protonPack1: {
      status: "online",
      charge: Math.floor(Math.random() * 91) + 10,
    },
    protonPack2: {
      status: "online",
      charge: Math.floor(Math.random() * 91) + 10,
    },
    protonPack3: {
      status: "warning",
      charge: Math.floor(Math.random() * 91) + 10,
    },
    protonPack4: {
      status: "offline",
      charge: Math.floor(Math.random() * 91) + 10,
    },
    ghostTrap1: {
      status: "online",
      containedGhost: "CLASS II VAPOR",
    },
    ghostTrap2: { status: "online", containedGhost: undefined },
    ecto1: { status: "online", fuel: 73 },
    firehouse: { status: "online" },
  });

  const ghostTypes = [
    "CLASS I VAPOR",
    "CLASS II APPARITION",
    "SLIMER",
    "POLTERGEIST",
    "ECTOPLASMIC ENTITY",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setEquipment((prev) => ({
        ...prev,
        protonPack1: {
          ...prev.protonPack1,
          charge: Math.max(
            10,
            Math.min(
              100,
              prev.protonPack1.charge +
                (Math.random() - 0.5) * 10,
            ),
          ),
        },
        protonPack2: {
          ...prev.protonPack2,
          charge: Math.max(
            10,
            Math.min(
              100,
              prev.protonPack2.charge +
                (Math.random() - 0.5) * 10,
            ),
          ),
        },
        protonPack3: {
          ...prev.protonPack3,
          charge: Math.max(
            10,
            Math.min(
              100,
              prev.protonPack3.charge +
                (Math.random() - 0.5) * 10,
            ),
          ),
        },
        protonPack4: {
          ...prev.protonPack4,
          charge: Math.max(
            10,
            Math.min(
              100,
              prev.protonPack4.charge +
                (Math.random() - 0.5) * 10,
            ),
          ),
        },
        ecto1: {
          ...prev.ecto1,
          fuel: Math.max(
            5,
            Math.min(
              100,
              prev.ecto1.fuel + (Math.random() - 0.7) * 5,
            ),
          ),
        },
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const toggleEquipment = (key: string) => {
    setEquipment((prev) => {
      const newEquipment = { ...prev };
      const item = newEquipment[
        key as keyof typeof prev
      ] as any;

      if (
        key.includes("ghostTrap") &&
        item.status === "online"
      ) {
        // Toggle ghost containment
        item.containedGhost = item.containedGhost
          ? undefined
          : ghostTypes[
              Math.floor(Math.random() * ghostTypes.length)
            ];
      } else {
        // Toggle status
        item.status =
          item.status === "online" ? "offline" : "online";
      }

      return newEquipment;
    });
  };

  return (
    <div className="space-y-2">
      <StatusIndicator
        status={equipment.protonPack1.status as any}
        label="Proton Pack #1"
        chargeLevel={equipment.protonPack1.charge}
        onClick={() => toggleEquipment("protonPack1")}
      />
      <StatusIndicator
        status={equipment.protonPack2.status as any}
        label="Proton Pack #2"
        chargeLevel={equipment.protonPack2.charge}
        onClick={() => toggleEquipment("protonPack2")}
      />
      <StatusIndicator
        status={equipment.protonPack3.status as any}
        label="Proton Pack #3"
        chargeLevel={equipment.protonPack3.charge}
        onClick={() => toggleEquipment("protonPack3")}
      />
      <StatusIndicator
        status={equipment.protonPack4.status as any}
        label="Proton Pack #4"
        chargeLevel={equipment.protonPack4.charge}
        onClick={() => toggleEquipment("protonPack4")}
      />
      <StatusIndicator
        status={equipment.ghostTrap1.status as any}
        label="Ghost Trap Alpha"
        containedGhost={equipment.ghostTrap1.containedGhost}
        onClick={() => toggleEquipment("ghostTrap1")}
      />
      <StatusIndicator
        status={equipment.ghostTrap2.status as any}
        label="Ghost Trap Beta"
        containedGhost={equipment.ghostTrap2.containedGhost}
        onClick={() => toggleEquipment("ghostTrap2")}
      />
      <StatusIndicator
        status={equipment.ecto1.status as any}
        label="Ecto-1 Vehicle"
        fuelLevel={equipment.ecto1.fuel}
        onClick={() => toggleEquipment("ecto1")}
      />
      <StatusIndicator
        status={equipment.firehouse.status as any}
        label="Firehouse HQ"
        onClick={() => toggleEquipment("firehouse")}
      />
    </div>
  );
};

export default function RetroDataPad() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState("calls");

  useEffect(() => {
    const timer = setInterval(
      () => setCurrentTime(new Date()),
      1000,
    );
    return () => clearInterval(timer);
  }, []);

  const tabs = [
    { id: "calls", label: "CALLS", icon: Phone },
    { id: "detection", label: "DETECT", icon: Radio },
    { id: "pke", label: "PKE", icon: Gauge },
    { id: "contain", label: "CONTAIN", icon: Shield },
    { id: "equipment", label: "EQUIP", icon: Zap },
  ];

  return (
    <div className="retro-container">
      <div className="retro-scanline" />

      {/* Status Bar */}
      <div className="status-bar p-3">
        <div className="flex justify-between items-center text-xs font-mono">
          <div className="retro-text retro-flicker">
            USER: ROOKIE
          </div>
          <div className="retro-amber retro-flicker">
            {currentTime.toLocaleTimeString("en-US", {
              hour12: false,
            })}
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="retro-panel p-4 mx-4 my-3 retro-glow">
        <div className="text-center space-y-2">
          <h1 className="retro-text tracking-wider text-xl font-mono retro-flicker">
            GHOSTBUSTERS HQ
          </h1>
          <div className="text-sm retro-amber retro-flicker font-mono">
            PARANORMAL INVESTIGATION & ELIMINATION
          </div>
          <div className="text-xs retro-blue retro-flicker font-mono">
            TERMINAL v3.14 • NYC SECTOR 7 • AUTHORIZED ACCESS
            ONLY
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="grid grid-cols-5 gap-1 px-4 mb-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`p-3 border-2 bg-transparent text-xs font-mono tracking-wider ${
                activeTab === tab.id
                  ? "border-green-400 bg-green-900/20 text-green-400 retro-glow"
                  : "border-gray-600 text-gray-400 hover:border-green-400 hover:text-green-400"
              } retro-flicker`}
            >
              <div className="flex flex-col items-center gap-1">
                <Icon className="w-4 h-4" />
                <span className="text-xs">{tab.label}</span>
              </div>
            </Button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="px-4 pb-32">
        {activeTab === "calls" && (
          <div className="retro-panel p-4 space-y-4">
            <h2 className="retro-text tracking-wider border-b border-green-400 pb-2 font-mono retro-flicker">
              EMERGENCY CALLS
            </h2>
            <CallReports />
          </div>
        )}

        {activeTab === "detection" && (
          <div className="retro-panel p-4 space-y-4">
            <h2 className="retro-text tracking-wider border-b border-green-400 pb-2 font-mono retro-flicker">
              GHOST DETECTION
            </h2>
            <GhostDetection />
          </div>
        )}

        {activeTab === "pke" && (
          <div className="retro-panel p-4 space-y-4">
            <h2 className="retro-text tracking-wider border-b border-green-400 pb-2 font-mono retro-flicker">
              PKE METER
            </h2>
            <PKEMeter />
          </div>
        )}

        {activeTab === "contain" && (
          <div className="retro-panel p-4 space-y-4">
            <h2 className="retro-text tracking-wider border-b border-green-400 pb-2 font-mono retro-flicker">
              CONTAINMENT UNIT
            </h2>
            <ContainmentUnit />
          </div>
        )}

        {activeTab === "equipment" && (
          <div className="retro-panel p-4 space-y-4">
            <h2 className="retro-text tracking-wider border-b border-green-400 pb-2 font-mono retro-flicker">
              EQUIPMENT STATUS
            </h2>
            <EquipmentStatus />
          </div>
        )}
      </div>

      {/* Team Status - Fixed at bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-green-400">
        <div className="retro-panel p-4 mx-4 mb-2 border-0 bg-black">
          <h3 className="retro-text tracking-wider border-b border-green-400 pb-2 mb-3 text-sm font-mono retro-flicker">
            TEAM STATUS
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="flex justify-between retro-flicker">
              <span>DR. VENKMAN:</span>
              <span className="retro-text">ACTIVE</span>
            </div>
            <div className="flex justify-between retro-flicker">
              <span>DR. STANTZ:</span>
              <span className="retro-text">ACTIVE</span>
            </div>
            <div className="flex justify-between retro-flicker">
              <span>DR. SPENGLER:</span>
              <span className="retro-blue">RESEARCHING</span>
            </div>
            <div className="flex justify-between retro-flicker">
              <span>ZEDDEMORE:</span>
              <span className="retro-amber">ON CALL</span>
            </div>
          </div>

          <div className="text-center mt-3 pt-2 border-t border-gray-600">
            <div className="retro-red retro-blink text-xs font-mono">
              ⚠ EMERGENCY: 555-2368 ⚠
            </div>
            <div className="text-xs retro-amber font-mono">
              "WHO YOU GONNA CALL?"
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}