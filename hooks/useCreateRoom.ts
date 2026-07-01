import { useMutation } from "@tanstack/react-query";
import { roomApi } from "../api/roomApi";

export const useCreateRoom = () => {
  return useMutation({
    mutationFn: roomApi.create,
  });
};
