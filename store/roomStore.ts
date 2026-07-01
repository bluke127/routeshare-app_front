import { create } from "zustand";

interface RoomState {
  title: string;
  driverName: string;
  departure: string;
  destination: string;

  setTitle: (value: string) => void;
  setDriverName: (value: string) => void;
  setDeparture: (value: string) => void;
  setDestination: (value: string) => void;

  reset: () => void;
}

export const useRoomStore = create<RoomState>((set) => ({
  title: "",
  driverName: "",
  departure: "",
  destination: "",

  setTitle: (value) => set({ title: value }),
  setDriverName: (value) => set({ driverName: value }),
  setDeparture: (value) => set({ departure: value }),
  setDestination: (value) => set({ destination: value }),

  reset: () =>
    set({
      title: "",
      driverName: "",
      departure: "",
      destination: "",
    }),
}));