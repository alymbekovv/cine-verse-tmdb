import { useParams } from "react-router-dom";
import scss from "./MovieInfo.module.scss";
import { useGetMovieByIdQuery } from "../../../../../api/details";

const MovieInfo = () => {
  const { id, type } = useParams() as { id: string; type: "movie" | "tv" };
  const { data } = useGetMovieByIdQuery(id, type);

  const capitalize = (str: string) =>
    str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <div className={scss.MovieInfo_container}>
      <div className="container">
        <div className={scss.content}>
          <div className={scss.left}>
            <h2>Описание</h2>
            <p>{data?.overview}</p>

            <h2>Страны</h2>
            <div className={scss.tags}>
              {data?.production_countries?.map((item, index) => (
                <div key={index} className={scss.tag}>
                  {item.name}
                </div>
              ))}
            </div>
          </div>

          <div className={scss.right}>
            <h2>Жанры</h2>
            <div className={scss.tags}>
              {data?.genres?.map((genre) => (
                <div key={genre.id} className={scss.tag}>
                  {capitalize(genre.name)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieInfo;
