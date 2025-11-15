"use client";

import React, { useState } from "react";

type LatestPayload = Record<string, number | undefined>;

interface SensorDataDisplayProps {
  latestSensors: LatestPayload;
}

export default function SensorDataDisplay({
  latestSensors,
}: SensorDataDisplayProps) {
  const [activeTab, setActiveTab] = useState<"ambiente" | "fuego">("ambiente");

  const {
    temperature,
    humidity,
    distance,
    flame,
    rpm,
  } = latestSensors;


  const renderAmbiente = () => (
    <>
      <div className="bg-gray-50 py-2 rounded-lg shadow-sm mb-1 border border-gray-200">
        <div className="text-slate-800 text-base mb-0">
          🌡️ Temperatura:{" "}
          <span className="font-bold">
            {temperature?.toFixed(2) ?? "--"}
          </span>{" "}
          °C
        </div>
        <div className="text-slate-800 text-base">
          💧 Humedad:{" "}
          <span className="font-bold">
            {humidity?.toFixed(2) ?? "--"}
          </span>{" "}
          %
        </div>
      </div>
      
      <div className="bg-gray-50 py-2 rounded-lg shadow-sm border border-gray-200">
        <div className="text-slate-800 text-base">
          📏 Distancia:{" "}
          <span className="font-bold">{distance?.toFixed(2) ?? "--"}</span> cm
        </div>
      </div>
    </>
  );


  const renderFuego = () => (
    <div className="bg-gray-50 py-2 rounded-lg shadow-sm border border-gray-200">
      <div className="text-slate-800 text-base mb-0">
        🔥 Sensor Llama:{" "}
        <span className="font-bold">{flame !== undefined ? flame : "--"}</span>{" "}
        {flame === 0 ? <span className="text-red-600">(¡Fuego!)</span> : ""}
        </div>
      <div className="text-slate-800 text-base">
        ⚙️ RPM:{" "}
        <span className="font-bold">{rpm !== undefined ? rpm : "--"}</span>{" "}
        vueltas
      </div>
    </div>
  );

  const buttonStyle = (tabName: "ambiente" | "fuego") =>
    `py-1 px-3 rounded-t-lg font-semibold text-sm transition-colors duration-200 ${
      activeTab === tabName
        ? "bg-white text-blue-600 shadow-md border-b-1 border-blue-600"
        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
    }`;

  return (
    <div className="bg-white rounded-xl py-2 shadow-xl border border-gray-200">
      
      <div className="flex space-x-2 mb-1 border-b border-gray-200">
        <button
          className={buttonStyle("ambiente")}
          onClick={() => setActiveTab("ambiente")}
        >
          Sensor Ambiente / Distancia
        </button>
        <button
          className={buttonStyle("fuego")}
          onClick={() => setActiveTab("fuego")}
        >
          Sensor Fuego / RPM
        </button>
      </div>

      <div className="">
        {activeTab === "ambiente" && renderAmbiente()}
        {activeTab === "fuego" && renderFuego()}
      </div>
    </div>
  );
}