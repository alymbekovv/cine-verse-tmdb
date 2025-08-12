import { useQuery } from "@tanstack/react-query";
import { api_tmdb } from "..";

const useGetActorDetailsQuery = (id: string | undefined) => {
  return useQuery<ACTORS.ActorDetails>({
    queryKey: ["actorDetails", id],
    queryFn: async () => {
      const response = await api_tmdb.get(`/person/${id}?language=en-US`);
      return response.data;
    },
  });
};

export { useGetActorDetailsQuery };
