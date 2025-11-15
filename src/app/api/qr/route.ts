// app/api/qr/route.ts
/**
 * app/api/qr/route.ts - API: generación dinámica de código QR (esqueleto)
 *
 * - En la especificación se menciona generación de QR. Aquí devolvemos datos que un componente cliente
 *   (QRGenerator) puede transformar en imagen/código DataURL usando una librería como `qrcode`.
 * - No generamos la imagen en el servidor para no añadir dependencias no solicitadas.
 */

// import { NextResponse } from "next/server";

// export async function POST(request: Request) {
//   try {
//     const body = await request.json();
//     const { url } = body;
//     if (!url) return NextResponse.json({ error: "URL requerida" }, { status: 400 });

//     // En la implementación real, aquí podríamos generar un DataURL PNG del QR.
//     // Devolvemos solo la información requerida para la generación en cliente.
//     return NextResponse.json({ payload: { url, createdAt: Date.now() } });
//   } catch (err) {
//     return NextResponse.json({ error: "Error al generar QR" }, { status: 500 });
//   }
// }

// final
// // app/api/qr/route.ts

// import { NextResponse } from "next/server";

// export async function POST(req: Request) {
//   try {
//     const { url } = await req.json();

//     if (!url) {
//       return NextResponse.json({ error: "Falta la URL para el QR" }, { status: 400 });
//     }

//     const payload = { url, createdAt: new Date().toISOString() };
//     return NextResponse.json({ payload });
//   } catch (error) {
//     return NextResponse.json({ error: "Error generando QR" }, { status: 500 });
//   }
// }

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json(
        { error: "Falta la URL para el QR" },
        { status: 400 }
      );
    }

    const payload = { url, createdAt: new Date().toISOString() };
    return NextResponse.json({ payload });
  } catch (error) {
    return NextResponse.json(
      { error: "Error generando QR" },
      { status: 500 }
    );
  }
}
