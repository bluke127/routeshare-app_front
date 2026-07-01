import { del, get, post, put } from "./client";
import { Room, CreateRoomRequest, DriverSearchRequest } from "../types/room";

const ROOM = "/api/rooms";

export const roomApi = {
  list: () => get<Room[]>(ROOM),

  detail: (id: number) => get<Room>(`${ROOM}/${id}`),

  searchDriver: (params: DriverSearchRequest) =>
    get<Room[], DriverSearchRequest>(`${ROOM}/driver`, params),

  create: (body: CreateRoomRequest) =>
    post<CreateRoomRequest, Room>(ROOM, body),

  update: (id: number, body: CreateRoomRequest) =>
    put<CreateRoomRequest, Room>(`${ROOM}/${id}`, body),

  delete: (id: number) => del(`${ROOM}/${id}`),
};
