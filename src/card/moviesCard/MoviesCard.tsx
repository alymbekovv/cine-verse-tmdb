import scss from "./MoviesCard.module.scss";
import type { FC } from "react";
import { Link } from "react-router-dom";
import type { IMovieItem } from "../../types/sheme";

interface IItemProps {
  item: IMovieItem;
  onClose?: () => void;
  mediaType?: "movie" | "tv";
}
const MoviesCard: FC<IItemProps> = ({ item, onClose, mediaType }) => {
  const nameMovie = item.title || item.name;
  const dateMovie = item.release_date || item.first_air_date;
  return (
    <Link
      onClick={onClose}
      to={`/details/${item.media_type || mediaType || "movie"}/${item.id}`}
    >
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
          <div className={scss.title}>{nameMovie}</div>
        </div>
        <div className={scss.date}>{dateMovie}</div>
      </div>
    </Link>
  );
};

export default MoviesCard;
