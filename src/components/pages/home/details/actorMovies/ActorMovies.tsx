import { Link, useParams } from "react-router-dom";
import { useGetActorMoviesQuery } from "../../../../../api/actorMovies";
import scss from "./ActorMovies.module.scss";
import type { FC } from "react";

interface IProps {
  actors: ACTORS.ActorDetails;
}

const ActorMovies: FC<IProps> = ({ actors }) => {
  const { id } = useParams();
  const { data, isLoading, error } = useGetActorMoviesQuery(id);

  if (isLoading) return <p>Загрузка фильмов...</p>;
  if (error) return <p>Ошибка: {error.message}</p>;
  if (!data || data.cast.length === 0) return <p>Фильмы не найдены</p>;

  return (
    <div className={scss.actorMovies_container}>
      <div className="container">
        <h2>Фильмы с участием {actors.name}</h2>
        <div className={scss.content}>
          {data.cast.map((item) => (
            <Link to={`/details/${"movie"}/${item.id}`}>
              <div className={scss.card}>
                <img
                  className={scss.poster}
                  src={
                    item.poster_path
                      ? `https://media.themoviedb.org/t/p/w440_and_h660_face${item.poster_path}`
                      : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9VikAOE2G2gjohpGNr_thh_7XSL1kZV7udA&s"
                  }
                  alt={item.title}
                />

                <div className={scss.wrapper}>
                  <span>{item.vote_average?.toFixed(1)}</span>
                  <div className={scss.title}>{item.title}</div>
                </div>
                <div className={scss.date}>{item.release_date}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActorMovies;
