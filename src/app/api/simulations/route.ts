// // app/api/simulations/route.ts
// import { NextResponse } from "next/server";
// import fs from "fs";
// import path from "path";

// const filePath = path.join(process.cwd(), "public/data/simulations.json");

// export async function GET() {
//   try {
//     const data = fs.readFileSync(filePath, "utf-8");
//     const json = JSON.parse(data);
//     return NextResponse.json(json);
//   } catch (error) {
//     return NextResponse.json({ error: "Error leyendo archivo JSON" }, { status: 500 });
//   }
// }

// export async function POST(request: Request) {
//   try {
//     const body = await request.json();
//     const data = fs.existsSync(filePath)
//       ? JSON.parse(fs.readFileSync(filePath, "utf-8"))
//       : [];

//     // agrega simulación con id único
//     const newSim = { id: `sim-${Date.now()}`, ...body };
//     data.push(newSim);

//     fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
//     return NextResponse.json({ success: true, data: newSim });
//   } catch (error) {
//     return NextResponse.json({ error: "Error guardando datos" }, { status: 500 });
//   }
// }

// // src/app/api/simulations/route.ts
// import { NextResponse } from "next/server";
// import { simulations, Simulation } from "@/lib/data";

// export async function GET() {
//   return NextResponse.json(simulations);
// }

// export async function POST(request: Request) {
//   const newSim: Simulation = await request.json();
//   simulations.push(newSim);
//   return NextResponse.json({ message: "Simulación agregada", newSim });
// }

// export async function DELETE() {
//   simulations.length = 0; // limpiar el arreglo
//   return NextResponse.json({ message: "Todas las simulaciones eliminadas" });
// }

// src/app/api/simulations/route.ts
// import { NextResponse } from "next/server";
// import { getSimulations, saveSimulations, Simulation } from "@/lib/data";

// export async function GET() {
//   const simulations = getSimulations();
//   return NextResponse.json(simulations);
// }

// export async function POST(request: Request) {
//   const newSim: Simulation = await request.json();
//   const simulations = getSimulations(); // ✅ lee los anteriores

//   // Agregar nuevo registro
//   const updatedSimulations = [...simulations, newSim];

//   // ✅ guardar todos los registros (no sobrescribe)
//   saveSimulations(updatedSimulations);

//   return NextResponse.json({
//     message: "Simulación agregada correctamente",
//     simulations: updatedSimulations,
//   });
// }

// export async function DELETE() {
//   saveSimulations([]); // limpia todo
//   return NextResponse.json({ message: "Todas las simulaciones eliminadas" });
// }
import { NextResponse } from "next/server";
import { getSimulations, saveSimulations, Simulation } from "@/lib/data";

export async function GET() {
  const simulations = getSimulations();
  return NextResponse.json(simulations);
}

export async function POST(request: Request) {
  const newSim: Simulation = await request.json();
  const simulations = getSimulations(); // leer existentes

  // agregar nuevo registro
  const updatedSimulations = [...simulations, newSim];
  saveSimulations(updatedSimulations);

  return NextResponse.json({
    message: "Simulación agregada correctamente",
    simulations: updatedSimulations,
  });
}

export async function DELETE() {
  // elimina todas las simulaciones
  saveSimulations([]);
  return NextResponse.json({ message: "Todas las simulaciones eliminadas" });
}
