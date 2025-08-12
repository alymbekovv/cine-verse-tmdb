import { useQuery } from "@tanstack/react-query";
import { api_tmdb } from "..";

const useGetActorMoviesQuery = (id: string | undefined) => {
  return useQuery<ACTORMOVIES.ActorMovieCreditsResponse, Error>({
    queryKey: ["actorMovie", id],
    queryFn: async () => {
      const response = await api_tmdb.get(
        `/person/${id}/movie_credits?language=ru-RU`
      );
      return response.data;
    },
  });
};

export { useGetActorMoviesQuery };
