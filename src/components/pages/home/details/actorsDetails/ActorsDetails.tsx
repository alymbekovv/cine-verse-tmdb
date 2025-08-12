import { useParams } from "react-router-dom";
import scss from "./ActorsDetails.module.scss";
import { useGetActorDetailsQuery } from "../../../../../api/actorDetails";
import ActorMovies from "../actorMovies/ActorMovies";

const ActorsDetails = () => {
  const { id } = useParams();
  const { data: actor, isLoading, error } = useGetActorDetailsQuery(id);

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {(error as Error).message}</p>;

  return (
    <div className={scss.actor_container}>
      <div className="container">
        <div className={scss.content}>
          <img
            src={
              actor?.profile_path
                ? `https://image.tmdb.org/t/p/w300${actor.profile_path}`
                : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpwxCN33LtdMLbWdhafc4HxabqpaU0qVbDxQ&s"
            }
            alt={actor?.name || "Актёр"}
            className={scss.actor_poster}
          />
          <div className={scss.text}>
            <h2 className={scss.name}>{actor?.name}</h2>
            <h4>Краткая биография</h4>
            <p>{actor?.biography || "Биография отсутствует"}</p>
          </div>
        </div>
      </div>
      {actor && <ActorMovies actors={actor} />}
    </div>
  );
};

export default ActorsDetails;
