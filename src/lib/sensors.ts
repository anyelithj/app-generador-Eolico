"use server";

const getIotBaseUrl = (): string => {
  if (process.env.NODE_ENV === "development") {
    if (!process.env.NEXT_PUBLIC_IOT_SERVER_LOCAL) {
      throw new Error("NEXT_PUBLIC_IOT_SERVER_LOCAL no definida");
    }
    return process.env.NEXT_PUBLIC_IOT_SERVER_LOCAL;
  }

  if (!process.env.NEXT_PUBLIC_IOT_SERVER_PROD) {
    throw new Error("NEXT_PUBLIC_IOT_SERVER_PROD no definida");
  }
  return process.env.NEXT_PUBLIC_IOT_SERVER_PROD;
};


export async function getSensorsFromAPI() {
  try {
    const BASE_URL = getIotBaseUrl();
    const res = await fetch(`${BASE_URL}/latest`, { cache: "no-store" });

    if (!res.ok) throw new Error("Error obteniendo sensores");

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("API error:", err);
    return {};
  }
}


export async function toggleSensorAPI(id: string, active: boolean) {
  try {
    const BASE_URL = getIotBaseUrl();
    const res = await fetch(`${BASE_URL}/toggle`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, active }),
    });

    if (!res.ok) throw new Error("Error al cambiar estado del sensor");

    return await res.json();
  } catch (err) {
    console.error("API error:", err);
    return null;
  }
}
