// app/api/nfs/route.ts
/**
 * app/api/nfs/route.ts - API: almacenamiento distribuido vía NFS (esqueleto)
 *
 * - En la especificación se menciona NFS; aquí se crea un endpoint mínimo que simula
 *   guardar/leer metadatos de simulaciones. No se realizan operaciones reales sobre NFS,
 *   porque eso requeriría dependencias y acceso a infraestructura.
 *
 * - NextResponse se usa en App Router para construir respuestas HTTP.
 *
 * Patrones: Facade Pattern (esta API actuaría como fachada hacia la capa NFS real).
 */

import { NextResponse } from "next/server";

export async function POST(request: Request) {
  // Guardar simulación (simulado)
  try {
    const body = await request.json();
    // body incluiría: { name, timestamp, inputs, results, pathNFS }
    // Aquí solo devolvemos la misma info con un id simulado.
    const saved = { id: `sim-${Date.now()}`, ...body };
    return NextResponse.json({ saved }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Error al guardar la simulación" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  // Listar simulaciones (simulado)
  const sampleList = [
    { id: "sim-1", name: "Simulación A", timestamp: Date.now() - 3600000 },
    { id: "sim-2", name: "Simulación B", timestamp: Date.now() - 7200000 },
  ];
  return NextResponse.json({ simulations: sampleList });
}

// final
