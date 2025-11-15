export interface SensorData {
  id: string;
  name: string;
  value: number;
  unit: string;
  active: boolean;
}

export interface LatestPayload {
  temperature?: number;
  humidity?: number;
  distance?: number;
  type?: string;
  flame?: number;
  rpm?: number | string;
}
