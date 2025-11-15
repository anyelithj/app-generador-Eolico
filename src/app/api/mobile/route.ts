// app/api/mobile/route.ts
/**
 * app/api/mobile/route.ts - API: acceso móvil mediante QR
 *
 * - Endpoint que podría devolver metadatos para el acceso móvil (p. ej. token temporal, URL).
 * - Aquí devolvemos un objeto con la url que el QR debe codificar.
 */

// import { NextResponse } from "next/server";

// export async function GET(request: Request) {
//   // Se podría leer la IP local / token desde .env; aquí devolvemos ejemplo según la especificación.
//   const url = "http://192.168.1.100:3000/iot"; // ejemplo acorde a la info dada
//   return NextResponse.json({ url, expiresIn: 3600 });
// }

// final
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Obtiene la IP base desde .env.local
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    
    // URL del simulador para móviles (página iot)
    const url = `${baseUrl}/iot`;

    return NextResponse.json({ url });
  } catch (error) {
    return NextResponse.json({ error: "Error generando URL móvil" }, { status: 500 });
  }
}
