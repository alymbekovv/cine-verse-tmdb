import { useGetSimilarMoviesQuery } from "../../../../../api/similarMovies";
import Carousel from "../../../../ui/carousel/Carousel";
import type { FC } from "react";

interface Props {
  id: string;
  type: "movie" | "tv";
}

const SimilarMovies: FC<Props> = ({ id, type }) => {
  const { data: similar } = useGetSimilarMoviesQuery(Number(id), type);

  return (
    <div className="carouselSection">
      <div className="container">
        <div className="title">
          <h1>Смотрите также</h1>
        </div>
      </div>
      <Carousel data={similar} mediaType={type} />
    </div>
  );
};

export default SimilarMovies;
