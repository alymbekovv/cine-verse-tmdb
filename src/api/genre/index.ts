import { useQuery } from "@tanstack/react-query";
import { api_tmdb } from "..";

type Genre = { id: number; name: string };

type GenreResponse = {
  genres: Genre[];
};

export const useGetGenresQuery = () => {
  return useQuery<GenreResponse>({
    queryKey: ["genres"],
    queryFn: async () => {
      const res = await api_tmdb.get("/genre/movie/list", {
        params: { language: "ru" },
      });
      return res.data;
    },
  });
};
