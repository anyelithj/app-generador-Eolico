"use client";
import { useState } from "react";

export default function Tabs({ tab1, tab2 }: any) {
  const [active, setActive] = useState(1);

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setActive(1)}
          className={`px-4 py-2 rounded ${
            active === 1 ? "bg-blue-600 text-white" : "bg-slate-200"
          }`}
        >
          Sensor Ambiente
        </button>

        <button
          onClick={() => setActive(2)}
          className={`px-4 py-2 rounded ${
            active === 2 ? "bg-blue-600 text-white" : "bg-slate-200"
          }`}
        >
          Fuego / RPM
        </button>
      </div>

      {active === 1 ? tab1 : tab2}
    </div>
  );
}
