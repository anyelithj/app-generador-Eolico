"use client";

import React, { useEffect, useState, useCallback } from "react";
import SensorChartTable from "./SensorChartTable";
import DistanceModal from "./DistanceModal";
import SensorDataDisplay from "./SensorDataDisplay";
import { getSensorsFromAPI } from "@/lib/sensors";

type LatestPayload = Record<string, number | undefined>;

type ModalColor = "green" | "orange" | "red" | "blue";


interface SensorData {
    id: string;
    name: string;
    value: any;
    unit?: string;
    active: boolean;
}

export default function IoTPanel() {
  const [sensors, setSensors] = useState<LatestPayload>({});
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [modalColor, setModalColor] = useState<ModalColor>("green");
  const [modalEmoji, setModalEmoji] = useState("ℹ️");

    const evaluateSensorModal = useCallback((payload: LatestPayload) => {
        const d = payload.distance;
        if (d !== undefined) {
            if (d <= 5) {
                setModalColor("blue");
                setModalMsg(`Felicitaciones estás en el Cielo (${d.toFixed(2)} cm)`);
                setModalEmoji("☁️🌤️");
                setModalOpen(true);
            } else if (d <= 10) {
                setModalColor("red");
                setModalMsg(`Última advertencia (${d.toFixed(2)} cm)`);
                setModalEmoji("🚨");
                setModalOpen(true);
            } else if (d <= 15) {
                setModalColor("orange");
                setModalMsg(`Pilas bro (${d.toFixed(2)} cm)`);
                setModalEmoji("⚠️");
                setModalOpen(true);
            } else if (d <= 20) {
                setModalColor("green");
                setModalMsg(`Se está aproximando (${d.toFixed(2)} cm)`);
                setModalEmoji("🟢");
                setModalOpen(true);
            } else {
                setModalOpen(false);
            }
        }

        const flame = payload.flame;
        if (flame !== undefined && flame === 0) {
            setModalColor("red");
            setModalMsg("🔥 Fuego detectado");
            setModalEmoji("🔥");
            setModalOpen(true);
        }
    }, []);

    useEffect(() => {
        let mounted = true;

        async function tick() {
            try {
                const data = await getSensorsFromAPI();
                if (!mounted) return;

                setSensors(data);
                evaluateSensorModal(data);
            } catch (err) {
                console.error("API error:", err);
            }
        }

        tick();
        const interval = setInterval(tick, 1000);
        return () => {
            mounted = false;
            clearInterval(interval);
        };
    }, [evaluateSensorModal]);


    const sensorListForTable: SensorData[] = [
    {
      id: "temp",
      name: "Temperatura",
      value: sensors.temperature,
      unit: "°C",
      active: sensors.temperature !== undefined,
    },
    {
      id: "hum",
      name: "Humedad",
      value: sensors.humidity,
      unit: "%",
      active: sensors.humidity !== undefined,
    },
    {
      id: "dist",
      name: "Distancia",
      value: sensors.distance,
      unit: "cm",
      active: sensors.distance !== undefined,
    },
    {
      id: "flame",
      name: "Llama",
      value: sensors.flame,
      unit: "estado",
      active: sensors.flame !== undefined,
    },
    {
      id: "rpm",
      name: "RPM",
      value: sensors.rpm,
      unit: "vueltas",
      active: sensors.rpm !== undefined,
    },
  ].filter(s => s.value !== undefined);
  

  return (
    <div className="py-4 bg-white min-h-screen text-slate-900">
      <h2 className="text-2xl font-bold mb-0">Panel ESP32</h2>

      <div className="mb-1">
        <SensorDataDisplay latestSensors={sensors} /> 
      </div>

      <div className="bg-white shadow-md rounded-lg py-4">
        <SensorChartTable sensorList={sensorListForTable} />
      </div>

      <DistanceModal
        open={modalOpen}
        color={modalColor}
        message={modalMsg}
        emoji={modalEmoji}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}