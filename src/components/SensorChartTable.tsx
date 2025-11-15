"use client";

import React from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import ClientOnly from "./ClientOnly";

interface SensorData {
  id: string;
  name: string;
  value: any;
  unit?: string;
  active: boolean;
}

interface SensorChartTableProps {
    sensorList: SensorData[];
}

export default function SensorChartTable({ sensorList }: SensorChartTableProps) {

  const chartData = sensorList.map((s, index) => ({
    name: s.name ?? `Sensor ${s.id ?? index}`,
    value:
      typeof s.value === "number"
        ? s.value
        : 0, 
  }));

  return (
    <div className="bg-white shadow-md rounded-xl p-4">
      <h2 className="text-xl font-bold mb-3 text-slate-900">
        Lecturas de Sensores
      </h2>
      <h3 className="text-lg font-semibold mb-2 text-slate-800">
        Visualización de Tendencias
      </h3>
      <ClientOnly>
        <div className="w-full mb-6" style={{ height: 250 }}> 
          <ResponsiveContainer width="100%" height="100%">
            {chartData.length > 0 ? (
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{ backgroundColor: "#f9fafb", borderRadius: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#2563eb"
                  strokeWidth={2}
                />
              </LineChart>
            ) : (
              <div className="text-center text-slate-500 ">
                No hay datos disponibles para el gráfico.
              </div>
            )}
          </ResponsiveContainer>
        </div>
      </ClientOnly>

      <div>
        <h3 className="text-lg font-semibold mb-2 text-slate-800">
          Estado Detallado de Sensores
        </h3>
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="py-2 px-3">Sensor</th>
              <th className="py-2 px-3">Valor</th>
              <th className="py-2 px-3">Unidad</th>
              <th className="py-2 px-3">Estado</th>
            </tr>
          </thead>
          <tbody>
            {sensorList.map((s, index) => (
              <tr
                key={s.id ?? `sensor-${index}`}
                className="border-b hover:bg-gray-50 text-slate-800"
              >
                <td className="py-2 px-3">{s.name ?? `Sensor ${s.id ?? index}`}</td>
                <td className="py-2 px-3">
                  {typeof s.value === "object" && s.value !== null
                    ? JSON.stringify(s.value)
                    : s.value ?? "-"}
                </td>
                <td className="py-2 px-3">{s.unit ?? "-"}</td>
                <td className="py-2 px-3">
                  {s.active ? "🟢 Activo" : "🔴 Inactivo"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}