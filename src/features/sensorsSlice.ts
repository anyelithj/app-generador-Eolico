import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { SensorData } from "@/types/sensors";
import { getSensorsFromAPI, toggleSensorAPI } from "@/lib/sensors";


export const fetchSensors = createAsyncThunk(
  "sensors/fetch",
  async () => {
    const data = await getSensorsFromAPI();
    return data as SensorData[];
  }
);

export const toggleSensor = createAsyncThunk(
  "sensors/toggle",
  async ({ id, active }: { id: string; active: boolean }) => {
    const updated = await toggleSensorAPI(id, active);
    return updated as SensorData;
  }
);


interface SensorsState {
  list: SensorData[];
  loading: boolean;
  error: string | null;
}

const initialState: SensorsState = {
  list: [],
  loading: false,
  error: null,
};

const sensorsSlice = createSlice({
  name: "sensors",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchSensors.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(
      fetchSensors.fulfilled,
      (state, action: PayloadAction<SensorData[]>) => {
        state.loading = false;
        state.list = action.payload;
      }
    );
    builder.addCase(fetchSensors.rejected, (state) => {
      state.loading = false;
      state.error = "Error obteniendo sensores";
    });

    builder.addCase(
      toggleSensor.fulfilled,
      (state, action: PayloadAction<SensorData>) => {
        const index = state.list.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      }
    );
  },
});

export default sensorsSlice.reducer;

export const selectSensors = (state: any) => state.sensors.list;
