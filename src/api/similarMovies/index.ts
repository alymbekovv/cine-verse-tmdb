import { useQuery } from "@tanstack/react-query";
import { api_tmdb } from "..";

const useGetSimilarMoviesQuery = (
  id: number | undefined,
  type: "movie" | "tv"
) => {
  return useQuery<SIMILAR.GetSimilarRes, Error>({
    queryKey: ["similarMovies", id, type],
    queryFn: async () => {
      const response = await api_tmdb.get(
        `/${type}/${id}/similar?language=ru-RU`
      );
      return response.data;
    },
  });
};

export { useGetSimilarMoviesQuery };
