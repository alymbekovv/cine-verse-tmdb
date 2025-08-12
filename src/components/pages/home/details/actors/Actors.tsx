import { Link } from "react-router-dom";
import { useGetMovieActorsQuery } from "../../../../../api/actors";
import scss from "./Actors.module.scss";
import type { FC } from "react";

interface Props {
  id: string;
  type: "movie" | "tv";
}

const Actors: FC<Props> = ({ id, type }) => {
  const { data } = useGetMovieActorsQuery(id, type);

  return (
    <div className={scss.actors_container}>
      <div className="container">
        <h2 className={scss.title}>Команда проекта</h2>
        <div className={scss.content}>
          {data?.cast.map((actor) => (
            <Link to={`/actor/${actor.id}`} key={actor.id}>
              <div key={actor.id} className={scss.card}>
                <img
                  src={
                    actor.profile_path
                      ? `https://image.tmdb.org/t/p/w300${actor.profile_path}`
                      : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpwxCN33LtdMLbWdhafc4HxabqpaU0qVbDxQ&s" // или путь к своей заглушке
                  }
                  alt={actor.name}
                />
                <h4>{actor.name}</h4>
                <p>{actor.character}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Actors;
