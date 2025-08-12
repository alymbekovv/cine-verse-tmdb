import { useQuery } from "@tanstack/react-query";
import { api_tmdb } from "..";

const useGetRecommendationsQuery = (
  id: number | undefined,
  type: "movie" | "tv"
) => {
  return useQuery<RECOMMENDATIONS.GetRecommendationsRes, Error>({
    queryKey: ["recommendMovies", id, type],
    queryFn: async () => {
      const response = await api_tmdb.get(
        `/${type}/${id}/recommendations?language=ru-RU`
      );
      return response.data;
    },
    enabled: !!id,
  });
};

export { useGetRecommendationsQuery };
