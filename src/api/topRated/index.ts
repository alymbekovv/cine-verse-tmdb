import { useQuery } from "@tanstack/react-query";
import { api_tmdb } from "..";

const useGetTopRatedQuery = (timeWindow: TOPRATED.GetTopRatedReq) => {
  return useQuery<TOPRATED.GetTopRatedRes, Error>({
    queryKey: [`/${timeWindow}/top_rated?language=ru-RU&page=1`],
    queryFn: async () => {
      const response = await api_tmdb.get(
        `/${timeWindow}/top_rated?language=ru-RU&page=1`
      );
      return response.data;
    },
  });
};

export { useGetTopRatedQuery };
