import api from "./axios";

export const updateRoom = async (roomData) => {

  const response = await api.put(
    "/rooms",
    roomData
  );

  return response.data;

};