import { useQuery } from "@tanstack/react-query";
import { api_tmdb } from "..";

const useGetTrendingQuery = (timeWindow: TRENDING.GetTrendingReq) => {
  return useQuery<TRENDING.GetTrendingRes, Error>({
    queryKey: [`/trending/movie/${timeWindow}`],
    queryFn: async () => {
      const response = await api_tmdb.get(
        `/trending/all/${timeWindow}?language=ru-RU&page=1`
      );
      return response.data;
    },
  });
};

export { useGetTrendingQuery };
