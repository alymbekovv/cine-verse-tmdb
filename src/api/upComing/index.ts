import { useQuery } from "@tanstack/react-query";
import { api_tmdb } from "..";

const useGetUpComingQuery = () => {
  return useQuery<UPCOMING.GetUpComingRes, Error>({
    queryKey: [`/movie/upcoming?language=en-US&page=1`],
    queryFn: async () => {
      const response = await api_tmdb.get(
        `/movie/upcoming?language=ru-RU&page=1`
      );
      return response.data;
    },
  });
};

export { useGetUpComingQuery };
