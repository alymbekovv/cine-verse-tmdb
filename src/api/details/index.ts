import { useQuery } from "@tanstack/react-query";
import { api_tmdb } from "..";

const useGetMovieByIdQuery = (id: string, type: "movie" | "tv") => {
  return useQuery<DETAILS.GetDetailsRes, Error>({
    queryKey: ["details", id, type],
    queryFn: async () => {
      const { data } = await api_tmdb.get(`/${type}/${id}?language=ru-RU`);
      return data;
    },
    enabled: !!id && !!type,
  });
};
export { useGetMovieByIdQuery };
