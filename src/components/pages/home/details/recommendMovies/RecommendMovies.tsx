import type { FC } from "react";
import { useGetRecommendationsQuery } from "../../../../../api/recommendations";
import Carousel from "../../../../ui/carousel/Carousel";

interface Props {
  id: string;
  type: "movie" | "tv";
}

const RecommendMovies: FC<Props> = ({ id, type }) => {
  const { data: recommend } = useGetRecommendationsQuery(Number(id), type);

  return (
    <div className="carouselSection">
      <div className="container">
        <div className="title">
          <h1>Вам может понравиться</h1>
        </div>
      </div>
      <Carousel data={recommend} />
    </div>
  );
};

export default RecommendMovies;
