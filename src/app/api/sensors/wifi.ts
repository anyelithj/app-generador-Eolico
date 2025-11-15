// app/api/sensors/wifi.ts
/**
 * app/api/sensors/wifi.ts - API: conexión Wi-Fi / configuración ESP32 (esqueleto)
 *
 * - Provee endpoints para configurar parámetros Wi-Fi de un microcontrolador (ESP32).
 * - Este archivo es una interfaz HTTP simulada; la lógica real depende del firmware del dispositivo.
 *
 * Notas de seguridad: en producción no exponer credenciales en texto plano.
 */

import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // body: { ssid, password, deviceId }
    // Aquí se simula aceptar la configuración y devolver un estado.
    const { ssid, deviceId } = body;
    const accepted = { deviceId, ssid, status: "configured", timestamp: Date.now() };
    return NextResponse.json({ accepted }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: "Error al configurar Wi-Fi" }, { status: 500 });
  }
}

// final
