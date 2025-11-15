"use client";

import React from "react";

type ModalColor = "green" | "orange" | "red" | "blue";

type ModalProps = {
  open: boolean;
  color?: ModalColor;
  message?: string;
  emoji?: string;
  onClose: () => void;
};

const colorMap: Record<ModalColor, string> = {
  green: "bg-emerald-600",
  orange: "bg-orange-500",
  red: "bg-rose-600",
  blue: "bg-sky-500",
};

export default function DistanceModal({ open, color = "green", message, emoji = "ℹ️", onClose }: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className={`relative max-w-md w-full rounded-3xl p-8 ${colorMap[color]} shadow-2xl text-white animate-fade-in`}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-3xl font-bold hover:text-gray-200 transition"
        >
          &times;
        </button>
        <div className="flex flex-col items-center justify-center">
          <div className="text-8xl mb-6 animate-bounce">{emoji}</div>
          <p className="text-2xl font-bold text-center">{message}</p>
        </div>
      </div>
    </div>
  );
}
