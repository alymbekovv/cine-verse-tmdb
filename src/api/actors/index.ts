import { useQuery } from "@tanstack/react-query";
import { api_tmdb } from "..";

const useGetMovieActorsQuery = (
  id: ACTORS.GetCreditsReq,
  type: "movie" | "tv"
) => {
  return useQuery<ACTORS.GetCreditsRes, Error>({
    queryKey: ["movie", id, type],
    queryFn: async () => {
      const response = await api_tmdb.get(
        `/${type}/${id}/credits?language=ru-RU`
      );
      return response.data;
    },
    enabled: !!id,
  });
};

export { useGetMovieActorsQuery };
