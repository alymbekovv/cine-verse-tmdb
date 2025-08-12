import type { FC } from "react";
import scss from "./ContentCard.module.scss";
import { Link } from "react-router-dom";
import { useGetGenresQuery } from "../../api/genre";
import type { IMovieItem } from "../../types/sheme";

interface IItemProps {
  item: IMovieItem;
  mediaType?: "movie" | "tv";
}

const ContentCard: FC<IItemProps> = ({ item, mediaType }) => {
  const { data: genreData } = useGetGenresQuery();

  const getGenreNames = (ids: number[]) => {
    if (!genreData) return "";
    return ids
      .map((id) => genreData.genres.find((g) => g.id === id)?.name)
      .filter(Boolean)
      .join(", ");
  };

  const nameMovie = item.title || item.name;
  const dateMovie = item.release_date || item.first_air_date;

  const capitalize = (str: string) =>
    str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <Link to={`/details/${item.media_type || mediaType || "movie"}/${item.id}`}>
      <div className={scss.card}>
        <div className={scss.poster}>
          <img
            src={`https://image.tmdb.org/t/p/w1920/${item.backdrop_path}`}
            alt={item.title}
          />
          <div className={scss.overlay}>
            <div className={scss.details}>
              <h2>{nameMovie}</h2>
              <span>
                {capitalize(getGenreNames(item.genre_ids)).split(", ")[0]}
              </span>
              <p className={scss.description}>{item.overview}</p>
              <div className={scss.ratings}>
                <span className={scss.rating}>
                  {item.vote_average?.toFixed(1)}
                </span>
                <span>{dateMovie}</span>
                <span>1 ч 41 мин</span>
              </div>
              <div className={scss.buttons}>
                <button className={scss.watch}>Перейти к фильму</button>
                <button className={scss.trailer}>Трейлер</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ContentCard;
