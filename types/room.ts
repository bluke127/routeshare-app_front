export interface Room {
  id: number;

  title: string;

  driverName: string;

  departure: string;

  destination: string;

  seatCount: number;

  activeCount: number;
}

export type CreateRoomRequest = Omit<Room, "id">;

export interface DriverSearchRequest {
  driverName: string;
}
