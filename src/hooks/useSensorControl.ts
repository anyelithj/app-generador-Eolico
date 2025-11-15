"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { fetchSensors, toggleSensor } from "@/features/sensorsSlice";
import { selectSensors } from "@/features/sensorsSlice";

export function useSensorControl() {
  const dispatch = useAppDispatch();
  const sensors = useAppSelector(selectSensors);

  useEffect(() => {
    dispatch(fetchSensors());
  }, [dispatch]);

  const handleToggle = (id: string, active: boolean) => {
    dispatch(toggleSensor({ id, active }));
  };

  return { sensors, handleToggle };
}
