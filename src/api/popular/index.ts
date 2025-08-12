import { useQuery } from "@tanstack/react-query";
import { api_tmdb } from "..";

const useGetPopularQuery = (poularShow: POPULAR.GetPopluarReq) => {
  return useQuery<POPULAR.GetPopularRes, Error>({
    queryKey: [`/${poularShow}/popular?language=en-US&page=1`],
    queryFn: async () => {
      const response = await api_tmdb.get(
        `/${poularShow}/popular?language=ru-RU&page=1`
      );
      return response.data;
    },
  });
};

export { useGetPopularQuery };
