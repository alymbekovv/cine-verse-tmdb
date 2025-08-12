import { useParams } from "react-router-dom";
import Actors from "./actors/Actors";
import DetailsBanner from "./detailsBanner/DetailsBanner";
import MovieInfo from "./movieInfo/MovieInfo";
import RecommendMovies from "./recommendMovies/RecommendMovies";
import SimilarMovies from "./similarMovies/SimilarMovies";

const Details = () => {
  const { id, type } = useParams() as { id: string; type: "movie" | "tv" };
  return (
    <div>
      <DetailsBanner />
      <MovieInfo />
      <Actors id={id} type={type} />
      <SimilarMovies id={id} type={type} />
      <RecommendMovies id={id} type={type} />
    </div>
  );
};

export default Details;
