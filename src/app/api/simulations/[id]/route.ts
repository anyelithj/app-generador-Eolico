// app/api/simulations/[id]/route.ts
// app/api/simulations/[id]/route.ts
// src/app/api/simulations/[id]/route.ts
// import { NextResponse } from "next/server";
// import { simulations } from "@/lib/data";

// export async function DELETE(
//   request: Request,
//   context: { params: Promise<{ id: string }> } // 👈 nota el cambio aquí
// ) {
//   const { id } = await context.params; // 👈 se usa await

//   const index = simulations.findIndex((sim) => sim.id === id);

//   if (index === -1) {
//     return NextResponse.json(
//       { error: "Simulación no encontrada" },
//       { status: 404 }
//     );
//   }

//   simulations.splice(index, 1);
//   return NextResponse.json({ message: "Simulación eliminada correctamente" });
// }

// src/app/api/simulations/[id]/route.ts
// src/app/api/simulations/[id]/route.ts
// src/app/api/simulations/[id]/route.ts
// import { NextResponse } from "next/server";
// import { getSimulations, saveSimulations } from "@/lib/data";

// export async function DELETE(
//   request: Request,
//   context: { params: { id: string } }
// ) {
//   const { id } = context.params;
//   let simulations = getSimulations();

//   const index = simulations.findIndex((sim) => sim.id === id);
//   if (index === -1) {
//     return NextResponse.json({ error: "Simulación no encontrada" }, { status: 404 });
//   }

//   simulations.splice(index, 1);
//   saveSimulations(simulations);

//   return NextResponse.json({
//     message: "Simulación eliminada correctamente",
//     simulations,
//   });
// }

// src/app/api/simulations/[id]/route.ts
// import { NextResponse } from "next/server";
// import { getSimulations, saveSimulations } from "@/lib/data";

// export async function DELETE(
//   request: Request,
//   context: { params: { id: string } } // ✅ se recibe correctamente sin Promise
// ) {
//   const { id } = context.params; // ✅ ya no se usa await
//   let simulations = getSimulations();

//   const index = simulations.findIndex((sim) => sim.id === id);

//   if (index === -1) {
//     return NextResponse.json(
//       { error: "Simulación no encontrada" },
//       { status: 404 }
//     );
//   }

//   // ✅ Eliminar el registro correcto
//   simulations.splice(index, 1);
//   saveSimulations(simulations);

//   return NextResponse.json({
//     message: "Simulación eliminada correctamente",
//     simulations,
//   });
// }
// // src/app/api/simulations/[id]/route.ts
// import { NextResponse } from "next/server";
// import { getSimulations, saveSimulations } from "@/lib/data";

// export async function DELETE(
//   _req: Request,
//   { params }: { params: { id: string } } // ✅ se desestructura directamente
// ) {
//   const { id } = params; // ✅ el id llega bien ahora
//   let simulations = getSimulations();

//   const index = simulations.findIndex((sim) => sim.id === id);

//   if (index === -1) {
//     return NextResponse.json(
//       { error: "Simulación no encontrada" },
//       { status: 404 }
//     );
//   }

//   // ✅ Eliminar el registro correcto (ya no el primero)
//   simulations.splice(index, 1);
//   saveSimulations(simulations);

//   return NextResponse.json({
//     message: `Simulación con ID ${id} eliminada correctamente`,
//     simulations,
//   });
// }
// import { NextResponse } from "next/server";
// import { getSimulations, saveSimulations, Simulation } from "../../lib/data";

// export async function GET() {
//   const simulations = getSimulations();
//   return NextResponse.json(simulations);
// }

// export async function POST(request: Request) {
//   const newSim: Simulation = await request.json();
//   const simulations = getSimulations();

//   const updatedSimulations = [...simulations, newSim];
//   saveSimulations(updatedSimulations);

//   return NextResponse.json({
//     message: "Simulación agregada correctamente",
//     simulations: updatedSimulations,
//   });
// }

// export async function DELETE() {
//   saveSimulations([]);
//   return NextResponse.json({ message: "Todas las simulaciones eliminadas" });
// }
/*
import { NextResponse } from "next/server";
import { getSimulations, saveSimulations, Simulation } from "@/lib/data";

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const simulations: Simulation[] = getSimulations();

  const index = simulations.findIndex((sim) => sim.id === id);

  if (index === -1) {
    return NextResponse.json(
      { error: "Simulación no encontrada" },
      { status: 404 }
    );
  }

  // Eliminar el registro correcto
  simulations.splice(index, 1);
  saveSimulations(simulations);

  return NextResponse.json({
    message: `Simulación con ID ${id} eliminada correctamente`,
    simulations,
  });
}
*/

import { NextResponse, NextRequest } from "next/server";
import { getSimulations, saveSimulations, Simulation } from "@/lib/data/data";

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  // 🚨 Next.js 16 espera que params sea una Promise, hay que await
  const { id } = await context.params;
  let simulations = getSimulations();

  const index = simulations.findIndex((sim) => sim.id === id);

  if (index === -1) {
    return NextResponse.json(
      { error: "Simulación no encontrada" },
      { status: 404 }
    );
  }

  // Eliminar la simulación correcta
  simulations.splice(index, 1);
  saveSimulations(simulations);

  return NextResponse.json({
    message: `Simulación con ID ${id} eliminada correctamente`,
    simulations,
  });
}

