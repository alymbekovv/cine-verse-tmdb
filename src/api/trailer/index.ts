import { useQuery } from "@tanstack/react-query";
import { api_tmdb } from "..";

const useGetTrailersQuery = (id: string, type: "movie" | "tv") => {
  return useQuery<TRAILER.Root, Error>({
    queryKey: ["trailers", id, type],
    queryFn: async () => {
      const response = await api_tmdb.get(
        `/${type}/${id}/videos?language=en-US`
      );
      return response.data;
    },
  });
};

export { useGetTrailersQuery };
