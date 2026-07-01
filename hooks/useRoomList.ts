import { useQuery } from "@tanstack/react-query";
import { roomApi } from "../api/roomApi";

export const useRoomList = () => {

    return useQuery({

        queryKey:["rooms"],

        queryFn:roomApi.list

    });

}