// app/api/sensors/route.ts
/**
 * app/api/sensors/route.ts - API: encendido y monitoreo de sensores (HTTP)
 *
 * - Endpoint básico para encender/apagar sensores y leer su estado.
 * - Este archivo es un esqueleto según la información; no interactúa con hardware real.
 *
 * Patrones: Adapter/Facade para adaptar llamadas HTTP a controladores de bajo nivel (ESP32/MQTT).
 */

import { NextResponse } from "next/server";

type SensorCommand = {
  sensorId: string;
  action: "on" | "off" | "status";
};

export async function POST(request: Request) {
  try {
    const body: SensorCommand = await request.json();
    // En un sistema real aquí se enviaría un comando HTTP/MQTT al dispositivo.
    // Simulamos respuesta
    const response = {
      sensorId: body.sensorId,
      status: body.action === "status" ? "online" : body.action === "on" ? "enabled" : "disabled",
      timestamp: Date.now(),
    };
    return NextResponse.json({ result: response });
  } catch (err) {
    return NextResponse.json({ error: "Error al procesar comando del sensor" }, { status: 500 });
  }
}

// final
