import React from "react";
import { Carousel } from "antd";
import scss from "./Welcome.module.scss";
import { Link } from "react-router-dom";
import { useGetGenresQuery } from "../../../../api/genre";
import { useGetUpComingQuery } from "../../../../api/upComing";
import type { IMovieItem } from "../../../../types/sheme";

const Welcome: React.FC = () => {
  const { data: upComing } = useGetUpComingQuery();
  const { data: genreData } = useGetGenresQuery();

  const getGenreNames = (ids: number[]) => {
    if (!genreData) return "";
    return ids
      .map((id) => genreData.genres.find((g) => g.id === id)?.name)
      .filter(Boolean)
      .join(", ");
  };

  const capitalize = (str: string) =>
    str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <div className={scss.carousel}>
      <Carousel
        autoplay
        autoplaySpeed={5000}
        dots
        pauseOnHover={false}
        speed={800}
      >
        {upComing?.results.slice(5, 15).map((item: IMovieItem) => (
          <div key={item.id} className={scss.slide}>
            <img
              src={`https://image.tmdb.org/t/p/w1920/${item.backdrop_path}`}
              alt={item.title}
              className={scss.bgImage}
            />
            <div className={scss.overlay}>
              <div className={scss.content}>
                <h2>{item.title}</h2>
                <p>{item.overview}</p>
                <div className={scss.ratings}>
                  <span className={scss.rating}>
                    {item.vote_average?.toFixed(1)}
                  </span>
                  <span>{item.release_date?.slice(0, 4)}</span>
                  {
                    <span>
                      {capitalize(getGenreNames(item.genre_ids).split(", ")[0])}
                    </span>
                  }
                </div>
                <Link to={`/details/${item.media_type || "movie"}/${item.id}`}>
                  <button className={scss.button}>Перейти к фильму</button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Welcome;
